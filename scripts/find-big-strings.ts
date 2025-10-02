import { promises as fs } from "fs"
import path from "path"

type Hit = {
  file: string
  type: "template" | "single" | "double" | "data-uri" | "long-line"
  length: number
  snippet: string
  line?: number
}

const IGNORE_DIRS = new Set([
  "node_modules",
  ".next",
  ".git",
  ".vercel",
  "public", // assets are fine; not bundled as strings
  ".vscode",
  "dist",
  "build",
])

const VALID_EXTS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".mjs",
  ".jsx",
  ".css",
  ".json", // if large JSON is embedded
])

const KB = 1024
const thresholdKB = Number(process.env.THRESHOLD_KB || 64) // flag anything >= 64KB
const LONG_LINE_THRESHOLD = Number(process.env.LONG_LINE_CHARS || 10000)

async function* walk(dir: string): AsyncGenerator<string> {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  for (const entry of entries) {
    if (IGNORE_DIRS.has(entry.name)) continue
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      yield* walk(fullPath)
    } else {
      const ext = path.extname(entry.name).toLowerCase()
      if (VALID_EXTS.has(ext)) {
        yield fullPath
      }
    }
  }
}

// crude but effective literal matchers
const reTemplate = /`(?:\\[\s\S]|[^`])*`/g
const reSingle = /'(?:\\.|[^'\\])*'/g
const reDouble = /"(?:\\.|[^"\\])*"/g
const reDataUri = /data:[^;]+;base64,[A-Za-z0-9+/=]{200,}/g // only flag if fairly large

function collectHits(file: string, content: string): Hit[] {
  const hits: Hit[] = []
  const pushHit = (type: Hit["type"], match: string) => {
    const length = match.length
    if (length >= thresholdKB * KB) {
      hits.push({
        file,
        type,
        length,
        snippet: match.slice(0, 200),
      })
    }
  }

  // string literal scanning
  const templates = content.match(reTemplate) || []
  for (const m of templates) pushHit("template", m)

  const singles = content.match(reSingle) || []
  for (const m of singles) pushHit("single", m)

  const doubles = content.match(reDouble) || []
  for (const m of doubles) pushHit("double", m)

  // data URIs
  const dataUris = content.match(reDataUri) || []
  for (const m of dataUris) pushHit("data-uri", m)

  // long lines (often base64 or giant inline JSON)
  const lines = content.split("\n")
  lines.forEach((line, idx) => {
    if (line.length >= LONG_LINE_THRESHOLD) {
      hits.push({
        file,
        type: "long-line",
        length: line.length,
        snippet: line.slice(0, 200),
        line: idx + 1,
      })
    }
  })

  return hits
}

async function main() {
  const root = process.cwd()
  const allHits: Hit[] = []
  for await (const file of walk(root)) {
    try {
      const content = await fs.readFile(file, "utf8")
      const hits = collectHits(file, content)
      allHits.push(...hits)
    } catch {
      // ignore unreadable files
    }
  }

  if (allHits.length === 0) {
    console.log(`[v0] No string literals >= ${thresholdKB}KB found.`)
    return
  }

  // sort biggest first
  allHits.sort((a, b) => b.length - a.length)

  console.log(`[v0] Found ${allHits.length} large string candidates (>= ${thresholdKB}KB):`)
  for (const hit of allHits) {
    const kb = (hit.length / KB).toFixed(1)
    console.log(
      JSON.stringify(
        {
          file: path.relative(process.cwd(), hit.file),
          type: hit.type,
          lengthKB: kb,
          line: hit.line || null,
          snippetPreview: hit.snippet.replace(/\s+/g, " ").slice(0, 160),
        },
        null,
        2,
      ),
    )
  }

  console.log(
    `[v0] Recommendations:
- If this is a data URI or inline asset, move it to /public and reference by URL (e.g., /images/foo.png) so it’s not bundled as a string.
- If this is large JSON or SQL, store it as a file in /public or load it server-side via fs in a route/server action; avoid bundling it into client code.
- If you must keep it in code for server-only usage, export Buffer (e.g., Buffer.from(data)) and decode at runtime to avoid cache serializing huge text.`,
  )
}

main().catch((err) => {
  console.error("[v0] Error scanning repo:", err)
  process.exit(1)
})

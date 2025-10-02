// Run this script to set up the project for local development
// Usage: npx tsx scripts/run-local-setup.ts

console.log("🚀 Setting up AirSight for local development...\n")

console.log("✅ Step 1: Install dependencies")
console.log("   Run: npm install\n")

console.log("✅ Step 2: Set up environment variables")
console.log("   Create a .env.local file with:")
console.log("   - NEXT_PUBLIC_SUPABASE_URL")
console.log("   - NEXT_PUBLIC_SUPABASE_ANON_KEY")
console.log("   - SUPABASE_SERVICE_ROLE_KEY\n")

console.log("✅ Step 3: Seed the database")
console.log("   Run: npx tsx scripts/seed-pollution-data.ts\n")

console.log("✅ Step 4: Start the development server")
console.log("   Run: npm run dev\n")

console.log("✅ Step 5: Open your browser")
console.log("   Navigate to: http://localhost:3000\n")

console.log("📚 For detailed instructions, see README.md")
console.log("🎉 Happy coding!\n")

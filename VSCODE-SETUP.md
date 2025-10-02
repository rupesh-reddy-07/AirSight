# VS Code Setup Guide - AirSight

## Quick Start (5 Minutes)

### Step 1: Download the Project
1. Click the **three dots (⋯)** in the top right of v0
2. Select **"Download ZIP"**
3. Extract the ZIP file to your desired location
4. Open the folder in VS Code

### Step 2: Install Dependencies
Open the terminal in VS Code (`` Ctrl+` `` or `` Cmd+` ``) and run:
\`\`\`bash
npm install
\`\`\`

### Step 3: Setup Environment Variables
Create a `.env.local` file in the root directory and add your API keys:

\`\`\`env
# Supabase (Already configured in v0)
SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_anon_key
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Air Quality APIs (You already added these!)
WAQI_API_TOKEN=your_waqi_token
OPENWEATHERMAP_API_KEY=your_openweather_key
IQAIR_API_KEY=your_iqair_key
\`\`\`

**Where to get these values:**
- Supabase keys: Copy from v0 Project Settings → Environment Variables
- API keys: You already added these in v0!

### Step 4: Run the Development Server
\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Step 5: View the Dashboard
Navigate to [http://localhost:3000/dashboard](http://localhost:3000/dashboard) to see the live pollution data!

## Troubleshooting

### Fonts Not Loading
The fonts are already configured! They will load automatically from Google Fonts.

### API Not Working
1. Check your `.env.local` file has all the API keys
2. Make sure there are no spaces around the `=` sign
3. Restart the dev server after adding environment variables

### Database Connection Issues
1. Copy your Supabase credentials from v0 Project Settings
2. Make sure the `SUPABASE_URL` and keys are correct
3. Run the seed script to populate data

## Project Structure
\`\`\`
airsight/
├── app/                    # Next.js pages
│   ├── dashboard/         # Main dashboard (REAL DATA!)
│   └── api/               # API routes for pollution data
├── components/            # React components
│   └── dashboard/        # Dashboard components
├── lib/                   # Utilities and helpers
│   ├── supabase/         # Supabase client
│   └── pollution-data.ts # Data fetching logic
└── scripts/              # Database scripts
\`\`\`

## Features Working Out of the Box
✅ Real-time pollution data from 3 APIs (WAQI, OpenWeatherMap, IQAir)
✅ Live updates every minute
✅ Delhi-focused monitoring
✅ Beautiful glass-morphism UI
✅ Responsive design
✅ Dark mode support

## Need Help?
- Check the main README.md for detailed API setup
- All environment variables are in v0 Project Settings
- The project is 100% ready to run!

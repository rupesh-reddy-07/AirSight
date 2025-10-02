-- AirSight Database Schema
-- Create tables for pollution monitoring platform

-- Users profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  role TEXT DEFAULT 'citizen' CHECK (role IN ('citizen', 'government', 'admin')),
  organization TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Pollution reports from citizens
CREATE TABLE IF NOT EXISTS public.pollution_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  location_name TEXT NOT NULL,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  pollution_type TEXT NOT NULL CHECK (pollution_type IN ('air', 'water', 'noise', 'waste', 'other')),
  severity TEXT NOT NULL CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  image_url TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'reviewing', 'verified', 'resolved', 'rejected')),
  admin_notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- AQI data and forecasts
CREATE TABLE IF NOT EXISTS public.aqi_data (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  location_name TEXT NOT NULL,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  aqi_value INTEGER NOT NULL,
  pm25 DECIMAL(8, 2),
  pm10 DECIMAL(8, 2),
  no2 DECIMAL(8, 2),
  so2 DECIMAL(8, 2),
  co DECIMAL(8, 2),
  o3 DECIMAL(8, 2),
  data_type TEXT DEFAULT 'current' CHECK (data_type IN ('current', 'forecast')),
  forecast_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Policy recommendations from AI
CREATE TABLE IF NOT EXISTS public.policy_recommendations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('traffic', 'industrial', 'construction', 'waste', 'energy', 'other')),
  priority TEXT NOT NULL CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  implementation_status TEXT DEFAULT 'proposed' CHECK (implementation_status IN ('proposed', 'under_review', 'approved', 'implemented', 'rejected')),
  estimated_impact TEXT,
  cost_estimate TEXT,
  timeline TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Chat conversations with AI assistant
CREATE TABLE IF NOT EXISTS public.chat_conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  session_id TEXT NOT NULL,
  messages JSONB NOT NULL DEFAULT '[]',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pollution_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.aqi_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.policy_recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_conversations ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "profiles_select_own" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "profiles_insert_own" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- RLS Policies for pollution_reports
CREATE POLICY "reports_select_own" ON public.pollution_reports FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "reports_insert_own" ON public.pollution_reports FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "reports_update_own" ON public.pollution_reports FOR UPDATE USING (auth.uid() = user_id);

-- Allow government and admin users to view all reports
CREATE POLICY "reports_select_government" ON public.pollution_reports FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE profiles.id = auth.uid() 
    AND profiles.role IN ('government', 'admin')
  )
);

-- Allow admin users to update report status
CREATE POLICY "reports_update_admin" ON public.pollution_reports FOR UPDATE 
USING (
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE profiles.id = auth.uid() 
    AND profiles.role = 'admin'
  )
);

-- RLS Policies for aqi_data (public read access)
CREATE POLICY "aqi_data_select_all" ON public.aqi_data FOR SELECT TO authenticated USING (true);

-- RLS Policies for policy_recommendations
CREATE POLICY "policy_select_all" ON public.policy_recommendations FOR SELECT TO authenticated USING (true);
CREATE POLICY "policy_insert_government" ON public.policy_recommendations FOR INSERT 
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE profiles.id = auth.uid() 
    AND profiles.role IN ('government', 'admin')
  )
);

-- RLS Policies for chat_conversations
CREATE POLICY "chat_select_own" ON public.chat_conversations FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "chat_insert_own" ON public.chat_conversations FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "chat_update_own" ON public.chat_conversations FOR UPDATE USING (auth.uid() = user_id);

-- Create trigger to auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', '')
  )
  ON CONFLICT (id) DO NOTHING;
  
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- Insert sample AQI data for Delhi-NCR
INSERT INTO public.aqi_data (location_name, latitude, longitude, aqi_value, pm25, pm10, no2, so2, co, o3, data_type) VALUES
('Delhi Central', 28.6139, 77.2090, 287, 145.2, 198.5, 45.8, 12.3, 2.1, 89.4, 'current'),
('Gurgaon', 28.4595, 77.0266, 312, 167.8, 223.1, 52.4, 15.7, 2.8, 94.2, 'current'),
('Noida', 28.5355, 77.3910, 298, 152.3, 205.7, 48.9, 13.8, 2.4, 91.6, 'current'),
('Faridabad', 28.4089, 77.3178, 305, 159.4, 215.2, 50.1, 14.9, 2.6, 93.8, 'current'),
('Ghaziabad', 28.6692, 77.4538, 289, 148.7, 201.3, 46.5, 12.9, 2.2, 90.1, 'current');

-- Insert sample policy recommendations
INSERT INTO public.policy_recommendations (title, description, category, priority, estimated_impact, cost_estimate, timeline) VALUES
('Implement Odd-Even Vehicle Policy', 'Restrict vehicle movement based on license plate numbers during high pollution days', 'traffic', 'high', 'Reduce vehicular emissions by 30-40%', '₹50 lakhs for enforcement', '2-3 months'),
('Mandatory Industrial Air Filters', 'Require all industrial units to install advanced air filtration systems', 'industrial', 'urgent', 'Reduce industrial emissions by 60%', '₹500 crores subsidy program', '6-12 months'),
('Construction Dust Control', 'Implement strict dust control measures at all construction sites', 'construction', 'high', 'Reduce particulate matter by 25%', '₹100 crores for monitoring', '3-6 months'),
('Green Public Transport', 'Expand electric bus fleet and metro connectivity', 'traffic', 'medium', 'Long-term emission reduction of 45%', '₹2000 crores investment', '2-5 years');

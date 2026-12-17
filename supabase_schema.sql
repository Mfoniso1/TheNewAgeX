-- Create custom types
CREATE TYPE user_role AS ENUM ('student', 'admin');

-- 1. Profiles Table
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  name TEXT NOT NULL,
  role user_role DEFAULT 'student',
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Profiles RLS Policies
CREATE POLICY "Public profiles are viewable by everyone." ON profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can insert their own profile." ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile." ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- 2. Projects Table
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT DEFAULT 'general',
  requires_signup BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Projects are viewable by everyone." ON projects
  FOR SELECT USING (true);

CREATE POLICY "Only admins can insert projects." ON projects
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Only admins can update projects." ON projects
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Only admins can delete projects." ON projects
  FOR DELETE USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- 3. Project Members Table
CREATE TABLE project_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  joined_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, project_id)
);

ALTER TABLE project_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own memberships." ON project_members
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all memberships." ON project_members
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Users can join projects." ON project_members
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can leave projects." ON project_members
  FOR DELETE USING (auth.uid() = user_id);

-- 4. Summit Registrations Table
CREATE TABLE summit_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL, -- Optional, for guests
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE summit_registrations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own registrations." ON summit_registrations
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all summit registrations." ON summit_registrations
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Anyone can register for summits." ON summit_registrations
  FOR INSERT WITH CHECK (true);

-- 5. Services Table
CREATE TABLE services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  price TEXT NOT NULL,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Services are viewable by everyone." ON services
  FOR SELECT USING (true);

CREATE POLICY "Only admins can manage services." ON services
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- 6. Memberships Table
CREATE TABLE memberships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  price TEXT NOT NULL,
  description TEXT NOT NULL,
  level TEXT NOT NULL,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE memberships ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Memberships are viewable by everyone." ON memberships
  FOR SELECT USING (true);

CREATE POLICY "Only admins can manage memberships." ON memberships
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- 7. Site Settings Table
CREATE TABLE site_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Site settings are viewable by everyone." ON site_settings
  FOR SELECT USING (true);

CREATE POLICY "Only admins can manage site settings." ON site_settings
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- Trigger to automatically create a profile when a new user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, name, avatar_url, role)
  VALUES (new.id, new.raw_user_meta_data->>'name', new.raw_user_meta_data->>'avatar_url', 'student');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Insert some default CMS data to match existing in-memory database
INSERT INTO site_settings (key, value) VALUES (
  'home',
  '{"heroTitle": "IDEAS ARE CHEAP. EXECUTION IS EVERYTHING.", "heroSubtitle": "Stop watching tutorials. Start shipping products.", "roles": ["Developer", "Engineer", "Automation Specialist", "AI Specialist"]}'
);

INSERT INTO services (title, slug, description, price, active) VALUES
('AI Masterclass: Web + Backend + DB', 'ai-masterclass-web-backend-db', 'Build complete web apps with integrated backends and databases using AI-powered workflows.', '₦24,999', true),
('AI Masterclass: Mobile Apps', 'ai-masterclass-mobile-apps', 'Launch mobile products faster with AI-driven cross-platform workflows.', '₦49,999', true),
('AI Masterclass: Desktop Apps', 'ai-masterclass-desktop-apps', 'Ship high-performance desktop software across all major platforms.', '₦99,999', true);

INSERT INTO memberships (name, price, description, level, active) VALUES
('Free Tier', '₦0', 'Community access, monthly public sessions, and resource library.', 'free', true),
('Standard', '₦15k - ₦18k', 'Waitlist-based advisory session access for focused execution.', 'standard', true),
('Elite Execution', '₦20,000', 'Priority access with a 3-hour intensive hands-on build session.', 'elite', true);


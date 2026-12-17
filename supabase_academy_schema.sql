-- ============================================================================
-- NAX Academy (The New Age X) — Fresh Supabase Project Setup
-- Safe to run on a brand-new, empty Supabase project.
-- Paste this entire script into Supabase Dashboard -> SQL Editor -> Run.
-- ============================================================================

-- 1. Profiles Table (Required for /login and /admin CMS access)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_type t
    JOIN pg_namespace n ON n.oid = t.typnamespace
    WHERE t.typname = 'user_role' AND n.nspname = 'public'
  ) THEN
    CREATE TYPE public.user_role AS ENUM ('admin', 'student');
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL DEFAULT 'Admin',
  role public.user_role NOT NULL DEFAULT 'admin',
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Helper function to check admin role without RLS recursion
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = (SELECT auth.uid())
      AND role = 'admin'
  );
$$;

-- Automatically create an admin profile row when an admin user is added in Supabase Auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.profiles (id, name, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'name', split_part(NEW.email, '@', 1), 'Admin'),
    'admin'
  )
  ON CONFLICT (id) DO UPDATE SET role = 'admin';
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;
CREATE POLICY "Users can view their own profile" ON public.profiles
  FOR SELECT USING ((SELECT auth.uid()) = id OR public.is_admin());

DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
CREATE POLICY "Users can update their own profile" ON public.profiles
  FOR UPDATE USING ((SELECT auth.uid()) = id)
  WITH CHECK ((SELECT auth.uid()) = id);


-- 2. Parent Enrollments Table (Young App Builders)
CREATE TABLE IF NOT EXISTS public.academy_enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_name TEXT NOT NULL,
  parent_whatsapp TEXT NOT NULL,
  parent_email TEXT NOT NULL,
  students JSONB NOT NULL DEFAULT '[]'::jsonb,
  student_count INTEGER NOT NULL DEFAULT 1 CHECK (student_count >= 1 AND student_count <= 10),
  cohort_label TEXT NOT NULL,
  schedule_preference TEXT NOT NULL,
  program_name TEXT NOT NULL DEFAULT 'Young App Builders (YAB)',
  plan_id TEXT NOT NULL,
  plan_label TEXT NOT NULL,
  months INTEGER NOT NULL CHECK (months >= 1),
  promo_code TEXT,
  sibling_discount_applied BOOLEAN NOT NULL DEFAULT false,
  total_payable NUMERIC(12, 2) NOT NULL CHECK (total_payable >= 0),
  payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'verified', 'cancelled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_academy_enrollments_created_at
  ON public.academy_enrollments (created_at DESC);

ALTER TABLE public.academy_enrollments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can submit an academy enrollment" ON public.academy_enrollments;
CREATE POLICY "Anyone can submit an academy enrollment" ON public.academy_enrollments
  FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Admins can view all academy enrollments" ON public.academy_enrollments;
CREATE POLICY "Admins can view all academy enrollments" ON public.academy_enrollments
  FOR SELECT TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can update academy enrollments" ON public.academy_enrollments;
CREATE POLICY "Admins can update academy enrollments" ON public.academy_enrollments
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete academy enrollments" ON public.academy_enrollments;
CREATE POLICY "Admins can delete academy enrollments" ON public.academy_enrollments
  FOR DELETE TO authenticated USING (public.is_admin());


-- 3. Coming-Soon Tracks Waitlist Table (NAX Animation Studio & Buildray)
CREATE TABLE IF NOT EXISTS public.academy_waitlist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  track_id TEXT NOT NULL,
  track_name TEXT NOT NULL,
  parent_name TEXT NOT NULL,
  contact TEXT NOT NULL,
  child_age INTEGER CHECK (child_age IS NULL OR (child_age >= 5 AND child_age <= 20)),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_academy_waitlist_created_at
  ON public.academy_waitlist (created_at DESC);

ALTER TABLE public.academy_waitlist ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can join academy waitlist" ON public.academy_waitlist;
CREATE POLICY "Anyone can join academy waitlist" ON public.academy_waitlist
  FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Admins can view academy waitlist" ON public.academy_waitlist;
CREATE POLICY "Admins can view academy waitlist" ON public.academy_waitlist
  FOR SELECT TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete academy waitlist" ON public.academy_waitlist;
CREATE POLICY "Admins can delete academy waitlist" ON public.academy_waitlist
  FOR DELETE TO authenticated USING (public.is_admin());


-- 4. CMS: Parent Testimonials
CREATE TABLE IF NOT EXISTS public.academy_testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quote TEXT NOT NULL,
  parent_name TEXT NOT NULL,
  location_or_role TEXT NOT NULL DEFAULT 'Parent',
  child_tier TEXT,
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_academy_testimonials_active
  ON public.academy_testimonials (created_at DESC) WHERE active = true;

ALTER TABLE public.academy_testimonials ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Active academy testimonials are public" ON public.academy_testimonials;
CREATE POLICY "Active academy testimonials are public" ON public.academy_testimonials
  FOR SELECT TO anon, authenticated USING (active = true OR public.is_admin());

DROP POLICY IF EXISTS "Admins can manage academy testimonials" ON public.academy_testimonials;
CREATE POLICY "Admins can manage academy testimonials" ON public.academy_testimonials
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());


-- 5. CMS: Sample Student Projects
CREATE TABLE IF NOT EXISTS public.academy_student_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  student_name TEXT NOT NULL,
  student_age INTEGER CHECK (student_age IS NULL OR (student_age >= 5 AND student_age <= 20)),
  tier TEXT NOT NULL DEFAULT 'Builders (10–13)',
  description TEXT NOT NULL,
  demo_url TEXT,
  image_url TEXT,
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_academy_student_projects_active
  ON public.academy_student_projects (created_at DESC) WHERE active = true;

ALTER TABLE public.academy_student_projects ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Active student projects are public" ON public.academy_student_projects;
CREATE POLICY "Active student projects are public" ON public.academy_student_projects
  FOR SELECT TO anon, authenticated USING (active = true OR public.is_admin());

DROP POLICY IF EXISTS "Admins can manage student projects" ON public.academy_student_projects;
CREATE POLICY "Admins can manage student projects" ON public.academy_student_projects
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());


-- 6. CMS: Instructors & Founder Bios
CREATE TABLE IF NOT EXISTS public.academy_instructors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  bio TEXT NOT NULL,
  photo_url TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_academy_instructors_active
  ON public.academy_instructors (display_order ASC) WHERE active = true;

ALTER TABLE public.academy_instructors ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Active instructors are public" ON public.academy_instructors;
CREATE POLICY "Active instructors are public" ON public.academy_instructors
  FOR SELECT TO anon, authenticated USING (active = true OR public.is_admin());

DROP POLICY IF EXISTS "Admins can manage instructors" ON public.academy_instructors;
CREATE POLICY "Admins can manage instructors" ON public.academy_instructors
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());


-- 7. Explicit Table Privileges for anon & authenticated roles (RLS still enforces row-level access)
GRANT USAGE ON SCHEMA public TO anon, authenticated;

GRANT SELECT, UPDATE ON public.profiles TO authenticated;

GRANT INSERT ON public.academy_enrollments TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.academy_enrollments TO authenticated;

GRANT INSERT ON public.academy_waitlist TO anon, authenticated;
GRANT SELECT, DELETE ON public.academy_waitlist TO authenticated;

GRANT SELECT ON public.academy_testimonials TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.academy_testimonials TO authenticated;

GRANT SELECT ON public.academy_student_projects TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.academy_student_projects TO authenticated;

GRANT SELECT ON public.academy_instructors TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.academy_instructors TO authenticated;

-- ============================================================================
-- NEXT STEP: MAKE YOURSELF AN ADMIN
-- 1. Create your account in Supabase Dashboard -> Authentication -> Users
--    (or sign up at /login on the site).
-- 2. Run this single line in SQL Editor (replace with your email):
--
-- UPDATE public.profiles
-- SET role = 'admin'
-- WHERE id = (SELECT id FROM auth.users WHERE email = 'techskill.inclusion@gmail.com');
-- ============================================================================

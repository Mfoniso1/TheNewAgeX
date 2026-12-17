import { supabase, isSupabaseConfigured } from '@/src/lib/supabase';

export interface AcademyEnrollmentPayload {
  parent_name: string;
  parent_whatsapp: string;
  parent_email: string;
  students: { name: string; age: string }[];
  student_count: number;
  cohort_label: string;
  schedule_preference: string;
  program_name: string;
  plan_id: string;
  plan_label: string;
  months: number;
  promo_code: string | null;
  sibling_discount_applied: boolean;
  total_payable: number;
}

export interface AcademyWaitlistPayload {
  track_id: string;
  track_name: string;
  parent_name: string;
  contact: string;
  child_age: number | null;
}

export interface AcademyTestimonial {
  id: string;
  quote: string;
  parent_name: string;
  location_or_role: string;
  child_tier?: string | null;
  active: boolean;
  created_at?: string;
}

export interface AcademyStudentProject {
  id: string;
  title: string;
  student_name: string;
  student_age?: number | null;
  tier: string;
  description: string;
  demo_url?: string | null;
  image_url?: string | null;
  active: boolean;
  created_at?: string;
}

export interface AcademyInstructor {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo_url?: string | null;
  display_order?: number;
  active: boolean;
  created_at?: string;
}

export const academyService = {
  async submitEnrollment(payload: AcademyEnrollmentPayload) {
    if (!isSupabaseConfigured) return { success: false, error: 'Supabase not configured' };
    try {
      const { error } = await supabase.from('academy_enrollments').insert(payload);
      if (error) {
        console.error('Enrollment insert failed:', error.message);
        return { success: false, error: error.message };
      }
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Unknown error' };
    }
  },

  async submitWaitlist(payload: AcademyWaitlistPayload) {
    if (!isSupabaseConfigured) return { success: false, error: 'Supabase not configured' };
    try {
      const { error } = await supabase.from('academy_waitlist').insert(payload);
      if (error) {
        console.error('Waitlist insert failed:', error.message);
        return { success: false, error: error.message };
      }
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Unknown error' };
    }
  },

  async getPublicSocialProof(): Promise<{
    testimonials: AcademyTestimonial[];
    projects: AcademyStudentProject[];
    instructors: AcademyInstructor[];
  }> {
    if (!isSupabaseConfigured) {
      return { testimonials: [], projects: [], instructors: [] };
    }
    try {
      const [tRes, pRes, iRes] = await Promise.all([
        supabase
          .from('academy_testimonials')
          .select('*')
          .eq('active', true)
          .order('created_at', { ascending: false }),
        supabase
          .from('academy_student_projects')
          .select('*')
          .eq('active', true)
          .order('created_at', { ascending: false }),
        supabase
          .from('academy_instructors')
          .select('*')
          .eq('active', true)
          .order('display_order', { ascending: true }),
      ]);

      return {
        testimonials: (tRes.data as AcademyTestimonial[]) || [],
        projects: (pRes.data as AcademyStudentProject[]) || [],
        instructors: (iRes.data as AcademyInstructor[]) || [],
      };
    } catch {
      return { testimonials: [], projects: [], instructors: [] };
    }
  },
};

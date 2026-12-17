import { supabase } from '../lib/supabase';

export const sheetDB = {
  getSpots: async () => {
    try {
      const { count } = await supabase
        .from('summit_registrations')
        .select('*', { count: 'exact', head: true });
      
      const taken = count || 0;
      return { taken, total: 100 };
    } catch (error) {
      return { taken: 56, total: 100 };
    }
  },

  getTestimonials: async () => {
    try {
      const { data, error } = await supabase.from('testimonials').select('*').eq('active', true).order('created_at', { ascending: false });
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error(error);
      return [];
    }
  },

  getFaqs: async () => {
    try {
      const { data, error } = await supabase.from('faqs').select('*').eq('active', true).order('created_at', { ascending: true });
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error(error);
      return [];
    }
  },

  getExecutionMissions: async () => {
    try {
      const { data, error } = await supabase.from('missions').select('*').eq('active', true).order('created_at', { ascending: true });
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error(error);
      return [];
    }
  },

  getSiteSetting: async (key: string, defaultValue: any) => {
    try {
      const { data, error } = await supabase.from('site_settings').select('value').eq('key', key).single();
      if (error) throw error;
      return data?.value || defaultValue;
    } catch (error) {
      console.error(error);
      return defaultValue;
    }
  },

  getServices: async () => {
    try {
      const { data, error } = await supabase.from('services').select('*').eq('active', true);
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error(error);
      return [];
    }
  },

  getMembership: async () => {
    try {
      const { data, error } = await supabase.from('memberships').select('*').eq('active', true);
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error(error);
      return [];
    }
  },

  getHomeContent: async () => {
    try {
      const { data, error } = await supabase.from('site_settings').select('value').eq('key', 'home').single();
      if (error) throw error;
      return data?.value || { heroTitle: 'IDEAS ARE CHEAP. EXECUTION IS EVERYTHING.', heroSubtitle: 'Stop watching tutorials. Start shipping products.', roles: ['Developer'] };
    } catch (error) {
      console.error(error);
      return { heroTitle: 'IDEAS ARE CHEAP. EXECUTION IS EVERYTHING.', heroSubtitle: 'Stop watching tutorials. Start shipping products.', roles: ['Developer'] };
    }
  },

  getProjects: async () => {
    try {
      const { data, error } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error(error);
      return [];
    }
  },

  getSummitRegistrations: async () => {
    try {
      const { data, error } = await supabase.from('summit_registrations').select('id, name, email').order('created_at', { ascending: false });
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error(error);
      return [];
    }
  },

  signup: async (data: { name: string; email: string; password: string }) => {
    try {
      const { data: authData, error } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          data: {
            name: data.name,
          }
        }
      });

      if (error) throw error;
      return { success: true, user: authData.user };
    } catch (error: any) {
      return { success: false, error: error.message || 'Signup failed' };
    }
  },

  joinProject: async (data: { userId: string; projectId: string }) => {
    try {
      const { error } = await supabase.from('project_members').insert({
        user_id: data.userId,
        project_id: data.projectId,
      });

      if (error) throw error;
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message || 'Could not join project' };
    }
  },

  register: async (data: { name: string; email: string; whatsapp: string; service?: string; price?: string; receiptName?: string }) => {
    try {
      const { error } = await supabase.from('summit_registrations').insert({
        name: data.name,
        email: data.email,
        // Optional: Save whatsapp/service metadata if we expand the table, or use JSON column
        // For now, summit_registrations has name and email natively
      });

      if (error) throw error;
      return { success: true };
    } catch (error: any) {
      console.error('Registration error:', error);
      return { success: false, error: error.message };
    }
  }
};

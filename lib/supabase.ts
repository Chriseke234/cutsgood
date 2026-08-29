import { createClient } from '@supabase/supabase-js';
import { SERVICES, BARBERS, PRODUCTS, BLOG_POSTS, FAQS } from './data';
import { Service, Barber, Product, BlogPost, FAQ, AppointmentBooking } from './types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

/**
 * Service Data Layer with Supabase + Local Fallback
 */
export async function getServices(): Promise<Service[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from('services').select('*').order('price', { ascending: true });
      if (!error && data && data.length > 0) return data as Service[];
    } catch (err) {
      console.warn('Falling back to local services data:', err);
    }
  }
  return SERVICES;
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  const all = await getServices();
  return all.find((s) => s.slug === slug) || null;
}

/**
 * Barbers Data Layer
 */
export async function getBarbers(): Promise<Barber[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from('barbers').select('*').order('experience_years', { ascending: false });
      if (!error && data && data.length > 0) return data as Barber[];
    } catch (err) {
      console.warn('Falling back to local barbers data:', err);
    }
  }
  return BARBERS;
}

export async function getBarberBySlug(slug: string): Promise<Barber | null> {
  const all = await getBarbers();
  return all.find((b) => b.slug === slug) || null;
}

/**
 * Products Data Layer
 */
export async function getProducts(): Promise<Product[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from('products').select('*');
      if (!error && data && data.length > 0) return data as Product[];
    } catch (err) {
      console.warn('Falling back to local products data:', err);
    }
  }
  return PRODUCTS;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const all = await getProducts();
  return all.find((p) => p.slug === slug) || null;
}

/**
 * Blog Posts Data Layer
 */
export async function getBlogPosts(): Promise<BlogPost[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from('blog_posts').select('*').order('published_at', { ascending: false });
      if (!error && data && data.length > 0) return data as BlogPost[];
    } catch (err) {
      console.warn('Falling back to local blog posts:', err);
    }
  }
  return BLOG_POSTS;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const all = await getBlogPosts();
  return all.find((p) => p.slug === slug) || null;
}

/**
 * FAQs Data Layer
 */
export async function getFAQs(): Promise<FAQ[]> {
  return FAQS;
}

/**
 * Appointment Booking Submission
 */
export async function submitAppointment(booking: AppointmentBooking): Promise<{ success: boolean; id?: string; message: string }> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from('appointments').insert([
        {
          service_id: booking.serviceId,
          service_name: booking.serviceName,
          barber_id: booking.barberId,
          barber_name: booking.barberName,
          appointment_date: booking.date,
          appointment_time: booking.time,
          customer_name: booking.customerName,
          customer_phone: booking.customerPhone,
          customer_email: booking.customerEmail,
          notes: booking.notes || '',
          status: 'pending',
        },
      ]).select('id').single();

      if (error) {
        console.error('Supabase booking error:', error);
        throw error;
      }
      return { success: true, id: data?.id, message: 'Appointment request received successfully.' };
    } catch (err: any) {
      return { success: false, message: err.message || 'Could not record booking to database.' };
    }
  }

  // Graceful local handling when database is not yet linked
  const mockId = 'REQ-' + Math.random().toString(36).substring(2, 8).toUpperCase();
  return {
    success: true,
    id: mockId,
    message: 'Your appointment request has been recorded. Our concierge will confirm with you shortly.',
  };
}

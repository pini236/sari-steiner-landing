'use server';

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

interface ContactResult {
  success: boolean;
  error?: string;
}

// Simple in-memory rate limiting (use Redis in production)
const submissions = new Map<string, number[]>();
const RATE_LIMIT = 3;
const RATE_WINDOW = 60 * 60 * 1000; // 1 hour

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const userSubmissions = submissions.get(ip) || [];
  const recentSubmissions = userSubmissions.filter(time => now - time < RATE_WINDOW);

  if (recentSubmissions.length >= RATE_LIMIT) {
    return false;
  }

  submissions.set(ip, [...recentSubmissions, now]);
  return true;
}

export async function submitContactForm(
  data: ContactFormData,
  ip: string = 'unknown'
): Promise<ContactResult> {
  // Validate
  if (!data.name?.trim() || !data.email?.trim() || !data.message?.trim()) {
    return { success: false, error: 'All fields are required' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    return { success: false, error: 'Invalid email address' };
  }

  // Rate limit check
  if (!checkRateLimit(ip)) {
    return { success: false, error: 'Too many submissions. Please try again later.' };
  }

  // In production, send email via Resend here
  // For now, just simulate success
  console.log('Contact form submission:', data);

  return { success: true };
}

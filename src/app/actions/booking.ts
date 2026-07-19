export interface BookingSubmission {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guestCount: string;
  location: string;
  serviceTime: string;
  details: string;
}

// Connect a real service here later: Formspree, Resend, Supabase, EmailJS,
// or a Next.js API route. Keep this function signature so the form UI does
// not need to change when the endpoint is added.
export async function submitBookingInquiry(submission: BookingSubmission) {
  void submission;
  await new Promise((resolve) => setTimeout(resolve, 650));
  return { ok: true };
}

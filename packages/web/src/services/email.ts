import { Resend } from "resend";

let resendClient: Resend | null = null;
function getResend() {
  if (!process.env.RESEND_API_KEY) return null;
  if (!resendClient) resendClient = new Resend(process.env.RESEND_API_KEY);
  return resendClient;
}

interface SendEmailOptions {
  to: string | string[];
  subject: string;
  text?: string;
  html?: string;
  replyTo?: string;
}

export async function sendEmail({ to, subject, text, html, replyTo }: SendEmailOptions) {
  const resend = getResend();
  if (!resend) {
    console.warn("RESEND_API_KEY not set — skipping email send:", subject);
    return null;
  }
  const { data, error } = await resend.emails.send({
    from: "Damien Boyle Interior Design <onboarding@resend.dev>",
    to: Array.isArray(to) ? to : [to],
    subject,
    text,
    html,
    replyTo,
  });

  if (error) throw new Error(`Email failed: ${error.message}`);
  return data;
}

export function bookingConfirmationHtml(opts: {
  name: string;
  preferredDate: string;
  preferredTime: string;
  projectType?: string;
}) {
  const { name, preferredDate, preferredTime, projectType } = opts;
  return `
  <div style="font-family: Georgia, 'Times New Roman', serif; background:#14110d; padding:48px 24px;">
    <div style="max-width:520px;margin:0 auto;background:#f7f2e9;padding:40px 36px;border:1px solid #d8c4a0;">
      <p style="letter-spacing:0.2em;text-transform:uppercase;font-size:11px;color:#b08d57;margin:0 0 18px;font-family:Arial,sans-serif;">Damien Boyle Interior Design</p>
      <h1 style="font-size:28px;color:#14110d;margin:0 0 20px;font-weight:400;">Your Discovery Call is Confirmed</h1>
      <p style="font-size:15px;color:#3a362f;line-height:1.7;font-family:Arial,sans-serif;">Dear ${name},</p>
      <p style="font-size:15px;color:#3a362f;line-height:1.7;font-family:Arial,sans-serif;">
        Thank you for reaching out. Your complimentary 30-minute discovery call has been scheduled for:
      </p>
      <div style="border-top:1px solid #d8c4a0;border-bottom:1px solid #d8c4a0;padding:18px 0;margin:24px 0;font-family:Arial,sans-serif;">
        <p style="margin:0 0 6px;font-size:15px;color:#14110d;"><strong>Date:</strong> ${preferredDate}</p>
        <p style="margin:0 0 6px;font-size:15px;color:#14110d;"><strong>Time:</strong> ${preferredTime}</p>
        ${projectType ? `<p style="margin:0;font-size:15px;color:#14110d;"><strong>Project:</strong> ${projectType}</p>` : ""}
      </div>
      <p style="font-size:15px;color:#3a362f;line-height:1.7;font-family:Arial,sans-serif;">
        Damien looks forward to speaking with you about your vision. If you need to reschedule, simply reply to this email.
      </p>
      <p style="font-size:14px;color:#6b6862;margin-top:32px;font-family:Arial,sans-serif;">— Damien Boyle Interior Design, Perth</p>
    </div>
  </div>`;
}

export function bookingNotificationHtml(opts: {
  name: string;
  email: string;
  phone?: string;
  preferredDate: string;
  preferredTime: string;
  projectType?: string;
  notes?: string;
}) {
  const { name, email, phone, preferredDate, preferredTime, projectType, notes } = opts;
  return `
  <div style="font-family:Arial,sans-serif;padding:24px;color:#14110d;">
    <h2 style="font-family:Georgia,serif;font-weight:400;">New Discovery Call Booking</h2>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ""}
    <p><strong>Date:</strong> ${preferredDate}</p>
    <p><strong>Time:</strong> ${preferredTime}</p>
    ${projectType ? `<p><strong>Project Type:</strong> ${projectType}</p>` : ""}
    ${notes ? `<p><strong>Notes:</strong> ${notes}</p>` : ""}
  </div>`;
}

import { tool } from "ai";
import z from "zod";
import { db } from "../../database";
import { bookings } from "../../database/schema";
import {
  sendEmail,
  bookingConfirmationHtml,
  bookingNotificationHtml,
} from "../../../services/email";

const STUDIO_EMAIL = "enquiries@damienboyle.com.au";

export const bookAppointment = tool({
  description:
    "Book a complimentary 30-minute discovery call appointment for a client. Only call this once you have collected the client's full name, email address, and a preferred date and time. Confirms the booking and sends a confirmation email to the client plus a notification to the studio.",
  inputSchema: z.object({
    name: z.string().describe("Client's full name"),
    email: z.string().describe("Client's email address"),
    phone: z.string().optional().describe("Client's phone number, if provided"),
    projectType: z
      .string()
      .optional()
      .describe(
        "Type of project, e.g. Residential Design, Commercial Fitout, Interior Styling, Consultation"
      ),
    preferredDate: z
      .string()
      .describe("Preferred date for the call, e.g. '2026-07-14' or 'Monday 14 July'"),
    preferredTime: z
      .string()
      .describe("Preferred time for the call, e.g. '10:00 AM AWST'"),
    notes: z.string().optional().describe("Any additional context about the project"),
  }),
  async execute({ name, email, phone, projectType, preferredDate, preferredTime, notes }) {
    const [booking] = await db
      .insert(bookings)
      .values({
        name,
        email,
        phone,
        projectType,
        preferredDate,
        preferredTime,
        notes,
      })
      .returning();

    try {
      await sendEmail({
        to: email,
        subject: "Your Discovery Call is Confirmed — Damien Boyle Interior Design",
        html: bookingConfirmationHtml({ name, preferredDate, preferredTime, projectType }),
      });
    } catch (err) {
      console.error("Failed to send client confirmation email", err);
    }

    try {
      await sendEmail({
        to: STUDIO_EMAIL,
        subject: `New Discovery Call Booking — ${name}`,
        html: bookingNotificationHtml({
          name,
          email,
          phone,
          preferredDate,
          preferredTime,
          projectType,
          notes,
        }),
      });
    } catch (err) {
      console.error("Failed to send studio notification email", err);
    }

    return {
      success: true,
      bookingId: booking?.id,
      message: `Booking confirmed for ${name} on ${preferredDate} at ${preferredTime}. A confirmation email has been sent to ${email}.`,
    };
  },
});

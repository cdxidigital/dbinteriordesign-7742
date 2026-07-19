import { Hono } from 'hono';
import { cors } from "hono/cors"
import { createAgentUIStreamResponse } from "ai";
import { agent } from "./agent";
import { auth } from "./auth";
import { db } from "./database";
import { contactMessages, bookings } from "./database/schema";
import { sendEmail } from "../services/email";
import { desc } from "drizzle-orm";
import { authMiddleware, requireAuth } from "./middleware/auth";
import { projectsRoutes } from "./routes/projects";

const app = new Hono()
  .use(cors({ origin: (origin) => origin ?? "*", credentials: true, exposeHeaders: ["set-auth-token"] }))
  .on(["GET", "POST"], "/api/auth/*", (c) => auth.handler(c.req.raw))
  .basePath('api')
  .use("*", authMiddleware)
  .get('/ping', (c) => c.json({ message: `Pong! ${Date.now()}` }, 200))
  .get('/health', (c) => c.json({ status: 'ok' }, 200))
  .get("/me", (c) => c.json({ user: c.get("user") }, 200))
  .route("/projects", projectsRoutes)
  .post("/agent/messages", async (c) => {
    const { messages } = await c.req.json();
    return createAgentUIStreamResponse({ agent, uiMessages: messages });
  })
  .post("/contact", async (c) => {
    const body = await c.req.json<{
      name: string;
      email: string;
      projectType?: string;
      message: string;
    }>();

    const [saved] = await db
      .insert(contactMessages)
      .values({
        name: body.name,
        email: body.email,
        projectType: body.projectType,
        message: body.message,
      })
      .returning();

    try {
      await sendEmail({
        to: "enquiries@damienboyle.com.au",
        subject: `New Enquiry — ${body.name}`,
        html: `<div style="font-family:Arial,sans-serif;"><h2>New Enquiry</h2><p><strong>Name:</strong> ${body.name}</p><p><strong>Email:</strong> ${body.email}</p>${body.projectType ? `<p><strong>Project Type:</strong> ${body.projectType}</p>` : ""}<p><strong>Message:</strong> ${body.message}</p></div>`,
        replyTo: body.email,
      });
    } catch (err) {
      console.error("Failed to send contact notification email", err);
    }

    return c.json({ success: true, id: saved?.id }, 201);
  })
  .get("/bookings", requireAuth, async (c) => {
    const all = await db.select().from(bookings).orderBy(desc(bookings.createdAt));
    return c.json({ bookings: all }, 200);
  });

export type AppType = typeof app;
export default app;

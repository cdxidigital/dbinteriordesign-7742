import { Hono } from "hono";
import { z } from "zod";
import { eq, asc } from "drizzle-orm";
import { PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { db } from "../database";
import { projects } from "../database/schema";
import { s3 } from "../lib/s3";
import { requireAuth } from "../middleware/auth";

const PROJECT_INPUT = z.object({
  title: z.string().min(1),
  subtitle: z.string().min(1),
  imageKey: z.string().min(1),
  sortOrder: z.number().optional(),
});

async function withSignedUrl<T extends { imageUrl: string }>(row: T) {
  const url = await getSignedUrl(
    s3,
    new GetObjectCommand({ Bucket: process.env.S3_BUCKET, Key: row.imageUrl }),
    { expiresIn: 60 * 60 * 24 * 7 }
  );
  return { ...row, imageUrl: url, imageKey: row.imageUrl };
}

export const projectsRoutes = new Hono()
  // Public: list all projects with fresh signed image URLs
  .get("/", async (c) => {
    const rows = await db.select().from(projects).orderBy(asc(projects.sortOrder));
    const withUrls = await Promise.all(rows.map(withSignedUrl));
    return c.json({ projects: withUrls }, 200);
  })

  // Admin: presign an upload for a new project image
  .post("/upload/presign", requireAuth, async (c) => {
    const { filename, contentType } = await c.req.json<{ filename: string; contentType: string }>();
    const key = `projects/${Date.now()}-${filename.replace(/[^a-zA-Z0-9.\-_]/g, "_")}`;

    const url = await getSignedUrl(
      s3,
      new PutObjectCommand({ Bucket: process.env.S3_BUCKET, Key: key, ContentType: contentType }),
      { expiresIn: 600 }
    );

    return c.json({ url, key }, 200);
  })

  // Admin: create a project
  .post("/", requireAuth, async (c) => {
    const body = PROJECT_INPUT.parse(await c.req.json());
    const [row] = await db
      .insert(projects)
      .values({
        title: body.title,
        subtitle: body.subtitle,
        imageUrl: body.imageKey,
        sortOrder: body.sortOrder ?? 0,
      })
      .returning();
    return c.json({ project: row }, 201);
  })

  // Admin: update a project
  .put("/:id", requireAuth, async (c) => {
    const id = Number(c.req.param("id"));
    const body = PROJECT_INPUT.partial().parse(await c.req.json());

    const updates: Record<string, unknown> = { updatedAt: new Date() };
    if (body.title !== undefined) updates.title = body.title;
    if (body.subtitle !== undefined) updates.subtitle = body.subtitle;
    if (body.imageKey !== undefined) updates.imageUrl = body.imageKey;
    if (body.sortOrder !== undefined) updates.sortOrder = body.sortOrder;

    const [row] = await db.update(projects).set(updates).where(eq(projects.id, id)).returning();
    if (!row) return c.json({ message: "Not found" }, 404);
    return c.json({ project: row }, 200);
  })

  // Admin: delete a project
  .delete("/:id", requireAuth, async (c) => {
    const id = Number(c.req.param("id"));
    await db.delete(projects).where(eq(projects.id, id));
    return c.json({ success: true }, 200);
  });

import { defineAction, z, type ActionsModule } from "@hatch/space-sdk";
import { desc, eq } from "drizzle-orm";
import * as schema from "./schema";

const imageInput = z.object({
  dataBase64: z.string().min(1),
  mimeType: z.string().min(1),
});

function b64(s: string): Uint8Array {
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function extFor(mime: string) {
  if (mime.includes("png")) return "png";
  if (mime.includes("webp")) return "webp";
  return "jpg";
}

export const Actions = {
  listGallery: defineAction({
    description: "Lists gallery entries Muse added after the two seeded samples, newest first, with before/after image URLs.",
    request: z.object({}),
    response: z.object({
      entries: z.array(z.object({
        id: z.number(), title: z.string(), date: z.string(), note: z.string(),
        beforeUrl: z.string().nullable(), afterUrl: z.string().nullable(),
      })),
    }),
    async handler(ctx) {
      const rows = await ctx.db<typeof schema>().select().from(schema.galleryEntries)
        .orderBy(desc(schema.galleryEntries.id));
      const entries = await Promise.all(rows.map(async (r) => ({
        id: r.id, title: r.title, date: r.date, note: r.note,
        beforeUrl: r.beforeBlobKey ? await ctx.blobs.getUrl(r.beforeBlobKey) : null,
        afterUrl: r.afterBlobKey ? await ctx.blobs.getUrl(r.afterBlobKey) : null,
      })));
      return { entries };
    },
  }),

  addGalleryEntry: defineAction({
    description: "Adds one enhanced-photo result to the gallery: title, optional before and after images (base64), date, and a note or verdict.",
    request: z.object({
      title: z.string().trim().min(1).max(120),
      date: z.string().max(40).default(""),
      note: z.string().max(600).default(""),
      beforeImage: imageInput.optional(),
      afterImage: imageInput.optional(),
    }),
    response: z.object({ id: z.number() }),
    async handler(ctx, args) {
      const stamp = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      let beforeBlobKey: string | null = null;
      let afterBlobKey: string | null = null;
      if (args.beforeImage) {
        beforeBlobKey = `gallery/${stamp}-before.${extFor(args.beforeImage.mimeType)}`;
        await ctx.blobs.put(beforeBlobKey, b64(args.beforeImage.dataBase64), { contentType: args.beforeImage.mimeType });
      }
      if (args.afterImage) {
        afterBlobKey = `gallery/${stamp}-after.${extFor(args.afterImage.mimeType)}`;
        await ctx.blobs.put(afterBlobKey, b64(args.afterImage.dataBase64), { contentType: args.afterImage.mimeType });
      }
      const [row] = await ctx.db<typeof schema>().insert(schema.galleryEntries)
        .values({ title: args.title, date: args.date, note: args.note, beforeBlobKey, afterBlobKey })
        .returning();
      if (!row) throw new Error("Could not add that gallery entry.");
      ctx.invalidateQueries();
      return { id: row.id };
    },
  }),

  deleteGalleryEntry: defineAction({
    description: "Removes one gallery entry Muse added earlier, by id.",
    request: z.object({ id: z.number().int().positive() }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const [row] = await db.select().from(schema.galleryEntries).where(eq(schema.galleryEntries.id, args.id));
      if (row?.beforeBlobKey) await ctx.blobs.delete(row.beforeBlobKey).catch(() => {});
      if (row?.afterBlobKey) await ctx.blobs.delete(row.afterBlobKey).catch(() => {});
      await db.delete(schema.galleryEntries).where(eq(schema.galleryEntries.id, args.id));
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),
} satisfies ActionsModule;

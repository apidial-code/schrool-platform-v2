import { router, publicProcedure, protectedProcedure } from "../_core/trpc";
import { z } from "zod";
import { getDb } from "../db";
import { importantNotes } from "../../drizzle/schema";
import { eq, and } from "drizzle-orm";

export const notesRouter = router({
  // Get all active notes (public - students can view without auth for now)
  list: publicProcedure
    .input(z.object({
      category: z.enum(["methodology", "study_tips", "quick_reference"]).optional(),
    }).optional())
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      let query = db
        .select()
        .from(importantNotes)
        .where(eq(importantNotes.isActive, 1))
        .$dynamic();

      if (input?.category) {
        query = query.where(eq(importantNotes.category, input.category));
      }

      const notes = await query.orderBy(importantNotes.orderIndex, importantNotes.createdAt);
      return notes;
    }),

  // Get note by ID
  getById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const [note] = await db
        .select()
        .from(importantNotes)
        .where(and(
          eq(importantNotes.id, input.id),
          eq(importantNotes.isActive, 1)
        ))
        .limit(1);

      if (!note) {
        throw new Error("Note not found");
      }

      return note;
    }),

  // Create note (admin only - will add admin check later)
  create: protectedProcedure
    .input(z.object({
      category: z.enum(["methodology", "study_tips", "quick_reference"]),
      title: z.string().min(1).max(255),
      content: z.string().min(1),
      fileUrl: z.string().optional(),
      fileKey: z.string().optional(),
      orderIndex: z.number().default(0),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const [note] = await db.insert(importantNotes).values(input).$returningId();
      return { id: note.id, success: true };
    }),

  // Update note (admin only)
  update: protectedProcedure
    .input(z.object({
      id: z.number(),
      category: z.enum(["methodology", "study_tips", "quick_reference"]).optional(),
      title: z.string().min(1).max(255).optional(),
      content: z.string().min(1).optional(),
      fileUrl: z.string().optional(),
      fileKey: z.string().optional(),
      orderIndex: z.number().optional(),
      isActive: z.number().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const { id, ...data } = input;
      await db.update(importantNotes).set(data).where(eq(importantNotes.id, id));
      return { success: true };
    }),

  // Delete note (admin only - soft delete by setting isActive = 0)
  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      await db.update(importantNotes).set({ isActive: 0 }).where(eq(importantNotes.id, input.id));
      return { success: true };
    }),
});

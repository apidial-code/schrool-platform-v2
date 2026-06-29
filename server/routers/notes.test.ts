import { describe, it, expect, beforeAll } from "vitest";
import { appRouter } from "../routers";
import { getDb } from "../db";
import { importantNotes } from "../../drizzle/schema";
import { eq } from "drizzle-orm";

describe("Notes Router", () => {
  let testNoteId: number;

  beforeAll(async () => {
    // Clean up any existing test notes
    const db = await getDb();
    if (db) {
      await db.delete(importantNotes).where(eq(importantNotes.title, "Test Note"));
    }
  });

  it("should list all active notes", async () => {
    const caller = appRouter.createCaller({
      user: null,
      req: {} as any,
      res: {} as any,
    });

    const notes = await caller.notes.list();
    expect(Array.isArray(notes)).toBe(true);
  });

  it("should filter notes by category", async () => {
    const caller = appRouter.createCaller({
      user: null,
      req: {} as any,
      res: {} as any,
    });

    const methodologyNotes = await caller.notes.list({ category: "methodology" });
    expect(Array.isArray(methodologyNotes)).toBe(true);
    
    // All returned notes should be methodology category
    methodologyNotes.forEach(note => {
      expect(note.category).toBe("methodology");
    });
  });

  it("should create a new note (protected)", async () => {
    const caller = appRouter.createCaller({
      user: { id: 1, name: "Test User", role: "admin" } as any,
      req: {} as any,
      res: {} as any,
    });

    const result = await caller.notes.create({
      category: "study_tips",
      title: "Test Note",
      content: "This is a test note for vitest",
      orderIndex: 0,
    });

    expect(result.success).toBe(true);
    expect(result.id).toBeDefined();
    testNoteId = result.id;
  });

  it("should get note by ID", async () => {
    if (!testNoteId) {
      // Create a note first
      const db = await getDb();
      if (db) {
        const [note] = await db.insert(importantNotes).values({
          category: "study_tips",
          title: "Test Note",
          content: "This is a test note",
          orderIndex: 0,
          isActive: 1,
        }).$returningId();
        testNoteId = note.id;
      }
    }

    const caller = appRouter.createCaller({
      user: null,
      req: {} as any,
      res: {} as any,
    });

    const note = await caller.notes.getById({ id: testNoteId });
    expect(note).toBeDefined();
    expect(note.title).toBe("Test Note");
    expect(note.category).toBe("study_tips");
  });

  it("should update a note", async () => {
    if (!testNoteId) {
      // Create a note first
      const db = await getDb();
      if (db) {
        const [note] = await db.insert(importantNotes).values({
          category: "study_tips",
          title: "Test Note",
          content: "This is a test note",
          orderIndex: 0,
          isActive: 1,
        }).$returningId();
        testNoteId = note.id;
      }
    }

    const caller = appRouter.createCaller({
      user: { id: 1, name: "Test User", role: "admin" } as any,
      req: {} as any,
      res: {} as any,
    });

    const result = await caller.notes.update({
      id: testNoteId,
      title: "Updated Test Note",
      content: "Updated content",
    });

    expect(result.success).toBe(true);

    // Verify the update
    const updatedNote = await caller.notes.getById({ id: testNoteId });
    expect(updatedNote.title).toBe("Updated Test Note");
    expect(updatedNote.content).toBe("Updated content");
  });

  it("should soft delete a note", async () => {
    if (!testNoteId) {
      // Create a note first
      const db = await getDb();
      if (db) {
        const [note] = await db.insert(importantNotes).values({
          category: "study_tips",
          title: "Test Note",
          content: "This is a test note",
          orderIndex: 0,
          isActive: 1,
        }).$returningId();
        testNoteId = note.id;
      }
    }

    const caller = appRouter.createCaller({
      user: { id: 1, name: "Test User", role: "admin" } as any,
      req: {} as any,
      res: {} as any,
    });

    const result = await caller.notes.delete({ id: testNoteId });
    expect(result.success).toBe(true);

    // Verify the note is no longer in active list
    const notes = await caller.notes.list();
    const deletedNote = notes.find(n => n.id === testNoteId);
    expect(deletedNote).toBeUndefined();
  });
});

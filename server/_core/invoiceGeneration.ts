import { PDFDocument, rgb, degrees } from "pdf-lib";
import { getDb } from "../db";
import { enrollments, users, courses } from "../../drizzle/schema";
import { eq } from "drizzle-orm";

export interface InvoiceData {
  enrollmentId: number;
  invoiceNumber: string;
  invoiceDate: Date;
  dueDate: Date;
  amount: number;
  description: string;
}

/**
 * Generate invoice PDF
 */
export async function generateInvoicePDF(
  data: InvoiceData
): Promise<Buffer> {
  try {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // Get enrollment details
    const enrollmentResult = await db.select().from(enrollments).where(eq(enrollments.id, data.enrollmentId)).limit(1);
    const enrollment = enrollmentResult?.[0];

    if (!enrollment) {
      throw new Error(`Enrollment not found: ${data.enrollmentId}`);
    }

    // Get user details
    const userResult = await db.select().from(users).where(eq(users.id, enrollment.userId)).limit(1);
    const user = userResult?.[0];

    if (!user) {
      throw new Error(`User not found: ${enrollment.userId}`);
    }

    // Get course details
    const courseResult = await db.select().from(courses).where(eq(courses.id, enrollment.courseId)).limit(1);
    const course = courseResult?.[0];

    // Create PDF document
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([612, 792]); // Letter size
    const { width, height } = page.getSize();

    // Set up fonts
    const fontSize = 12;
    const titleFontSize = 24;
    const sectionFontSize = 14;

    // Header
    page.drawText("SCHROOL", {
      x: 50,
      y: height - 50,
      size: titleFontSize,
      color: rgb(0, 102, 204), // Blue
    });

    page.drawText("INVOICE", {
      x: width - 150,
      y: height - 50,
      size: sectionFontSize,
      color: rgb(0, 0, 0),
    });

    // Invoice details
    let yPosition = height - 100;

    page.drawText(`Invoice Number: ${data.invoiceNumber}`, {
      x: 50,
      y: yPosition,
      size: fontSize,
    });
    yPosition -= 20;

    page.drawText(`Invoice Date: ${data.invoiceDate.toLocaleDateString()}`, {
      x: 50,
      y: yPosition,
      size: fontSize,
    });
    yPosition -= 20;

    page.drawText(`Due Date: ${data.dueDate.toLocaleDateString()}`, {
      x: 50,
      y: yPosition,
      size: fontSize,
    });
    yPosition -= 40;

    // Bill To section
    page.drawText("BILL TO:", {
      x: 50,
      y: yPosition,
      size: sectionFontSize,
      color: rgb(0, 102, 204),
    });
    yPosition -= 25;

    page.drawText(user.name || "Student", {
      x: 50,
      y: yPosition,
      size: fontSize,
    });
    yPosition -= 20;

    page.drawText(user.email || "", {
      x: 50,
      y: yPosition,
      size: fontSize,
    });
    yPosition -= 40;

    // Items section
    page.drawText("DESCRIPTION", {
      x: 50,
      y: yPosition,
      size: sectionFontSize,
      color: rgb(0, 102, 204),
    });

    page.drawText("AMOUNT", {
      x: width - 150,
      y: yPosition,
      size: sectionFontSize,
      color: rgb(0, 102, 204),
    });
    yPosition -= 25;

    // Draw line
    page.drawLine({
      start: { x: 50, y: yPosition },
      end: { x: width - 50, y: yPosition },
      thickness: 1,
      color: rgb(200, 200, 200),
    });
    yPosition -= 20;

    // Item description
    const itemDescription = course
      ? `${course.yearLevel} - ${data.description} (${enrollment.tier.toUpperCase()})`
      : data.description;

    page.drawText(itemDescription, {
      x: 50,
      y: yPosition,
      size: fontSize,
    });

    const formattedAmount = `$${(data.amount / 100).toFixed(2)}`;
    page.drawText(formattedAmount, {
      x: width - 150,
      y: yPosition,
      size: fontSize,
    });
    yPosition -= 40;

    // Draw line
    page.drawLine({
      start: { x: 50, y: yPosition },
      end: { x: width - 50, y: yPosition },
      thickness: 2,
      color: rgb(0, 102, 204),
    });
    yPosition -= 25;

    // Total
    page.drawText("TOTAL:", {
      x: width - 250,
      y: yPosition,
      size: sectionFontSize,
      color: rgb(0, 0, 0),
    });

    page.drawText(formattedAmount, {
      x: width - 150,
      y: yPosition,
      size: sectionFontSize,
      color: rgb(0, 102, 204),
    });
    yPosition -= 60;

    // Payment information
    page.drawText("PAYMENT INFORMATION", {
      x: 50,
      y: yPosition,
      size: sectionFontSize,
      color: rgb(0, 102, 204),
    });
    yPosition -= 25;

    page.drawText("Payment Method: Credit Card (Stripe)", {
      x: 50,
      y: yPosition,
      size: fontSize,
    });
    yPosition -= 20;

    page.drawText("Status: " + enrollment.paymentStatus.toUpperCase(), {
      x: 50,
      y: yPosition,
      size: fontSize,
      color:
        enrollment.paymentStatus === "paid"
          ? rgb(0, 128, 0)
          : rgb(255, 0, 0),
    });
    yPosition -= 60;

    // Footer
    page.drawText("Thank you for your business!", {
      x: 50,
      y: 50,
      size: fontSize,
      color: rgb(100, 100, 100),
    });

    page.drawText("SCHROOL - Year 5-9 Mathematics Excellence", {
      x: 50,
      y: 30,
      size: 10,
      color: rgb(150, 150, 150),
    });

    // Convert to bytes
    const pdfBytes = await pdfDoc.save();
    return Buffer.from(pdfBytes);
  } catch (error) {
    console.error("[Invoice] PDF generation failed:", error);
    throw error;
  }
}

/**
 * Generate invoice number
 */
export function generateInvoiceNumber(): string {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 10000);
  return `INV-${timestamp}-${random}`;
}

/**
 * Calculate due date (30 days from invoice date)
 */
export function calculateDueDate(invoiceDate: Date = new Date()): Date {
  const dueDate = new Date(invoiceDate);
  dueDate.setDate(dueDate.getDate() + 30);
  return dueDate;
}

/**
 * Format currency
 */
export function formatCurrency(amount: number): string {
  return `$${(amount / 100).toFixed(2)}`;
}

/**
 * Create invoice record in database
 */
export async function createInvoiceRecord(
  enrollmentId: number,
  invoiceNumber: string,
  amount: number,
  pdfUrl: string
): Promise<void> {
  try {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // Update enrollment with invoice information
    await db
      .update(enrollments)
      .set({
        invoiceNumber: invoiceNumber,
        invoiceUrl: pdfUrl,
        invoiceGeneratedAt: new Date(),
      })
      .where(eq(enrollments.id, enrollmentId));

    console.log("[Invoice] Invoice record created:", invoiceNumber);
  } catch (error) {
    console.error("[Invoice] Invoice record creation failed:", error);
    throw error;
  }
}

/**
 * Send invoice email to student
 */
export async function sendInvoiceEmail(
  enrollmentId: number,
  invoiceNumber: string,
  pdfUrl: string
): Promise<void> {
  try {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // Get enrollment and user details
    const enrollment = await db.query.enrollments.findFirst({
      where: eq(enrollments.id, enrollmentId),
    });

    if (!enrollment) {
      throw new Error(`Enrollment not found: ${enrollmentId}`);
    }

    const user = await db.query.users.findFirst({
      where: eq(users.id, enrollment.userId),
    });

    if (!user || !user.email) {
      throw new Error(`User or email not found for enrollment: ${enrollmentId}`);
    }

    // TODO: Integrate with Brevo email service
    console.log("[Invoice] Invoice email would be sent to:", user.email);
    console.log("[Invoice] Invoice URL:", pdfUrl);
  } catch (error) {
    console.error("[Invoice] Invoice email sending failed:", error);
    throw error;
  }
}

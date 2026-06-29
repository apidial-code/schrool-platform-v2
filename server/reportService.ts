import { getDb } from './db';
import { eq, desc } from 'drizzle-orm';
import { enrollments, users } from '../drizzle/schema';
import { generatePaymentReceipt, PaymentReceiptData } from './pdfTemplates/paymentReceipt';
import { generateProgressReport, ProgressReportData, LessonProgress } from './pdfTemplates/progressReport';
import { storagePut } from './storage';

/**
 * Generate payment receipt PDF and store in S3
 * Payment information is stored in the enrollments table
 */
export async function generateAndStorePaymentReceipt(enrollmentId: string): Promise<{ url: string; key: string }> {
  try {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    
    // Query enrollment data (which contains payment info)
    const enrollmentResult = await db.select().from(enrollments).where(eq(enrollments.id, parseInt(enrollmentId))).limit(1);
    const enrollmentData = enrollmentResult[0];

    if (!enrollmentData) {
      throw new Error(`Enrollment not found: ${enrollmentId}`);
    }

    // Get parent/student user info
    const userResult = await db.select().from(users).where(eq(users.id, enrollmentData.userId || 0)).limit(1);
    const userData = userResult[0];

    // Prepare receipt data
    const receiptData: PaymentReceiptData = {
      receiptNumber: `RCP-${enrollmentId.substring(0, 8).toUpperCase()}`,
      receiptDate: new Date(),
      studentName: enrollmentData.studentName,
      parentName: userData?.name || 'Parent/Guardian',
      parentEmail: enrollmentData.parentEmail,
      enrollmentType: (enrollmentData.tier === 'elite' ? 'Elite' : 'Standard') as 'Standard' | 'Elite',
      courseLevel: 'Year Level',
      paymentAmount: Number(enrollmentData.paymentAmount),
      currency: 'AUD',
      paymentMethod: enrollmentData.paymentType === 'upfront' ? 'Upfront Payment' : 'Payment Plan',
      paymentStatus: 'completed' as const,
      transactionId: enrollmentId.substring(0, 12).toUpperCase(),
      enrollmentStartDate: enrollmentData.startDate || new Date(),
      enrollmentEndDate: enrollmentData.endDate || new Date(),
      sessionCount: 0,
      sessionDuration: 60,
      teacherName: 'TBD',
    };

    // Generate PDF
    const pdfBuffer = await generatePaymentReceipt(receiptData);

    // Store in S3
    const fileKey = `receipts/${enrollmentData.userId}/${enrollmentId}-${Date.now()}.pdf`;
    const { url } = await storagePut(fileKey, pdfBuffer, 'application/pdf');

    return { url, key: fileKey };
  } catch (error) {
    console.error('Error generating payment receipt:', error);
    throw error;
  }
}

/**
 * Generate progress report PDF and store in S3
 */
export async function generateAndStoreProgressReport(enrollmentId: string): Promise<{ url: string; key: string }> {
  try {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    
    // Query enrollment data
    const enrollmentResult = await db.select().from(enrollments).where(eq(enrollments.id, parseInt(enrollmentId))).limit(1);
    const enrollmentData = enrollmentResult[0];

    if (!enrollmentData) {
      throw new Error(`Enrollment not found: ${enrollmentId}`);
    }

    // Get parent/student user info
    const userResult = await db.select().from(users).where(eq(users.id, enrollmentData.userId || 0)).limit(1);
    const userData = userResult[0];

    // Calculate lesson progress (mock data for now)
    const lessonProgress: LessonProgress[] = [
      {
        lessonNumber: 1,
        lessonTitle: 'Introduction to Mathematics',
        completionPercentage: 100,
        averageScore: 85,
        questionsAttempted: 10,
        questionsCorrect: 8,
        lastAttemptDate: new Date(),
      },
    ];

    // Calculate overall stats
    const totalLessonsCompleted = lessonProgress.filter(l => l.completionPercentage >= 100).length;
    const totalLessonsAssigned = lessonProgress.length;
    const overallCompletionPercentage = totalLessonsAssigned > 0 
      ? Math.round((totalLessonsCompleted / totalLessonsAssigned) * 100)
      : 0;
    const overallAverageScore = lessonProgress.length > 0
      ? lessonProgress.reduce((sum: number, l: LessonProgress) => sum + l.averageScore, 0) / lessonProgress.length
      : 0;

    // Prepare report data
    const reportData: ProgressReportData = {
      reportNumber: `PRG-${enrollmentId.substring(0, 8).toUpperCase()}`,
      reportDate: new Date(),
      studentName: enrollmentData.studentName,
      parentName: userData?.name || 'Parent/Guardian',
      enrollmentType: (enrollmentData.tier === 'elite' ? 'Elite' : 'Standard') as 'Standard' | 'Elite',
      courseLevel: 'Year Level',
      enrollmentStartDate: enrollmentData.startDate || new Date(),
      reportPeriodStart: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      reportPeriodEnd: new Date(),
      totalLessonsCompleted,
      totalLessonsAssigned,
      overallCompletionPercentage,
      overallAverageScore,
      lessonProgress,
      strengths: [
        'Consistent participation in lessons',
        'Good understanding of core concepts',
        'Improving problem-solving skills',
      ],
      areasForImprovement: [
        'Time management during assessments',
        'Attention to detail in calculations',
        'Reviewing previous lesson materials',
      ],
      nextSteps: [
        'Continue practicing challenging topics',
        'Review previous lesson materials',
        'Attempt practice questions before assessments',
      ],
      teacherName: 'TBD',
      teacherComments: 'Great progress this month! Keep up the good work.',
    };

    // Generate PDF
    const pdfBuffer = await generateProgressReport(reportData);

    // Store in S3
    const fileKey = `progress-reports/${enrollmentData.userId}/${enrollmentId}-${Date.now()}.pdf`;
    const { url } = await storagePut(fileKey, pdfBuffer, 'application/pdf');

    return { url, key: fileKey };
  } catch (error) {
    console.error('Error generating progress report:', error);
    throw error;
  }
}

/**
 * Generate parent summary report (combines all their children's progress)
 */
export async function generateAndStoreParentReport(userId: string): Promise<{ url: string; key: string }> {
  try {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    
    // Query all enrollments for this user
    const userEnrollmentsResult = await db.select().from(enrollments).where(eq(enrollments.userId, parseInt(userId)));

    if (userEnrollmentsResult.length === 0) {
      throw new Error(`No enrollments found for user: ${userId}`);
    }

    // Generate individual progress reports for each enrollment
    const childReports = await Promise.all(
      userEnrollmentsResult.map(({ id }) =>
        generateAndStoreProgressReport(id.toString())
      )
    );

    // For now, return the first child's report
    // In future, can create a combined parent dashboard PDF
    return childReports[0];
  } catch (error) {
    console.error('Error generating parent report:', error);
    throw error;
  }
}

/**
 * Get list of available reports for a user
 */
export async function getAvailableReports(userId: string): Promise<Array<{
  id: string;
  type: 'payment' | 'progress';
  title: string;
  generatedDate: Date;
}>> {
  try {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    
    // Query enrollments for this user
    const userEnrollmentsResult = await db.select().from(enrollments)
      .where(eq(enrollments.userId, parseInt(userId)))
      .orderBy(desc(enrollments.createdAt));

    const reports: Array<{
      id: string;
      type: 'payment' | 'progress';
      title: string;
      generatedDate: Date;
    }> = [];

    // Add payment and progress reports for each enrollment
    userEnrollmentsResult.forEach(({ id, studentName, createdAt }) => {
      // Payment receipt
      reports.push({
        id: id.toString(),
        type: 'payment',
        title: `Payment Receipt - ${studentName}`,
        generatedDate: createdAt,
      });

      // Progress report
      reports.push({
        id: id.toString(),
        type: 'progress',
        title: `Progress Report - ${studentName}`,
        generatedDate: createdAt,
      });
    });

    return reports.sort((a, b) => b.generatedDate.getTime() - a.generatedDate.getTime());
  } catch (error) {
    console.error('Error getting available reports:', error);
    throw error;
  }
}

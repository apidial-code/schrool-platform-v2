import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

interface PaymentData {
  id: number;
  teacherId: number;
  teacherName: string;
  teacherEmail: string;
  periodStart: string;
  periodEnd: string;
  totalSessions: number;
  ratePerSession: string;
  totalAmount: string;
  status: string;
  paymentMethod: string | null;
  paymentReference: string | null;
  bankName: string | null;
  bsb: string | null;
  accountNumber: string | null;
  approvedAt: string | null;
  paidAt: string | null;
  createdAt: string;
}

interface PDFReportOptions {
  payments: PaymentData[];
  filters?: {
    teacherId?: number;
    startDate?: string;
    endDate?: string;
    status?: string;
  };
  totalPayments: number;
  totalAmount: number;
}

export function generatePaymentReportPDF(options: PDFReportOptions): Buffer {
  const { payments, filters, totalPayments, totalAmount } = options;

  // Create new PDF document
  const doc = new jsPDF();

  // SCHROOL branding colors
  const primaryBlue: [number, number, number] = [37, 99, 235]; // #2563eb
  const lightGray: [number, number, number] = [243, 244, 246]; // #f3f4f6
  const darkGray: [number, number, number] = [75, 85, 99]; // #4b5563

  // Add header with SCHROOL branding
  doc.setFillColor(...primaryBlue);
  doc.rect(0, 0, 210, 40, "F");

  // Add SCHROOL logo text (white)
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont("helvetica", "bold");
  doc.text("SCHROOL", 15, 20);

  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text("Learning Platform", 15, 28);

  // Add report title
  doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text("Teacher Payment Report", 15, 55);

  // Add report metadata
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(`Generated: ${new Date().toLocaleString()}`, 15, 65);

  // Add filters if present
  let yPosition = 75;
  if (filters) {
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("Filters Applied:", 15, yPosition);
    doc.setFont("helvetica", "normal");
    yPosition += 6;

    if (filters.teacherId) {
      doc.text(`Teacher ID: ${filters.teacherId}`, 20, yPosition);
      yPosition += 5;
    }
    if (filters.startDate) {
      doc.text(`Start Date: ${filters.startDate}`, 20, yPosition);
      yPosition += 5;
    }
    if (filters.endDate) {
      doc.text(`End Date: ${filters.endDate}`, 20, yPosition);
      yPosition += 5;
    }
    if (filters.status) {
      doc.text(`Status: ${filters.status.toUpperCase()}`, 20, yPosition);
      yPosition += 5;
    }
    yPosition += 5;
  }

  // Add summary section
  doc.setFillColor(...lightGray);
  doc.rect(15, yPosition, 180, 25, "F");

  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
  doc.text("Summary", 20, yPosition + 8);

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(`Total Payments: ${totalPayments}`, 20, yPosition + 15);
  doc.text(`Total Amount: $${totalAmount.toFixed(2)}`, 20, yPosition + 21);

  yPosition += 35;

  // Prepare table data
  const tableData = payments.map((payment) => [
    payment.id.toString(),
    payment.teacherName,
    payment.teacherEmail,
    `${payment.periodStart} to ${payment.periodEnd}`,
    payment.totalSessions.toString(),
    `$${payment.ratePerSession}`,
    `$${payment.totalAmount}`,
    payment.status.toUpperCase(),
    payment.paymentMethod || "N/A",
    payment.paymentReference || "N/A",
    payment.bankName || "N/A",
    payment.bsb || "N/A",
    payment.accountNumber ? `****${payment.accountNumber.slice(-4)}` : "N/A",
    payment.approvedAt ? new Date(payment.approvedAt).toLocaleDateString() : "N/A",
    payment.paidAt ? new Date(payment.paidAt).toLocaleDateString() : "N/A",
  ]);

  // Add payments table
  autoTable(doc, {
    startY: yPosition,
    head: [
      [
        "ID",
        "Teacher Name",
        "Email",
        "Period",
        "Sessions",
        "Rate",
        "Amount",
        "Status",
        "Method",
        "Reference",
        "Bank",
        "BSB",
        "Account",
        "Approved",
        "Paid",
      ],
    ],
    body: tableData,
    theme: "striped",
    headStyles: {
      fillColor: [primaryBlue[0], primaryBlue[1], primaryBlue[2]],
      textColor: [255, 255, 255],
      fontStyle: "bold",
      fontSize: 8,
    },
    bodyStyles: {
      fontSize: 7,
      textColor: darkGray,
    },
    alternateRowStyles: {
      fillColor: lightGray,
    },
    columnStyles: {
      0: { cellWidth: 10 }, // ID
      1: { cellWidth: 25 }, // Name
      2: { cellWidth: 30 }, // Email
      3: { cellWidth: 30 }, // Period
      4: { cellWidth: 12 }, // Sessions
      5: { cellWidth: 12 }, // Rate
      6: { cellWidth: 15 }, // Amount
      7: { cellWidth: 15 }, // Status
      8: { cellWidth: 15 }, // Method
      9: { cellWidth: 20 }, // Reference
      10: { cellWidth: 20 }, // Bank
      11: { cellWidth: 15 }, // BSB
      12: { cellWidth: 15 }, // Account
      13: { cellWidth: 15 }, // Approved
      14: { cellWidth: 15 }, // Paid
    },
    margin: { left: 15, right: 15 },
  });

  // Add footer
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
    doc.text(
      `SCHROOL Learning Platform - Confidential`,
      15,
      doc.internal.pageSize.height - 10
    );
    doc.text(
      `Page ${i} of ${pageCount}`,
      doc.internal.pageSize.width - 30,
      doc.internal.pageSize.height - 10
    );
  }

  // Return PDF as buffer
  return Buffer.from(doc.output("arraybuffer"));
}

import { generatePDF } from '../_core/pdfGenerator';

export interface PaymentReceiptData {
  receiptNumber: string;
  receiptDate: Date;
  studentName: string;
  parentName: string;
  parentEmail: string;
  enrollmentType: 'Standard' | 'Elite';
  courseLevel: string;
  paymentAmount: number;
  currency: string;
  paymentMethod: string;
  paymentStatus: 'completed' | 'pending' | 'failed';
  transactionId: string;
  enrollmentStartDate: Date;
  enrollmentEndDate: Date;
  sessionCount: number;
  sessionDuration: number; // in minutes
  teacherName?: string;
  notes?: string;
}

function formatCurrency(amount: number, currency: string): string {
  return `${currency} ${amount.toFixed(2)}`;
}

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export async function generatePaymentReceipt(data: PaymentReceiptData): Promise<Buffer> {
  const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Payment Receipt</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: #f5f7fa;
          padding: 20px;
          color: #2d3748;
        }
        
        .container {
          max-width: 800px;
          margin: 0 auto;
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }
        
        .header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 40px;
          text-align: center;
        }
        
        .header h1 {
          font-size: 32px;
          margin-bottom: 5px;
          font-weight: 700;
        }
        
        .header p {
          font-size: 14px;
          opacity: 0.9;
        }
        
        .content {
          padding: 40px;
        }
        
        .receipt-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 30px;
          border-bottom: 2px solid #e2e8f0;
          padding-bottom: 20px;
        }
        
        .receipt-title {
          font-size: 20px;
          font-weight: 700;
          color: #2d3748;
        }
        
        .receipt-meta {
          text-align: right;
          font-size: 12px;
          color: #718096;
        }
        
        .receipt-meta div {
          margin-bottom: 5px;
        }
        
        .section {
          margin-bottom: 30px;
        }
        
        .section-title {
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          color: #667eea;
          letter-spacing: 1px;
          margin-bottom: 15px;
          border-bottom: 1px solid #e2e8f0;
          padding-bottom: 10px;
        }
        
        .section-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        
        .field {
          display: flex;
          flex-direction: column;
        }
        
        .field-label {
          font-size: 11px;
          font-weight: 600;
          color: #718096;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 5px;
        }
        
        .field-value {
          font-size: 14px;
          color: #2d3748;
          font-weight: 500;
        }
        
        .full-width {
          grid-column: 1 / -1;
        }
        
        .amount-box {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 30px;
          border-radius: 8px;
          text-align: center;
          margin: 30px 0;
        }
        
        .amount-label {
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          opacity: 0.9;
          letter-spacing: 1px;
          margin-bottom: 10px;
        }
        
        .amount-value {
          font-size: 36px;
          font-weight: 700;
          margin-bottom: 5px;
        }
        
        .amount-status {
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          opacity: 0.9;
          letter-spacing: 0.5px;
        }
        
        .status-completed {
          color: #48bb78;
        }
        
        .status-pending {
          color: #f6ad55;
        }
        
        .status-failed {
          color: #f56565;
        }
        
        .footer {
          background: #f5f7fa;
          padding: 30px 40px;
          text-align: center;
          border-top: 1px solid #e2e8f0;
        }
        
        .footer-text {
          font-size: 12px;
          color: #718096;
          margin-bottom: 10px;
        }
        
        .footer-contact {
          font-size: 11px;
          color: #a0aec0;
        }
        
        .footer-contact a {
          color: #667eea;
          text-decoration: none;
        }
        
        .status-badge {
          display: inline-block;
          padding: 4px 12px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .status-completed-badge {
          background: #c6f6d5;
          color: #22543d;
        }
        
        .status-pending-badge {
          background: #feebc8;
          color: #7c2d12;
        }
        
        .status-failed-badge {
          background: #fed7d7;
          color: #742a2a;
        }
        
        @media print {
          body {
            background: white;
            padding: 0;
          }
          .container {
            box-shadow: none;
            border-radius: 0;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>SCHROOL</h1>
          <p>Learning Platform</p>
        </div>
        
        <div class="content">
          <div class="receipt-header">
            <div class="receipt-title">PAYMENT RECEIPT</div>
            <div class="receipt-meta">
              <div><strong>Receipt #:</strong> ${data.receiptNumber}</div>
              <div><strong>Date:</strong> ${formatDate(data.receiptDate)}</div>
            </div>
          </div>
          
          <!-- Student Information -->
          <div class="section">
            <div class="section-title">Student Information</div>
            <div class="section-content">
              <div class="field">
                <div class="field-label">Student Name</div>
                <div class="field-value">${data.studentName}</div>
              </div>
              <div class="field">
                <div class="field-label">Parent/Guardian</div>
                <div class="field-value">${data.parentName}</div>
              </div>
              <div class="field full-width">
                <div class="field-label">Email</div>
                <div class="field-value">${data.parentEmail}</div>
              </div>
            </div>
          </div>
          
          <!-- Enrollment Details -->
          <div class="section">
            <div class="section-title">Enrollment Details</div>
            <div class="section-content">
              <div class="field">
                <div class="field-label">Program</div>
                <div class="field-value">${data.enrollmentType} - ${data.courseLevel}</div>
              </div>
              <div class="field">
                <div class="field-label">Sessions</div>
                <div class="field-value">${data.sessionCount} × ${data.sessionDuration} minutes</div>
              </div>
              <div class="field">
                <div class="field-label">Start Date</div>
                <div class="field-value">${formatDate(data.enrollmentStartDate)}</div>
              </div>
              <div class="field">
                <div class="field-label">End Date</div>
                <div class="field-value">${formatDate(data.enrollmentEndDate)}</div>
              </div>
              ${data.teacherName ? `
              <div class="field full-width">
                <div class="field-label">Teacher</div>
                <div class="field-value">${data.teacherName}</div>
              </div>
              ` : ''}
            </div>
          </div>
          
          <!-- Amount Box -->
          <div class="amount-box">
            <div class="amount-label">Amount Paid</div>
            <div class="amount-value">${formatCurrency(data.paymentAmount, data.currency)}</div>
            <div class="amount-status status-${data.paymentStatus}">
              ${data.paymentStatus.toUpperCase()}
            </div>
          </div>
          
          <!-- Payment Details -->
          <div class="section">
            <div class="section-title">Payment Details</div>
            <div class="section-content">
              <div class="field">
                <div class="field-label">Payment Method</div>
                <div class="field-value">${data.paymentMethod}</div>
              </div>
              <div class="field">
                <div class="field-label">Status</div>
                <div class="field-value">
                  <span class="status-badge status-${data.paymentStatus}-badge">
                    ${data.paymentStatus}
                  </span>
                </div>
              </div>
              <div class="field full-width">
                <div class="field-label">Transaction ID</div>
                <div class="field-value">${data.transactionId}</div>
              </div>
            </div>
          </div>
          
          ${data.notes ? `
          <div class="section">
            <div class="section-title">Notes</div>
            <div class="field-value">${data.notes}</div>
          </div>
          ` : ''}
        </div>
        
        <div class="footer">
          <div class="footer-text">Thank you for enrolling with SCHROOL!</div>
          <div class="footer-contact">
            For support, visit <a href="https://www.schrool.com">www.schrool.com</a> 
            or email <a href="mailto:support@schrool.com">support@schrool.com</a>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;

  return await generatePDF(html);
}

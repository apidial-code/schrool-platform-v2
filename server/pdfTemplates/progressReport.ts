import { generatePDF } from '../_core/pdfGenerator';

export interface LessonProgress {
  lessonNumber: number;
  lessonTitle: string;
  completionPercentage: number;
  averageScore: number;
  questionsAttempted: number;
  questionsCorrect: number;
  lastAttemptDate: Date;
}

export interface ProgressReportData {
  reportNumber: string;
  reportDate: Date;
  studentName: string;
  parentName: string;
  enrollmentType: 'Standard' | 'Elite';
  courseLevel: string;
  enrollmentStartDate: Date;
  reportPeriodStart: Date;
  reportPeriodEnd: Date;
  totalLessonsCompleted: number;
  totalLessonsAssigned: number;
  overallCompletionPercentage: number;
  overallAverageScore: number;
  lessonProgress: LessonProgress[];
  strengths: string[];
  areasForImprovement: string[];
  nextSteps: string[];
  teacherName?: string;
  teacherComments?: string;
}

function getScoreGrade(score: number): string {
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  if (score >= 60) return 'D';
  return 'F';
}

function getScoreColor(score: number): string {
  if (score >= 90) return '#48bb78'; // Green
  if (score >= 80) return '#38a169'; // Dark Green
  if (score >= 70) return '#f6ad55'; // Orange
  if (score >= 60) return '#f56565'; // Red
  return '#c53030'; // Dark Red
}

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export async function generateProgressReport(data: ProgressReportData): Promise<Buffer> {
  const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Progress Report</title>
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
          max-width: 900px;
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
        
        .report-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 30px;
          border-bottom: 2px solid #e2e8f0;
          padding-bottom: 20px;
        }
        
        .report-title {
          font-size: 20px;
          font-weight: 700;
          color: #2d3748;
        }
        
        .report-meta {
          text-align: right;
          font-size: 12px;
          color: #718096;
        }
        
        .report-meta div {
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
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 15px;
          margin-bottom: 30px;
        }
        
        .stat-card {
          background: #f5f7fa;
          padding: 20px;
          border-radius: 8px;
          text-align: center;
          border-left: 4px solid #667eea;
        }
        
        .stat-label {
          font-size: 11px;
          font-weight: 600;
          color: #718096;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 8px;
        }
        
        .stat-value {
          font-size: 28px;
          font-weight: 700;
          color: #667eea;
        }
        
        .stat-unit {
          font-size: 12px;
          color: #718096;
          margin-top: 5px;
        }
        
        .progress-bar {
          width: 100%;
          height: 8px;
          background: #e2e8f0;
          border-radius: 4px;
          overflow: hidden;
          margin-top: 8px;
        }
        
        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
          border-radius: 4px;
        }
        
        .lesson-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 15px;
        }
        
        .lesson-table th {
          background: #f5f7fa;
          padding: 12px;
          text-align: left;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: #718096;
          border-bottom: 2px solid #e2e8f0;
        }
        
        .lesson-table td {
          padding: 12px;
          border-bottom: 1px solid #e2e8f0;
          font-size: 13px;
        }
        
        .lesson-table tr:hover {
          background: #f5f7fa;
        }
        
        .lesson-name {
          font-weight: 600;
          color: #2d3748;
        }
        
        .score-badge {
          display: inline-block;
          padding: 4px 8px;
          border-radius: 4px;
          font-weight: 600;
          font-size: 12px;
          color: white;
        }
        
        .list-section {
          background: #f5f7fa;
          padding: 15px;
          border-radius: 8px;
          margin-top: 15px;
        }
        
        .list-section ul {
          list-style: none;
          padding-left: 0;
        }
        
        .list-section li {
          padding: 8px 0;
          padding-left: 20px;
          position: relative;
          font-size: 13px;
          color: #2d3748;
          line-height: 1.5;
        }
        
        .list-section li:before {
          content: "✓";
          position: absolute;
          left: 0;
          color: #48bb78;
          font-weight: bold;
        }
        
        .teacher-comment {
          background: #edf2f7;
          border-left: 4px solid #667eea;
          padding: 15px;
          border-radius: 4px;
          margin-top: 15px;
          font-size: 13px;
          color: #2d3748;
          line-height: 1.6;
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
          <p>Learning Platform - Progress Report</p>
        </div>
        
        <div class="content">
          <div class="report-header">
            <div class="report-title">PROGRESS REPORT</div>
            <div class="report-meta">
              <div><strong>Report #:</strong> ${data.reportNumber}</div>
              <div><strong>Generated:</strong> ${formatDate(data.reportDate)}</div>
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
              <div class="field">
                <div class="field-label">Program</div>
                <div class="field-value">${data.enrollmentType} - ${data.courseLevel}</div>
              </div>
              <div class="field">
                <div class="field-label">Enrollment Date</div>
                <div class="field-value">${formatDate(data.enrollmentStartDate)}</div>
              </div>
            </div>
          </div>
          
          <!-- Report Period -->
          <div class="section">
            <div class="section-title">Report Period</div>
            <div class="section-content">
              <div class="field">
                <div class="field-label">Period Start</div>
                <div class="field-value">${formatDate(data.reportPeriodStart)}</div>
              </div>
              <div class="field">
                <div class="field-label">Period End</div>
                <div class="field-value">${formatDate(data.reportPeriodEnd)}</div>
              </div>
            </div>
          </div>
          
          <!-- Performance Summary -->
          <div class="section">
            <div class="section-title">Performance Summary</div>
            <div class="stats-grid">
              <div class="stat-card">
                <div class="stat-label">Lessons Completed</div>
                <div class="stat-value">${data.totalLessonsCompleted}</div>
                <div class="stat-unit">of ${data.totalLessonsAssigned}</div>
              </div>
              <div class="stat-card">
                <div class="stat-label">Completion Rate</div>
                <div class="stat-value">${data.overallCompletionPercentage}%</div>
                <div class="progress-bar">
                  <div class="progress-fill" style="width: ${data.overallCompletionPercentage}%;"></div>
                </div>
              </div>
              <div class="stat-card">
                <div class="stat-label">Average Score</div>
                <div class="stat-value">${data.overallAverageScore.toFixed(1)}</div>
                <div class="stat-unit">Grade: ${getScoreGrade(data.overallAverageScore)}</div>
              </div>
              <div class="stat-card">
                <div class="stat-label">Overall Performance</div>
                <div class="stat-value" style="color: ${getScoreColor(data.overallAverageScore)};">
                  ${data.overallAverageScore >= 80 ? 'Excellent' : data.overallAverageScore >= 70 ? 'Good' : 'Needs Improvement'}
                </div>
              </div>
            </div>
          </div>
          
          <!-- Lesson Progress -->
          <div class="section">
            <div class="section-title">Lesson-by-Lesson Progress</div>
            <table class="lesson-table">
              <thead>
                <tr>
                  <th>Lesson</th>
                  <th>Completion</th>
                  <th>Score</th>
                  <th>Questions</th>
                  <th>Last Attempt</th>
                </tr>
              </thead>
              <tbody>
                ${data.lessonProgress.map(lesson => `
                <tr>
                  <td class="lesson-name">Lesson ${lesson.lessonNumber}: ${lesson.lessonTitle}</td>
                  <td>
                    <div class="progress-bar">
                      <div class="progress-fill" style="width: ${lesson.completionPercentage}%;"></div>
                    </div>
                    ${lesson.completionPercentage}%
                  </td>
                  <td>
                    <span class="score-badge" style="background-color: ${getScoreColor(lesson.averageScore)};">
                      ${lesson.averageScore.toFixed(1)}% - ${getScoreGrade(lesson.averageScore)}
                    </span>
                  </td>
                  <td>${lesson.questionsCorrect}/${lesson.questionsAttempted}</td>
                  <td>${formatDate(lesson.lastAttemptDate)}</td>
                </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          
          <!-- Strengths -->
          <div class="section">
            <div class="section-title">Strengths</div>
            <div class="list-section">
              <ul>
                ${data.strengths.map(strength => `<li>${strength}</li>`).join('')}
              </ul>
            </div>
          </div>
          
          <!-- Areas for Improvement -->
          <div class="section">
            <div class="section-title">Areas for Improvement</div>
            <div class="list-section">
              <ul>
                ${data.areasForImprovement.map(area => `<li>${area}</li>`).join('')}
              </ul>
            </div>
          </div>
          
          <!-- Next Steps -->
          <div class="section">
            <div class="section-title">Next Steps</div>
            <div class="list-section">
              <ul>
                ${data.nextSteps.map(step => `<li>${step}</li>`).join('')}
              </ul>
            </div>
          </div>
          
          ${data.teacherComments ? `
          <div class="section">
            <div class="section-title">Teacher Comments</div>
            ${data.teacherName ? `<div style="font-size: 12px; color: #718096; margin-bottom: 10px;">From: ${data.teacherName}</div>` : ''}
            <div class="teacher-comment">
              ${data.teacherComments}
            </div>
          </div>
          ` : ''}
        </div>
        
        <div class="footer">
          <div class="footer-text">This report is confidential and intended for the student and parent/guardian only.</div>
          <div class="footer-contact">
            For questions, contact <a href="mailto:support@schrool.com">support@schrool.com</a>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;

  return await generatePDF(html);
}

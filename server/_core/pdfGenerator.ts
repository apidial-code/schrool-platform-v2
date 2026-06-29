import { execSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

/**
 * Generate PDF from HTML using weasyprint
 * Weasyprint is a Python library that converts HTML/CSS to PDF
 * It's already installed in the sandbox environment
 */
export async function generatePDF(html: string): Promise<Buffer> {
  const tempDir = os.tmpdir();
  const inputFile = path.join(tempDir, `input-${Date.now()}.html`);
  const outputFile = path.join(tempDir, `output-${Date.now()}.pdf`);

  try {
    // Write HTML to temporary file
    fs.writeFileSync(inputFile, html, 'utf-8');

    // Use weasyprint to convert HTML to PDF
    // weasyprint is installed in the sandbox
    execSync(`weasyprint "${inputFile}" "${outputFile}"`, {
      stdio: 'pipe',
      timeout: 30000, // 30 second timeout
    });

    // Read the generated PDF
    const pdfBuffer = fs.readFileSync(outputFile);

    return pdfBuffer;
  } catch (error) {
    console.error('PDF generation error:', error);
    throw new Error(`Failed to generate PDF: ${error instanceof Error ? error.message : String(error)}`);
  } finally {
    // Clean up temporary files
    try {
      if (fs.existsSync(inputFile)) {
        fs.unlinkSync(inputFile);
      }
      if (fs.existsSync(outputFile)) {
        fs.unlinkSync(outputFile);
      }
    } catch (cleanupError) {
      console.warn('Failed to clean up temporary files:', cleanupError);
    }
  }
}

/**
 * Generate PDF from HTML with custom options
 */
export async function generatePDFWithOptions(
  html: string,
  options?: {
    pageSize?: 'A4' | 'Letter';
    orientation?: 'portrait' | 'landscape';
    margins?: { top: number; right: number; bottom: number; left: number };
  }
): Promise<Buffer> {
  // For now, use the basic generatePDF
  // In the future, can extend with more options
  return generatePDF(html);
}

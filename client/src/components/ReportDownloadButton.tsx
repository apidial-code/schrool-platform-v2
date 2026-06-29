import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Download, Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import { trpc } from '@/lib/trpc';
// Toast notifications removed - using console logging

interface ReportDownloadButtonProps {
  reportId: string;
  reportType: 'payment' | 'progress' | 'parent';
  label?: string;
  className?: string;
  onSuccess?: (url: string) => void;
}

export function ReportDownloadButton({
  reportId,
  reportType,
  label,
  className,
  onSuccess,
}: ReportDownloadButtonProps) {
  // Simple notification handler
  const notify = (message: string) => console.log(message);
  const [isLoading, setIsLoading] = useState(false);

  // Select the appropriate mutation based on report type
  const downloadPaymentReceipt = trpc.reports.downloadPaymentReceipt.useMutation();
  const downloadProgressReport = trpc.reports.downloadProgressReport.useMutation();
  const downloadParentReport = trpc.reports.downloadParentReport.useMutation();

  const handleDownload = async () => {
    setIsLoading(true);
    try {
      let result;

      if (reportType === 'payment') {
        result = await downloadPaymentReceipt.mutateAsync({ paymentId: reportId });
      } else if (reportType === 'progress') {
        result = await downloadProgressReport.mutateAsync({ enrollmentId: reportId });
      } else {
        result = await downloadParentReport.mutateAsync({ parentId: reportId });
      }

      if (result.success && result.url) {
        // Open the PDF in a new tab
        window.open(result.url, '_blank');

        notify('Report downloaded successfully');

        onSuccess?.(result.url);
      }
    } catch (error) {
      console.error('Error downloading report:', error);
      notify('Error: Failed to download report. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const displayLabel = label || `Download ${reportType.charAt(0).toUpperCase() + reportType.slice(1)} Report`;

  return (
    <Button
      onClick={handleDownload}
      disabled={isLoading}
      variant="outline"
      size="sm"
      className={className}
    >
      {isLoading ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Download className="mr-2 h-4 w-4" />
          {displayLabel}
        </>
      )}
    </Button>
  );
}

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { FileText, Download, Calendar, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { ReportDownloadButton } from '@/components/ReportDownloadButton';
// Toast notifications removed - using console logging instead

interface Report {
  id: string;
  type: 'payment' | 'progress';
  title: string;
  generatedDate: Date;
}

export function StudentReports() {
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  // Query available reports
  const { data: reportsData, isLoading, error, refetch } = trpc.reports.listReports.useQuery();

  const reports = reportsData?.reports || [];
  const paymentReports = reports.filter(r => r.type === 'payment');
  const progressReports = reports.filter(r => r.type === 'progress');

  const formatDate = (date: Date | string) => {
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getReportIcon = (type: 'payment' | 'progress') => {
    return type === 'payment' ? '💳' : '📊';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="h-8 w-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-900">My Reports</h1>
          </div>
          <p className="text-gray-600">
            Download your payment receipts and progress reports
          </p>
        </div>

        {/* Error State */}
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Failed to load reports. Please try again later.
            </AlertDescription>
          </Alert>
        )}

        {/* Loading State */}
        {isLoading ? (
          <div className="grid gap-6 md:grid-cols-2">
            {[1, 2, 3, 4].map(i => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-10 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : reports.length === 0 ? (
          /* Empty State */
          <Card className="border-2 border-dashed">
            <CardContent className="pt-12 pb-12 text-center">
              <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No reports yet
              </h3>
              <p className="text-gray-600 mb-4">
                Your payment receipts and progress reports will appear here
              </p>
              <Button variant="outline" onClick={() => refetch()}>
                Refresh
              </Button>
            </CardContent>
          </Card>
        ) : (
          /* Reports Tabs */
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="all">
                All Reports ({reports.length})
              </TabsTrigger>
              <TabsTrigger value="payment">
                Payment Receipts ({paymentReports.length})
              </TabsTrigger>
              <TabsTrigger value="progress">
                Progress Reports ({progressReports.length})
              </TabsTrigger>
            </TabsList>

            {/* All Reports Tab */}
            <TabsContent value="all" className="space-y-4">
              {reports.length === 0 ? (
                <Card>
                  <CardContent className="pt-8 pb-8 text-center text-gray-500">
                    No reports available
                  </CardContent>
                </Card>
              ) : (
                reports.map(report => (
                  <ReportCard
                    key={`${report.type}-${report.id}`}
                    report={report}
                    onSelect={setSelectedReport}
                  />
                ))
              )}
            </TabsContent>

            {/* Payment Receipts Tab */}
            <TabsContent value="payment" className="space-y-4">
              {paymentReports.length === 0 ? (
                <Card>
                  <CardContent className="pt-8 pb-8 text-center text-gray-500">
                    No payment receipts available
                  </CardContent>
                </Card>
              ) : (
                paymentReports.map(report => (
                  <ReportCard
                    key={`${report.type}-${report.id}`}
                    report={report}
                    onSelect={setSelectedReport}
                  />
                ))
              )}
            </TabsContent>

            {/* Progress Reports Tab */}
            <TabsContent value="progress" className="space-y-4">
              {progressReports.length === 0 ? (
                <Card>
                  <CardContent className="pt-8 pb-8 text-center text-gray-500">
                    No progress reports available
                  </CardContent>
                </Card>
              ) : (
                progressReports.map(report => (
                  <ReportCard
                    key={`${report.type}-${report.id}`}
                    report={report}
                    onSelect={setSelectedReport}
                  />
                ))
              )}
            </TabsContent>
          </Tabs>
        )}

        {/* Info Card */}
        <Card className="mt-8 bg-indigo-50 border-indigo-200">
          <CardHeader>
            <CardTitle className="text-lg">About Your Reports</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-gray-700">
            <div className="flex gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong>Payment Receipts:</strong> Official invoices for your enrollment payments
              </div>
            </div>
            <div className="flex gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong>Progress Reports:</strong> Detailed summaries of your learning journey, including scores and achievements
              </div>
            </div>
            <div className="flex gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong>Automatic Generation:</strong> Reports are automatically generated and available for download
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

/**
 * Individual Report Card Component
 */
interface ReportCardProps {
  report: Report;
  onSelect: (report: Report) => void;
}

function ReportCard({ report, onSelect }: ReportCardProps) {
  const formatDate = (date: Date | string) => {
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getReportDetails = (type: 'payment' | 'progress') => {
    if (type === 'payment') {
      return {
        icon: '💳',
        color: 'bg-blue-50 border-blue-200',
        badge: 'Payment',
        badgeColor: 'bg-blue-100 text-blue-800',
      };
    }
    return {
      icon: '📊',
      color: 'bg-green-50 border-green-200',
      badge: 'Progress',
      badgeColor: 'bg-green-100 text-green-800',
    };
  };

  const details = getReportDetails(report.type);

  return (
    <Card className={`${details.color} border-2 hover:shadow-md transition-shadow`}>
      <CardContent className="pt-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">{details.icon}</span>
              <div>
                <h3 className="font-semibold text-gray-900">{report.title}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-600">
                    {formatDate(report.generatedDate)}
                  </span>
                </div>
              </div>
            </div>
            <Badge className={details.badgeColor} variant="secondary">
              {details.badge}
            </Badge>
          </div>

          <div className="flex-shrink-0">
            <ReportDownloadButton
              reportId={report.id}
              reportType={report.type}
              label="Download"
              className="whitespace-nowrap"
              onSuccess={() => {
                // Optional: Show success message
              }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

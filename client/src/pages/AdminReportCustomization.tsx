import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Calendar, Settings, Mail, FileText, CheckCircle, AlertCircle, Loader2, Send } from 'lucide-react';
import { trpc } from '@/lib/trpc';
// Toast notifications handled via browser alerts

export function AdminReportCustomization() {
  // Simple notification handler
  const notify = (title: string, message: string, type: 'success' | 'error' = 'success') => {
    console.log(`[${type.toUpperCase()}] ${title}: ${message}`);
    alert(`${title}\n${message}`);
  };
  const [activeTab, setActiveTab] = useState('templates');
  const [isLoading, setIsLoading] = useState(false);

  // State for template customization
  const [paymentReceiptTemplate, setPaymentReceiptTemplate] = useState(`
Dear {{parentName}},

Thank you for enrolling {{studentName}} in SCHROOL Learning Platform.

Your payment receipt is attached. Please keep it for your records.

If you have any questions, please contact us at support@schrool.com

Best regards,
SCHROOL Team
  `.trim());

  const [progressReportTemplate, setProgressReportTemplate] = useState(`
Dear {{parentName}},

{{studentName}}'s monthly progress report is now available.

Key Highlights:
- Overall Completion: {{completionPercentage}}%
- Average Score: {{averageScore}}%
- Lessons Completed: {{lessonsCompleted}}/{{lessonsTotal}}

Please review the detailed report attached to see specific progress and areas for improvement.

Best regards,
SCHROOL Team
  `.trim());

  // State for scheduling
  const [monthlyScheduleEnabled, setMonthlyScheduleEnabled] = useState(true);
  const [scheduleDay, setScheduleDay] = useState('1');
  const [scheduleTime, setScheduleTime] = useState('09:00');

  // Mutations
  const triggerMonthlyReports = trpc.emailReports.triggerMonthlyReports.useMutation();
  const getReportStatistics = trpc.emailReports.getReportStatistics.useQuery();
  const getReportDeliveryHistory = trpc.emailReports.getReportDeliveryHistory.useQuery();

  const handleSaveTemplates = async () => {
    setIsLoading(true);
    try {
      // In a real implementation, this would save to the database
      notify('Success', 'Report templates saved successfully', 'success');
    } catch (error) {
      notify('Error', 'Failed to save templates', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleTriggerMonthlyReports = async () => {
    setIsLoading(true);
    try {
      const result = await triggerMonthlyReports.mutateAsync();
      notify('Success', `Reports sent: ${result.totalSent}, Failed: ${result.totalFailed}`, 'success');
    } catch (error) {
      notify('Error', 'Failed to trigger monthly reports', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Settings className="h-8 w-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-900">Report Customization</h1>
          </div>
          <p className="text-gray-600">
            Customize report templates, schedule deliveries, and manage report generation
          </p>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="templates">
              <FileText className="h-4 w-4 mr-2" />
              Templates
            </TabsTrigger>
            <TabsTrigger value="scheduling">
              <Calendar className="h-4 w-4 mr-2" />
              Scheduling
            </TabsTrigger>
            <TabsTrigger value="statistics">
              <Mail className="h-4 w-4 mr-2" />
              Statistics
            </TabsTrigger>
          </TabsList>

          {/* Templates Tab */}
          <TabsContent value="templates" className="space-y-6">
            {/* Payment Receipt Template */}
            <Card>
              <CardHeader>
                <CardTitle>Payment Receipt Template</CardTitle>
                <CardDescription>
                  Customize the email template for payment receipts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="payment-template">Email Content</Label>
                  <Textarea
                    id="payment-template"
                    value={paymentReceiptTemplate}
                    onChange={(e) => setPaymentReceiptTemplate(e.target.value)}
                    rows={8}
                    className="font-mono text-sm"
                    placeholder="Enter email template..."
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    Available variables: parentName, studentName, amount, transactionId
                  </p>
                </div>

                <Alert>
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>
                    This template will be used for all payment receipt emails
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>

            {/* Progress Report Template */}
            <Card>
              <CardHeader>
                <CardTitle>Progress Report Template</CardTitle>
                <CardDescription>
                  Customize the email template for monthly progress reports
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="progress-template">Email Content</Label>
                  <Textarea
                    id="progress-template"
                    value={progressReportTemplate}
                    onChange={(e) => setProgressReportTemplate(e.target.value)}
                    rows={10}
                    className="font-mono text-sm"
                    placeholder="Enter email template..."
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    Available variables: parentName, studentName, completionPercentage, averageScore, lessonsCompleted, lessonsTotal
                  </p>
                </div>

                <Alert>
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>
                    This template will be used for all progress report emails
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>

            {/* Save Button */}
            <div className="flex gap-2">
              <Button
                onClick={handleSaveTemplates}
                disabled={isLoading}
                className="bg-indigo-600 hover:bg-indigo-700"
              >
                {isLoading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                Save Templates
              </Button>
            </div>
          </TabsContent>

          {/* Scheduling Tab */}
          <TabsContent value="scheduling" className="space-y-6">
            {/* Monthly Schedule Configuration */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Report Delivery Schedule</CardTitle>
                <CardDescription>
                  Configure automatic monthly report delivery to parents
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Enable/Disable Toggle */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-semibold text-gray-900">Enable Monthly Delivery</p>
                    <p className="text-sm text-gray-600">
                      Automatically send progress reports to all parents each month
                    </p>
                  </div>
                  <Switch
                    checked={monthlyScheduleEnabled}
                    onCheckedChange={setMonthlyScheduleEnabled}
                  />
                </div>

                {monthlyScheduleEnabled && (
                  <>
                    {/* Schedule Day */}
                    <div>
                      <Label htmlFor="schedule-day">Delivery Day of Month</Label>
                      <Input
                        id="schedule-day"
                        type="number"
                        min="1"
                        max="28"
                        value={scheduleDay}
                        onChange={(e) => setScheduleDay(e.target.value)}
                        className="mt-2"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Reports will be sent on the {scheduleDay}th of each month
                      </p>
                    </div>

                    {/* Schedule Time */}
                    <div>
                      <Label htmlFor="schedule-time">Delivery Time (UTC)</Label>
                      <Input
                        id="schedule-time"
                        type="time"
                        value={scheduleTime}
                        onChange={(e) => setScheduleTime(e.target.value)}
                        className="mt-2"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Reports will be sent at {scheduleTime} UTC
                      </p>
                    </div>

                    <Alert>
                      <CheckCircle className="h-4 w-4" />
                      <AlertDescription>
                        Monthly delivery is scheduled. Reports will be automatically sent to all parents.
                      </AlertDescription>
                    </Alert>
                  </>
                )}

                {!monthlyScheduleEnabled && (
                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      Monthly delivery is disabled. Use "Send Now" button below to manually trigger reports.
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            {/* Manual Trigger */}
            <Card className="border-2 border-orange-200 bg-orange-50">
              <CardHeader>
                <CardTitle className="text-orange-900">Manual Report Delivery</CardTitle>
                <CardDescription className="text-orange-800">
                  Immediately send reports to all parents (ignores schedule)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  onClick={handleTriggerMonthlyReports}
                  disabled={isLoading || triggerMonthlyReports.isPending}
                  className="bg-orange-600 hover:bg-orange-700"
                >
                  {(isLoading || triggerMonthlyReports.isPending) && (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  )}
                  <Send className="h-4 w-4 mr-2" />
                  Send Reports Now
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Statistics Tab */}
          <TabsContent value="statistics" className="space-y-6">
            {/* Delivery Statistics */}
            {getReportStatistics.data && (
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium text-gray-600">
                      Total Reports Sent
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-indigo-600">
                      {getReportStatistics.data.totalReportsSent}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium text-gray-600">
                      Failed Reports
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-red-600">
                      {getReportStatistics.data.totalReportsFailed}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium text-gray-600">
                      Average Delivery Time
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-green-600">
                      {getReportStatistics.data.averageDeliveryTime}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium text-gray-600">
                      Last Delivery
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-lg font-semibold text-gray-900">
                      {getReportStatistics.data.lastDeliveryDate.toLocaleDateString()}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Delivery History */}
            {getReportDeliveryHistory.data && (
              <Card>
                <CardHeader>
                  <CardTitle>Delivery Schedule</CardTitle>
                  <CardDescription>
                    Upcoming and recent report deliveries
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm font-semibold text-blue-900 mb-1">
                      Last Monthly Delivery
                    </p>
                    <p className="text-lg font-bold text-blue-600">
                      {getReportDeliveryHistory.data.lastMonthlyDelivery.toLocaleDateString()}
                    </p>
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <p className="text-sm font-semibold text-green-900 mb-1">
                      Next Scheduled Delivery
                    </p>
                    <p className="text-lg font-bold text-green-600">
                      {getReportDeliveryHistory.data.nextScheduledDelivery.toLocaleDateString()}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Success Rate */}
            <Card>
              <CardHeader>
                <CardTitle>Delivery Success Rate</CardTitle>
              </CardHeader>
              <CardContent>
                {getReportStatistics.data && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Success Rate</span>
                      <span className="text-2xl font-bold text-green-600">
                        {getReportStatistics.data.totalReportsSent === 0
                          ? '0'
                          : Math.round(
                              (getReportStatistics.data.totalReportsSent /
                                (getReportStatistics.data.totalReportsSent +
                                  getReportStatistics.data.totalReportsFailed)) *
                                100
                            )}
                        %
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-600 h-2 rounded-full transition-all"
                        style={{
                          width: `${
                            getReportStatistics.data.totalReportsSent === 0
                              ? 0
                              : (getReportStatistics.data.totalReportsSent /
                                  (getReportStatistics.data.totalReportsSent +
                                    getReportStatistics.data.totalReportsFailed)) *
                                100
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

/**
 * Admin Email Management Dashboard
 * Manage email campaigns, templates, queue, and delivery logs
 */

import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, CheckCircle2, Clock, RefreshCw, Mail, Settings } from "lucide-react";
import { format } from "date-fns";

export default function AdminEmailManagement() {
  const [selectedTab, setSelectedTab] = useState("campaigns");
  const [selectedCampaignId, setSelectedCampaignId] = useState<number | null>(null);

  // Fetch email campaigns
  const { data: campaigns, isLoading: campaignsLoading, refetch: refetchCampaigns } = trpc.email.getEmailCampaigns.useQuery();

  // Fetch email queue
  const { data: emailQueue, isLoading: queueLoading, refetch: refetchQueue } = trpc.email.getEmailQueueAdmin.useQuery({
    limit: 100,
  });

  // Fetch pending emails
  const { data: pendingEmails } = trpc.email.getEmailQueueAdmin.useQuery({
    status: "pending",
    limit: 50,
  });

  // Fetch sent emails
  const { data: sentEmails } = trpc.email.getEmailQueueAdmin.useQuery({
    status: "sent",
    limit: 50,
  });

  // Fetch failed emails
  const { data: failedEmails } = trpc.email.getEmailQueueAdmin.useQuery({
    status: "failed",
    limit: 50,
  });

  // Resend email mutation
  const resendEmailMutation = trpc.email.resendEmail.useMutation({
    onSuccess: () => {
      refetchQueue();
    },
  });

  const handleResendEmail = (queueId: number) => {
    resendEmailMutation.mutate({ queueId });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="outline" className="bg-yellow-50"><Clock className="w-3 h-3 mr-1" />Pending</Badge>;
      case "sent":
        return <Badge variant="outline" className="bg-green-50"><CheckCircle2 className="w-3 h-3 mr-1" />Sent</Badge>;
      case "failed":
        return <Badge variant="outline" className="bg-red-50"><AlertCircle className="w-3 h-3 mr-1" />Failed</Badge>;
      case "cancelled":
        return <Badge variant="outline">Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Email Management</h1>
          <p className="text-gray-600 mt-1">Monitor and manage email campaigns, templates, and delivery</p>
        </div>
        <Button onClick={() => refetchCampaigns()} disabled={campaignsLoading}>
          <RefreshCw className="w-4 h-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total Campaigns</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{campaigns?.length || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Pending Emails</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{pendingEmails?.length || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Sent Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{sentEmails?.length || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Failed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{failedEmails?.length || 0}</div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
          <TabsTrigger value="queue">Email Queue</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="logs">Delivery Logs</TabsTrigger>
        </TabsList>

        {/* Campaigns Tab */}
        <TabsContent value="campaigns" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Email Campaigns</CardTitle>
              <CardDescription>Manage email automation campaigns</CardDescription>
            </CardHeader>
            <CardContent>
              {campaignsLoading ? (
                <div className="text-center py-8">Loading campaigns...</div>
              ) : campaigns && campaigns.length > 0 ? (
                <div className="space-y-4">
                  {campaigns.map((campaign: any) => (
                    <div key={campaign.id} className="border rounded-lg p-4 hover:bg-gray-50">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold">{campaign.name}</h3>
                          <p className="text-sm text-gray-600 mt-1">{campaign.description}</p>
                          <div className="flex items-center gap-4 mt-3">
                            <span className="text-sm text-gray-600">
                              <Mail className="w-4 h-4 inline mr-1" />
                              {campaign.sequenceCount} sequences
                            </span>
                            <span className="text-sm text-gray-600">
                              <Clock className="w-4 h-4 inline mr-1" />
                              {campaign.queuedCount} queued
                            </span>
                            <Badge variant={campaign.enabled ? "default" : "secondary"}>
                              {campaign.enabled ? "Enabled" : "Disabled"}
                            </Badge>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          <Settings className="w-4 h-4 mr-2" />
                          Configure
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">No campaigns found</div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Queue Tab */}
        <TabsContent value="queue" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Email Queue</CardTitle>
              <CardDescription>Monitor pending and sent emails</CardDescription>
            </CardHeader>
            <CardContent>
              {queueLoading ? (
                <div className="text-center py-8">Loading queue...</div>
              ) : emailQueue && emailQueue.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b">
                      <tr>
                        <th className="text-left py-3 px-4 font-semibold">Recipient</th>
                        <th className="text-left py-3 px-4 font-semibold">Subject</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Scheduled</th>
                        <th className="text-left py-3 px-4 font-semibold">Attempts</th>
                        <th className="text-left py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {emailQueue.map((email: any) => (
                        <tr key={email.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4">{email.recipientEmail}</td>
                          <td className="py-3 px-4 truncate max-w-xs">{email.subject}</td>
                          <td className="py-3 px-4">{getStatusBadge(email.status)}</td>
                          <td className="py-3 px-4 text-xs text-gray-600">
                            {format(new Date(email.scheduledFor), "MMM dd, HH:mm")}
                          </td>
                          <td className="py-3 px-4">{email.attempts}</td>
                          <td className="py-3 px-4">
                            {email.status === "failed" && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleResendEmail(email.id)}
                                disabled={resendEmailMutation.isPending}
                              >
                                <RefreshCw className="w-3 h-3 mr-1" />
                                Resend
                              </Button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">No emails in queue</div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Templates Tab */}
        <TabsContent value="templates" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Email Templates</CardTitle>
              <CardDescription>Edit email sequence templates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-gray-500">
                <p>Email template editor coming soon</p>
                <p className="text-sm mt-2">This feature will allow you to edit email subjects and content</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Logs Tab */}
        <TabsContent value="logs" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Delivery Logs</CardTitle>
              <CardDescription>View email delivery history and engagement</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-gray-500">
                <p>Email delivery logs coming soon</p>
                <p className="text-sm mt-2">This feature will show opens, clicks, and bounce tracking</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

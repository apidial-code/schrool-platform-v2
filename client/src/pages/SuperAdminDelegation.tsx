import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { AlertCircle, Clock, RefreshCw, X, CheckCircle } from "lucide-react";

export default function SuperAdminDelegation() {
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const [reason, setReason] = useState("");
  const [maxRenewals, setMaxRenewals] = useState<number | undefined>();

  // Get active delegations
  const { data: activeDelegations, refetch: refetchActive } =
    trpc.superAdminDelegation.getActiveDelegations.useQuery();

  // Get delegation history
  const { data: history } = trpc.superAdminDelegation.getDelegationHistory.useQuery();

  // Mutations
  const assignMutation = trpc.superAdminDelegation.assignTemporarySuperAdmin.useMutation({
    onSuccess: (data) => {
      toast.success(data.message);
      setReason("");
      setSelectedUserId(null);
      refetchActive();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to assign temporary Super Admin");
    },
  });

  const renewMutation = trpc.superAdminDelegation.renewDelegation.useMutation({
    onSuccess: (data) => {
      toast.success(data.message);
      refetchActive();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to renew delegation");
    },
  });

  const revokeMutation = trpc.superAdminDelegation.revokeDelegation.useMutation({
    onSuccess: (data) => {
      toast.success(data.message);
      refetchActive();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to revoke delegation");
    },
  });

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
        <Clock className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="font-semibold text-blue-900">Temporary Super Admin Delegation</h3>
          <p className="text-sm text-blue-800 mt-1">
            Assign temporary Super Admin privileges for 5 working days, renewable weekly until cancelled. Temporary admins can use emergency overrides but cannot assign new delegations.
          </p>
        </div>
      </div>

      <Tabs defaultValue="active" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="active">
            Active Delegations ({activeDelegations?.length || 0})
          </TabsTrigger>
          <TabsTrigger value="assign">Assign New</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        {/* Active Delegations Tab */}
        <TabsContent value="active" className="space-y-4">
          {activeDelegations && activeDelegations.length > 0 ? (
            <div className="grid gap-4">
              {activeDelegations.map((delegation) => (
                <Card key={delegation.id}>
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{delegation.delegatedUser}</CardTitle>
                        <CardDescription>{delegation.reason}</CardDescription>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-blue-600">
                          {delegation.daysRemaining}
                        </div>
                        <p className="text-xs text-gray-600">days remaining</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Expires</p>
                        <p className="font-medium">
                          {new Date(delegation.delegationEnd).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Renewals</p>
                        <p className="font-medium">{delegation.renewalCount}</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button className="flex-1" variant="outline">
                            <RefreshCw className="h-4 w-4 mr-2" />
                            Renew
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Renew Delegation</DialogTitle>
                            <DialogDescription>
                              Extend {delegation.delegatedUser}'s temporary Super Admin access by 5 more working days.
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="bg-blue-50 p-3 rounded border border-blue-200">
                              <p className="text-sm">
                                <strong>Current renewals:</strong> {delegation.renewalCount}
                              </p>
                              <p className="text-sm">
                                <strong>New expiry:</strong> {new Date(new Date(delegation.delegationEnd).getTime() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                              </p>
                            </div>
                            <Button
                              className="w-full"
                              onClick={() => {
                                renewMutation.mutate({ delegationId: delegation.id });
                              }}
                              disabled={renewMutation.isPending}
                            >
                              {renewMutation.isPending ? "Renewing..." : "Confirm Renewal"}
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>

                      <Dialog>
                        <DialogTrigger asChild>
                          <Button className="flex-1" variant="destructive">
                            <X className="h-4 w-4 mr-2" />
                            Revoke
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Revoke Delegation</DialogTitle>
                            <DialogDescription>
                              Immediately revoke {delegation.delegatedUser}'s temporary Super Admin access.
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="bg-red-50 p-3 rounded border border-red-200">
                              <p className="text-sm text-red-900">
                                This action will immediately remove all Super Admin privileges.
                              </p>
                            </div>
                            <Input placeholder="Reason for revocation" />
                            <Button
                              className="w-full bg-red-600 hover:bg-red-700"
                              onClick={() => {
                                revokeMutation.mutate({
                                  delegationId: delegation.id,
                                  reason: "Revoked by manager",
                                });
                              }}
                              disabled={revokeMutation.isPending}
                            >
                              {revokeMutation.isPending ? "Revoking..." : "Confirm Revocation"}
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-8 text-center">
                <p className="text-gray-600">No active delegations</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Assign New Tab */}
        <TabsContent value="assign" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Assign Temporary Super Admin</CardTitle>
              <CardDescription>
                Assign 5 working days of temporary Super Admin access (renewable weekly)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">User ID</label>
                <Input
                  type="number"
                  placeholder="Enter user ID"
                  value={selectedUserId || ""}
                  onChange={(e) => setSelectedUserId(e.target.value ? parseInt(e.target.value) : null)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Reason for Assignment</label>
                <Input
                  placeholder="e.g., Cover for vacation, emergency coverage"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Max Renewals (Optional)</label>
                <Input
                  type="number"
                  placeholder="Leave empty for unlimited renewals"
                  value={maxRenewals || ""}
                  onChange={(e) => setMaxRenewals(e.target.value ? parseInt(e.target.value) : undefined)}
                />
              </div>

              <div className="bg-blue-50 p-3 rounded border border-blue-200 space-y-2">
                <p className="text-sm font-medium text-blue-900">Duration Details:</p>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Initial duration: 5 working days</li>
                  <li>• Renewable: Weekly (5 working days per renewal)</li>
                  <li>• Can use emergency overrides: Yes</li>
                  <li>• Can assign new delegations: No</li>
                </ul>
              </div>

              <Button
                className="w-full"
                onClick={() => {
                  if (!selectedUserId || !reason) {
                    toast.error("Please fill in all required fields");
                    return;
                  }
                  assignMutation.mutate({
                    userId: selectedUserId,
                    reason,
                    maxRenewals,
                  });
                }}
                disabled={assignMutation.isPending}
              >
                {assignMutation.isPending ? "Assigning..." : "Assign Temporary Super Admin"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history" className="space-y-4">
          {history && history.length > 0 ? (
            <div className="space-y-4">
              {history.map((entry) => (
                <Card key={entry.id}>
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-base">{entry.delegatedUser}</CardTitle>
                        <CardDescription>{entry.reason}</CardDescription>
                      </div>
                      <div>
                        {entry.status === "active" && (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-medium">
                            <CheckCircle className="h-3 w-3" />
                            Active
                          </span>
                        )}
                        {entry.status === "revoked" && (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-100 text-red-800 rounded text-xs font-medium">
                            <X className="h-3 w-3" />
                            Revoked
                          </span>
                        )}
                        {entry.status === "expired" && (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-800 rounded text-xs font-medium">
                            <Clock className="h-3 w-3" />
                            Expired
                          </span>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Start Date</p>
                        <p className="font-medium">
                          {new Date(entry.delegationStart).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600">End Date</p>
                        <p className="font-medium">
                          {new Date(entry.delegationEnd).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600">Renewals</p>
                        <p className="font-medium">{entry.renewalCount}</p>
                      </div>
                    </div>
                    {entry.revokedReason && (
                      <div className="mt-3 p-2 bg-red-50 rounded border border-red-200">
                        <p className="text-xs text-red-800">
                          <strong>Revocation Reason:</strong> {entry.revokedReason}
                        </p>
                        <p className="text-xs text-red-700 mt-1">
                          Revoked: {new Date(entry.revokedAt).toLocaleString()}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-8 text-center">
                <p className="text-gray-600">No delegation history</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

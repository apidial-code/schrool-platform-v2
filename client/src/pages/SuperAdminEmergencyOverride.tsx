import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { AlertCircle, Lock, Unlock, RefreshCw, Users, Shield } from "lucide-react";

export default function SuperAdminEmergencyOverride() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("search");

  // Search users
  const { data: searchResults, isLoading: searchLoading } = trpc.superAdmin.searchUsers.useQuery(
    { query: searchQuery },
    { enabled: searchQuery.length > 0 }
  );

  // Get user profile
  const { data: userProfile, isLoading: profileLoading } = trpc.superAdmin.getUserProfile.useQuery(
    { userId: selectedUser?.id },
    { enabled: !!selectedUser }
  );

  // Mutations
  const grantAccessMutation = trpc.superAdmin.grantEmergencyAccess.useMutation({
    onSuccess: (data) => {
      toast.success(data.message);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to grant access");
    },
  });

  const forceEnrollMutation = trpc.superAdmin.forceEnrollUser.useMutation({
    onSuccess: (data) => {
      toast.success(data.message);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to enroll user");
    },
  });

  const resetProgressMutation = trpc.superAdmin.resetCourseProgress.useMutation({
    onSuccess: (data) => {
      toast.success(data.message);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to reset progress");
    },
  });

  const forceResetPasswordMutation = trpc.superAdmin.forceResetPassword.useMutation({
    onSuccess: (data) => {
      toast.success(data.message);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to reset password");
    },
  });

  const reassignTeacherMutation = trpc.superAdmin.reassignTeacher.useMutation({
    onSuccess: (data) => {
      toast.success(data.message);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to reassign teacher");
    },
  });

  return (
    <div className="space-y-6">
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
        <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="font-semibold text-red-900">Emergency Override System</h3>
          <p className="text-sm text-red-800 mt-1">
            Use these tools to fix critical issues: access problems, enrollment errors, stuck courses, or data mismatches. All actions are logged.
          </p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="search">Find User</TabsTrigger>
          <TabsTrigger value="access">Grant Access</TabsTrigger>
          <TabsTrigger value="enrollment">Enrollment</TabsTrigger>
          <TabsTrigger value="course">Course Fix</TabsTrigger>
          <TabsTrigger value="account">Account</TabsTrigger>
        </TabsList>

        {/* Search User Tab */}
        <TabsContent value="search" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Find User</CardTitle>
              <CardDescription>Search by email, name, or ID to view user profile</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                placeholder="Search by email, name, or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />

              {searchLoading && <div className="text-center py-4">Searching...</div>}

              {searchResults && searchResults.length > 0 && (
                <div className="space-y-2">
                  {searchResults.map((user) => (
                    <button
                      key={user.id}
                      onClick={() => setSelectedUser(user)}
                      className={`w-full text-left p-3 border rounded-lg hover:bg-gray-50 transition ${
                        selectedUser?.id === user.id ? "bg-blue-50 border-blue-300" : ""
                      }`}
                    >
                      <p className="font-medium">{user.firstName} {user.lastName}</p>
                      <p className="text-sm text-gray-600">{user.email}</p>
                      <p className="text-xs text-gray-500">Role: {user.role}</p>
                    </button>
                  ))}
                </div>
              )}

              {selectedUser && userProfile && (
                <Card className="bg-blue-50 border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {userProfile.firstName} {userProfile.lastName}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-medium">{userProfile.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Role</p>
                      <p className="font-medium">{userProfile.role}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Active Enrollments</p>
                      <p className="font-medium">{userProfile.enrollments.length}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Member Since</p>
                      <p className="font-medium">
                        {new Date(userProfile.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Grant Emergency Access Tab */}
        <TabsContent value="access" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Unlock className="h-5 w-5" />
                Grant Emergency Access
              </CardTitle>
              <CardDescription>
                Bypass enrollment checks and grant temporary access (24-48 hours)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedUser ? (
                <div className="space-y-4">
                  <div className="bg-green-50 p-3 rounded border border-green-200">
                    <p className="text-sm">
                      <strong>Selected User:</strong> {selectedUser.firstName} {selectedUser.lastName}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Access Duration</label>
                    <Select defaultValue="24">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 hour</SelectItem>
                        <SelectItem value="6">6 hours</SelectItem>
                        <SelectItem value="12">12 hours</SelectItem>
                        <SelectItem value="24">24 hours</SelectItem>
                        <SelectItem value="48">48 hours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Reason for Override</label>
                    <Input placeholder="e.g., Student unable to access course due to payment issue" />
                  </div>

                  <Button
                    className="w-full bg-green-600 hover:bg-green-700"
                    onClick={() => {
                      grantAccessMutation.mutate({
                        userId: selectedUser.id,
                        resourceType: "all",
                        durationHours: 24,
                        reason: "Emergency access grant",
                      });
                    }}
                    disabled={grantAccessMutation.isPending}
                  >
                    {grantAccessMutation.isPending ? "Granting..." : "Grant Access Now"}
                  </Button>
                </div>
              ) : (
                <p className="text-gray-600 text-center py-8">Select a user from the Find User tab first</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Enrollment Override Tab */}
        <TabsContent value="enrollment" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Enrollment Override
              </CardTitle>
              <CardDescription>
                Manually enroll/unenroll users or change course tier
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedUser ? (
                <div className="space-y-4">
                  <div className="bg-blue-50 p-3 rounded border border-blue-200">
                    <p className="text-sm">
                      <strong>User:</strong> {selectedUser.firstName} {selectedUser.lastName}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Course ID</label>
                    <Input type="number" placeholder="Enter course ID" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Tier</label>
                    <Select defaultValue="standard">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="standard">Standard</SelectItem>
                        <SelectItem value="elite">Elite</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Reason</label>
                    <Input placeholder="e.g., Payment issue resolved, manual correction" />
                  </div>

                  <Button
                    className="w-full"
                    onClick={() => {
                      forceEnrollMutation.mutate({
                        userId: selectedUser.id,
                        courseId: 1,
                        tier: "standard",
                        reason: "Emergency enrollment override",
                      });
                    }}
                    disabled={forceEnrollMutation.isPending}
                  >
                    {forceEnrollMutation.isPending ? "Enrolling..." : "Force Enroll User"}
                  </Button>
                </div>
              ) : (
                <p className="text-gray-600 text-center py-8">Select a user from the Find User tab first</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Course Fix Tab */}
        <TabsContent value="course" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RefreshCw className="h-5 w-5" />
                Course Fixes
              </CardTitle>
              <CardDescription>
                Reset progress, unlock lessons, fix stuck courses
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedUser ? (
                <div className="space-y-4">
                  <div className="bg-yellow-50 p-3 rounded border border-yellow-200">
                    <p className="text-sm">
                      <strong>User:</strong> {selectedUser.firstName} {selectedUser.lastName}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Course ID</label>
                    <Input type="number" placeholder="Enter course ID" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Reason</label>
                    <Input placeholder="e.g., Student stuck on lesson, needs progress reset" />
                  </div>

                  <Button
                    className="w-full bg-orange-600 hover:bg-orange-700"
                    onClick={() => {
                      resetProgressMutation.mutate({
                        userId: selectedUser.id,
                        courseId: 1,
                        reason: "Emergency course reset",
                      });
                    }}
                    disabled={resetProgressMutation.isPending}
                  >
                    {resetProgressMutation.isPending ? "Resetting..." : "Reset Course Progress"}
                  </Button>
                </div>
              ) : (
                <p className="text-gray-600 text-center py-8">Select a user from the Find User tab first</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Account Fix Tab */}
        <TabsContent value="account" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Account Fixes
              </CardTitle>
              <CardDescription>
                Reset passwords, fix roles, unlock accounts
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedUser ? (
                <div className="space-y-4">
                  <div className="bg-purple-50 p-3 rounded border border-purple-200">
                    <p className="text-sm">
                      <strong>User:</strong> {selectedUser.firstName} {selectedUser.lastName}
                    </p>
                  </div>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="w-full" variant="outline">
                        Reset Password
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Reset Password</DialogTitle>
                        <DialogDescription>
                          Generate a new temporary password for {selectedUser.firstName}
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <Input type="password" placeholder="New temporary password" />
                        <Button
                          className="w-full"
                          onClick={() => {
                            forceResetPasswordMutation.mutate({
                              userId: selectedUser.id,
                              newPassword: "TempPass123!",
                              reason: "User unable to access account",
                            });
                          }}
                          disabled={forceResetPasswordMutation.isPending}
                        >
                          {forceResetPasswordMutation.isPending ? "Resetting..." : "Confirm Reset"}
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Fix User Role</label>
                    <Select defaultValue={selectedUser.role}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="student">Student</SelectItem>
                        <SelectItem value="parent">Parent</SelectItem>
                        <SelectItem value="teacher">Teacher</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button className="w-full" variant="outline">
                    Unlock Account
                  </Button>
                </div>
              ) : (
                <p className="text-gray-600 text-center py-8">Select a user from the Find User tab first</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

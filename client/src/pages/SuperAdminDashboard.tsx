import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import SuperAdminUserManagement from "./SuperAdminUserManagement";
import SuperAdminEmergencyOverride from "./SuperAdminEmergencyOverride";
import SuperAdminDelegation from "./SuperAdminDelegation";

export default function SuperAdminDashboard() {
  const [, setLocation] = useLocation();
  const [superAdminSession, setSuperAdminSession] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    // Check if Super Admin is logged in
    const session = localStorage.getItem("superAdminSession");
    if (!session) {
      setLocation("/super-admin/login");
      return;
    }
    setSuperAdminSession(JSON.parse(session));
  }, [setLocation]);

  const handleLogout = () => {
    localStorage.removeItem("superAdminSession");
    toast.success("Super Admin session ended");
    setLocation("/super-admin/login");
  };

  if (!superAdminSession) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Super Admin Dashboard</h1>
            <p className="text-gray-600 mt-1">Welcome, {superAdminSession.username}</p>
          </div>
          <Button onClick={handleLogout} variant="outline">
            Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="emergency" className="text-red-600">🚨 Emergency</TabsTrigger>
            <TabsTrigger value="delegation" className="text-blue-600">⏱️ Delegation</TabsTrigger>
            <TabsTrigger value="users">User Management</TabsTrigger>
            <TabsTrigger value="courses">Course Management</TabsTrigger>
            <TabsTrigger value="nominees">Nominees</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Total Users</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">0</div>
                  <p className="text-xs text-gray-500 mt-1">Registered users</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Active Courses</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">0</div>
                  <p className="text-xs text-gray-500 mt-1">Running courses</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Enrollments</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">0</div>
                  <p className="text-xs text-gray-500 mt-1">Total enrollments</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Pending Nominees</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">0</div>
                  <p className="text-xs text-gray-500 mt-1">Awaiting approval</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>System Status</CardTitle>
                <CardDescription>Current platform status and metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Database Connection</span>
                    <span className="text-green-600 font-medium">✓ Connected</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">API Server</span>
                    <span className="text-green-600 font-medium">✓ Running</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Payment Gateway</span>
                    <span className="text-green-600 font-medium">✓ Active</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Emergency Override Tab */}
          <TabsContent value="emergency" className="space-y-4">
            <SuperAdminEmergencyOverride />
          </TabsContent>

          {/* Delegation Tab */}
          <TabsContent value="delegation" className="space-y-4">
            <SuperAdminDelegation />
          </TabsContent>

          {/* User Management Tab */}
          <TabsContent value="users" className="space-y-4">
            <SuperAdminUserManagement />
          </TabsContent>

          {/* Course Management Tab */}
          <TabsContent value="courses" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Course Management</CardTitle>
                <CardDescription>Manage courses and curriculum</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <p className="text-gray-600 mb-4">No courses configured yet</p>
                  <Button>Create New Course</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Nominees Tab */}
          <TabsContent value="nominees" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Nominee Management</CardTitle>
                <CardDescription>Manage student nominees and approvals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <p className="text-gray-600 mb-4">No nominees pending approval</p>
                  <Button>View All Nominees</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

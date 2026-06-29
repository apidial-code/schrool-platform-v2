import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Users, BookOpen, Shield, Lock } from "lucide-react";
import { useState } from "react";

export default function DemoLanding() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const roles = [
    {
      value: "student",
      name: "Student Dashboard",
      description: "View lessons, track progress, and submit questions",
      icon: GraduationCap,
      color: "bg-blue-500",
      path: "/student",
    },
    {
      value: "parent",
      name: "Parent Dashboard",
      description: "Monitor your child's learning journey and achievements",
      icon: Users,
      color: "bg-green-500",
      path: "/parent",
    },
    {
      value: "teacher",
      name: "Teacher Dashboard",
      description: "Manage students, assignments, and resources",
      icon: BookOpen,
      color: "bg-purple-500",
      path: "/teacher",
    },
    {
      value: "admin",
      name: "Admin Dashboard",
      description: "Full system administration and analytics control",
      icon: Shield,
      color: "bg-red-500",
      path: "/admin",
    },
    {
      value: "superadmin",
      name: "Super Admin",
      description: "System management, emergency overrides, and delegations",
      icon: Lock,
      color: "bg-gray-800",
      path: "/super-admin/login",
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="w-full max-w-7xl">
        <div className="text-center mb-12">
          <h1 className="text-7xl font-bold text-gray-900 mb-4">SCHROOL Learning Platform</h1>
          <p className="text-3xl text-gray-700 mb-4">Year 5-9 Mathematics Excellence</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {roles.map((role) => {
            const Icon = role.icon;
            const isHovered = hoveredCard === role.value;
            return (
              <div
                key={role.value}
                onMouseEnter={() => setHoveredCard(role.value)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`transform transition-all duration-300 ease-out ${
                  isHovered ? "scale-105 -translate-y-2" : "scale-100"
                }`}
              >
                <Card
                  className={`h-full hover:shadow-2xl transition-all duration-300 border-2 cursor-pointer ${
                    isHovered
                      ? "border-blue-500 shadow-2xl"
                      : "border-gray-200 hover:border-blue-400"
                  }`}
                >
                  <CardHeader className="pt-8 pb-4">
                    <div
                      className={`w-24 h-24 ${role.color} rounded-full flex items-center justify-center mb-6 mx-auto transition-all duration-300 ${
                        isHovered ? "scale-110 shadow-lg" : "scale-100"
                      }`}
                    >
                      <Icon
                        className={`h-12 w-12 text-white transition-transform duration-300 ${
                          isHovered ? "scale-125" : "scale-100"
                        }`}
                      />
                    </div>
                    <CardTitle className="text-center text-2xl font-bold">{role.name}</CardTitle>
                    <CardDescription className="text-center text-base mt-2">{role.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="pb-8 px-6">
                    <a href={role.path}>
                      <Button
                        className={`w-full text-lg py-7 font-semibold transition-all duration-300 ${
                          isHovered ? "shadow-lg" : ""
                        }`}
                        size="lg"
                      >
                        Open {role.name}
                      </Button>
                    </a>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}

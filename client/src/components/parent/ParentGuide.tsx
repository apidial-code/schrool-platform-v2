import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, BookOpen, Users, MessageSquare, Clock, AlertCircle, CheckCircle } from "lucide-react";

interface GuideSection {
  title: string;
  icon: React.ReactNode;
  content: string;
  details: string[];
}

export function ParentGuide() {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    overview: true,
  });

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const sections: Record<string, GuideSection> = {
    overview: {
      title: "Welcome to SCHROOL",
      icon: <BookOpen className="w-6 h-6" />,
      content: "Your child is now enrolled in the SCHROOL Learning Platform. This guide will help you understand how to support their learning journey.",
      details: [
        "SCHROOL uses the 5QHackMath methodology - a proven approach to mathematics excellence",
        "Your child will have access to video lessons, interactive exercises, and resources",
        "You can monitor progress, track achievements, and communicate with teachers",
        "All information is transparent and regularly updated for your awareness",
      ],
    },
    monitoring: {
      title: "Monitoring Your Child's Progress",
      icon: <Users className="w-6 h-6" />,
      content: "The Parent Dashboard provides a complete mirror of your child's learning experience.",
      details: [
        "View all lessons completed and current progress percentage",
        "Track assessment scores and identify areas needing improvement",
        "Monitor time spent on each lesson and overall engagement",
        "See achievements, certificates, and milestones reached",
        "Access detailed performance reports and analytics",
        "View homework submissions and teacher feedback",
      ],
    },
    communication: {
      title: "Communicating with Teachers",
      icon: <MessageSquare className="w-6 h-6" />,
      content: "You can send messages to your child's teacher through the dashboard.",
      details: [
        "Maximum 1 query per week to avoid disrupting teaching time",
        "Messages should be about learning concerns or progress inquiries",
        "Teachers will respond within 24-48 hours",
        "For urgent concerns, contact the admin team directly",
        "Elite students: Zoom sessions available for 3-5 minute concern discussions",
        "Standard students: Phone tutor available Wednesdays after 7 PM (AUS time)",
      ],
    },
    studentRules: {
      title: "Student Communication Rules",
      icon: <AlertCircle className="w-6 h-6" />,
      content: "Your child can only communicate with teachers about specific topics.",
      details: [
        "Students can ask questions about lessons and 5QHackMath methodology",
        "All student-teacher communication is internal to the platform",
        "Messages are monitored for safety and appropriateness",
        "Students cannot discuss non-academic topics with teachers",
        "Teachers will guide students to appropriate resources for off-topic questions",
        "All communication is transparent and visible to parents",
      ],
    },
    resources: {
      title: "Available Resources",
      icon: <BookOpen className="w-6 h-6" />,
      content: "Your child has access to comprehensive learning materials.",
      details: [
        "Video lessons for each topic (24 lessons for Year 5/6, more for higher years)",
        "Interactive exercises with three difficulty levels (Easy, Medium, Challenging)",
        "Solution videos explaining correct answers",
        "PDF resources and study guides",
        "Teacher-recommended materials based on progress",
        "Important notes and quick reference guides",
      ],
    },
    progressionRules: {
      title: "Progression Rules (8/10 Rule)",
      icon: <CheckCircle className="w-6 h-6" />,
      content: "Your child must achieve 8/10 on each difficulty level to progress.",
      details: [
        "Each lesson has 30 exercises: 10 Easy, 10 Medium, 10 Challenging",
        "Must score 8/10 on Easy level before attempting Medium",
        "Must score 8/10 on Medium level before attempting Challenging",
        "Must score 8/10 on Challenging level to complete the lesson",
        "Can retry any level unlimited times",
        "Progress is tracked and visible in the dashboard",
        "Teachers can provide guidance if your child is struggling",
      ],
    },
    eliteFeatures: {
      title: "Elite Plan Features",
      icon: <Users className="w-6 h-6" />,
      content: "Elite students receive dedicated tutor support and personalized guidance.",
      details: [
        "Dedicated tutor assigned (police/character checked, 80%+ training certified)",
        "48 provisionally booked tutor sessions (2 per week for 24 weeks)",
        "Flexible scheduling - sessions can be rescheduled if needed",
        "Zoom sessions for personalized learning support",
        "Direct messaging with tutor for homework help",
        "Homework submission and feedback through the platform",
        "Customized learning plan based on progress",
        "Priority support for learning concerns",
      ],
    },
    standardFeatures: {
      title: "Standard Plan Features",
      icon: <Clock className="w-6 h-6" />,
      content: "Standard students have self-paced learning with phone tutor support.",
      details: [
        "Self-paced video lessons and exercises",
        "Phone tutor available Wednesdays after 7 PM (AUS time)",
        "30-minute phone support sessions",
        "Access to all learning resources and materials",
        "Progress tracking and performance analytics",
        "Email support for technical issues",
        "Flexible learning schedule - learn at your own pace",
        "Can upgrade to Elite anytime for dedicated tutor support",
      ],
    },
    homework: {
      title: "Homework & Assignments",
      icon: <BookOpen className="w-6 h-6" />,
      content: "Homework is submitted directly through the platform.",
      details: [
        "Teachers assign homework through the dashboard",
        "Students submit work via internal platform messaging",
        "Tutors provide feedback within 24-48 hours",
        "Parents can view all homework and feedback",
        "Homework is optional but recommended for faster progress",
        "Submission deadline extensions available upon request",
        "Tutors can provide guidance before submission deadline",
      ],
    },
    safety: {
      title: "Safety & Transparency",
      icon: <AlertCircle className="w-6 h-6" />,
      content: "We maintain strict safety standards for all underage students.",
      details: [
        "All teachers are police and character checked",
        "Teachers must pass SCHROOL Training Course (80% minimum)",
        "All communication is monitored and logged",
        "Parents have full visibility of student-teacher interactions",
        "Strict data protection and privacy policies",
        "GDPR compliant and privacy-focused",
        "Admin team has access to all files for safety concerns",
        "Behavior concerns are escalated to parents immediately",
      ],
    },
    support: {
      title: "Getting Help & Support",
      icon: <MessageSquare className="w-6 h-6" />,
      content: "Multiple support channels are available for your needs.",
      details: [
        "Dashboard messaging: Contact your child's tutor",
        "Email support: For technical or account issues",
        "Phone support: Elite students have priority phone support",
        "Admin team: For complaints, concerns, or escalations",
        "FAQ section: Common questions and troubleshooting",
        "Video tutorials: How to use the platform features",
        "Response time: 24-48 hours for most inquiries",
      ],
    },
  };

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <h2 className="text-xl font-bold text-blue-900 mb-2">Parent's Guide</h2>
        <p className="text-blue-800 text-sm">
          Learn how to support your child's learning journey and make the most of SCHROOL
        </p>
      </div>

      {Object.entries(sections).map(([sectionId, section]) => (
        <Card key={sectionId} className="overflow-hidden">
          <button
            onClick={() => toggleSection(sectionId)}
            className="w-full"
          >
            <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-blue-700">{section.icon}</div>
                  <CardTitle className="text-lg">{section.title}</CardTitle>
                </div>
                {expandedSections[sectionId] ? (
                  <ChevronUp className="w-5 h-5 text-gray-600" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-600" />
                )}
              </div>
            </CardHeader>
          </button>

          {expandedSections[sectionId] && (
            <CardContent className="border-t border-gray-200 pt-4">
              <p className="text-gray-700 mb-4">{section.content}</p>
              <ul className="space-y-2">
                {section.details.map((detail, index) => (
                  <li key={index} className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{detail}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          )}
        </Card>
      ))}

      <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-300">
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <AlertCircle className="w-6 h-6 text-blue-700 flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-semibold text-blue-900 mb-2">Important Reminder</h4>
              <p className="text-blue-800 text-sm">
                All information shared in SCHROOL is transparent and monitored for safety. We take child protection very seriously. If you have any concerns about your child's safety or behavior, please contact the admin team immediately.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-300">
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <CheckCircle className="w-6 h-6 text-green-700 flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-semibold text-green-900 mb-2">Tips for Success</h4>
              <ul className="text-green-800 text-sm space-y-1">
                <li>• Check your child's progress regularly (at least weekly)</li>
                <li>• Encourage your child to complete lessons consistently</li>
                <li>• Review feedback from tutors and discuss improvements</li>
                <li>• Use the phone tutor or Zoom sessions for additional support</li>
                <li>• Communicate with teachers about any concerns promptly</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

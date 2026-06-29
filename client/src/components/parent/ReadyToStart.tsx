import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Play, BookOpen, Calendar, Clock, CheckCircle2, 
  Zap, Award, Users, FileText, Download, TrendingUp
} from 'lucide-react';
import { useLocation } from 'wouter';
import { toast } from 'sonner';
import { trpc } from '@/lib/trpc';

interface ReadyToStartProps {
  studentId: number;
  studentName: string;
  enrollmentData?: {
    courseName?: string;
    tier?: 'standard' | 'elite';
    startDate?: string;
    totalLessons?: number;
    durationWeeks?: number;
  };
}

export function ReadyToStart({ studentId, studentName, enrollmentData }: ReadyToStartProps) {
  const [, setLocation] = useLocation();
  const [videoHovered, setVideoHovered] = useState(false);
  // Fetch enrollment data if not provided
  const { data: enrollment } = trpc.enrollment.getEnrollmentByStudentId.useQuery(
    { studentId },
    { enabled: !enrollmentData && studentId > 0 }
  );

  const handleBeginLesson = () => {
    toast.success(`Starting first lesson for ${studentName}!`);
    setLocation(`/student?lesson=1`);
  };

  const handleDownloadMaterials = () => {
    toast.success('Course materials download started');
    // In a real implementation, this would trigger a download
  };

  const courseInfo = enrollmentData || (enrollment ? {
    courseName: `SCHROOL ${enrollment.tier === 'elite' ? 'Elite' : 'Standard'} Course`,
    tier: enrollment.tier as 'standard' | 'elite',
    totalLessons: enrollment.sessionsCount || 24,
    durationWeeks: enrollment.durationWeeks || 12,
  } : {
    courseName: 'SCHROOL Standard Course',
    tier: 'standard',
    totalLessons: 24,
    durationWeeks: 12,
  });

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <Card className="bg-gradient-to-r from-blue-600 via-blue-700 to-green-600 text-white border-0">
        <CardContent className="pt-8 pb-8">
          <div className="flex items-center justify-between gap-6">
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-2">Welcome to SCHROOL! 🎉</h2>
              <p className="text-blue-100 mb-4">
                {studentName} is all set to begin their learning journey. Everything is ready to start!
              </p>
              <div className="flex gap-3 flex-wrap">
                <div className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Email Verified</span>
                </div>
                <div className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Payment Confirmed</span>
                </div>
                <div className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Account Active</span>
                </div>
              </div>
            </div>
            <div className="hidden lg:block text-6xl">📚</div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* First Lesson Preview */}
        <div className="lg:col-span-2">
          <Card className="overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-green-50">
              <CardTitle className="flex items-center gap-2">
                <Play className="w-5 h-5 text-blue-700" />
                Your First Lesson
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {/* Video Preview */}
                <div 
                  className="relative bg-gray-900 rounded-lg overflow-hidden cursor-pointer group"
                  onMouseEnter={() => setVideoHovered(true)}
                  onMouseLeave={() => setVideoHovered(false)}
                >
                  <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-700 transition-colors">
                        <Play className="w-10 h-10 text-white fill-white" />
                      </div>
                      <p className="text-white font-semibold">Lesson 1: Getting Started</p>
                      <p className="text-gray-400 text-sm mt-1">Duration: 12 minutes</p>
                    </div>
                  </div>
                  {videoHovered && (
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <div className="text-white text-center">
                        <p className="text-lg font-semibold">Click to begin</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Lesson Details */}
                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-200">
                  <div className="text-center">
                    <div className="flex justify-center mb-2">
                      <Clock className="w-5 h-5 text-blue-600" />
                    </div>
                    <p className="text-sm text-gray-600">Duration</p>
                    <p className="font-semibold text-gray-900">12 mins</p>
                  </div>
                  <div className="text-center">
                    <div className="flex justify-center mb-2">
                      <Zap className="w-5 h-5 text-amber-600" />
                    </div>
                    <p className="text-sm text-gray-600">Difficulty</p>
                    <p className="font-semibold text-gray-900">Beginner</p>
                  </div>
                  <div className="text-center">
                    <div className="flex justify-center mb-2">
                      <Award className="w-5 h-5 text-green-600" />
                    </div>
                    <p className="text-sm text-gray-600">Points</p>
                    <p className="font-semibold text-gray-900">100 XP</p>
                  </div>
                </div>

                {/* Lesson Description */}
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">What You'll Learn</h4>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>Introduction to the SCHROOL methodology</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>How to navigate the learning platform</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>Tips for getting the most out of your lessons</span>
                    </li>
                  </ul>
                </div>

                {/* Begin Button */}
                <Button 
                  onClick={handleBeginLesson}
                  className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white h-12 text-lg font-semibold"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Begin First Lesson
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Course Overview Sidebar */}
        <div className="space-y-4">
          {/* Course Info */}
          <Card>
            <CardHeader className="bg-gradient-to-r from-blue-50 to-green-50">
              <CardTitle className="text-lg flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-700" />
                Course Details
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <div>
                <p className="text-xs font-semibold text-gray-600 uppercase">Course Name</p>
                <p className="text-sm font-semibold text-gray-900 mt-1">{courseInfo.courseName}</p>
              </div>
              <div className="border-t border-gray-200 pt-3">
                <p className="text-xs font-semibold text-gray-600 uppercase">Plan Type</p>
                <p className="text-sm font-semibold text-gray-900 mt-1 capitalize">
                  {courseInfo.tier === 'elite' ? '⭐ Elite (with Tutoring)' : 'Standard (Self-Paced)'}
                </p>
              </div>
              <div className="border-t border-gray-200 pt-3">
                <p className="text-xs font-semibold text-gray-600 uppercase">Total Lessons</p>
                <p className="text-sm font-semibold text-gray-900 mt-1">{courseInfo.totalLessons} lessons</p>
              </div>
              <div className="border-t border-gray-200 pt-3">
                <p className="text-xs font-semibold text-gray-600 uppercase">Duration</p>
                <p className="text-sm font-semibold text-gray-900 mt-1">{courseInfo.durationWeeks} weeks</p>
              </div>
            </CardContent>
          </Card>

          {/* Course Schedule */}
          <Card>
            <CardHeader className="bg-gradient-to-r from-blue-50 to-green-50">
              <CardTitle className="text-lg flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-700" />
                Schedule
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-2">
              <div className="text-sm">
                <p className="text-gray-600">Recommended pace:</p>
                <p className="font-semibold text-gray-900">2 lessons per week</p>
              </div>
              <div className="bg-green-50 p-3 rounded-lg text-sm">
                <p className="text-green-900">
                  ✓ Learn at your own pace anytime, anywhere
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader className="bg-gradient-to-r from-blue-50 to-green-50">
              <CardTitle className="text-lg">Quick Access</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-2">
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={handleDownloadMaterials}
              >
                <Download className="w-4 h-4 mr-2" />
                Course Materials
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start"
              >
                <FileText className="w-4 h-4 mr-2" />
                Parent Guide
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Course Features */}
      <Card>
        <CardHeader className="bg-gradient-to-r from-blue-50 to-green-50">
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-blue-700" />
            What Makes SCHROOL Special
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Play className="w-6 h-6 text-blue-700" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">Video Lessons</h4>
              <p className="text-sm text-gray-600">Professional, engaging video content</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Award className="w-6 h-6 text-green-700" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">Gamification</h4>
              <p className="text-sm text-gray-600">Earn points and badges as you progress</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6 text-purple-700" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">Expert Support</h4>
              <p className="text-sm text-gray-600">Access to qualified tutors (Elite plan)</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="w-6 h-6 text-amber-700" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">Progress Tracking</h4>
              <p className="text-sm text-gray-600">Real-time insights into learning</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
/**
 * Teacher Performance Dashboard
 * Displays analytics on teacher ratings, student feedback, session attendance, and earnings
 */

import React, { useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Star, Users, Clock, DollarSign, TrendingUp, Award } from 'lucide-react';

interface TeacherStats {
  id: number;
  name: string;
  rating: number;
  totalRatings: number;
  sessionsCompleted: number;
  sessionsCancelled: number;
  attendanceRate: number;
  totalEarnings: number;
  monthlyEarnings: number;
  studentFeedback: string[];
  specializations: string[];
  joinDate: string;
  status: 'approved' | 'pending' | 'suspended';
}

// Mock data for demonstration
const mockTeacherStats: TeacherStats[] = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    rating: 4.8,
    totalRatings: 127,
    sessionsCompleted: 156,
    sessionsCancelled: 3,
    attendanceRate: 98,
    totalEarnings: 12450,
    monthlyEarnings: 2100,
    studentFeedback: ['Excellent explanations', 'Very patient', 'Highly knowledgeable', 'Great at breaking down concepts'],
    specializations: ['Year 7', 'Year 8', 'Mathematics'],
    joinDate: '2024-06-15',
    status: 'approved',
  },
  {
    id: 2,
    name: 'Mr. James Chen',
    rating: 4.6,
    totalRatings: 98,
    sessionsCompleted: 134,
    sessionsCancelled: 5,
    attendanceRate: 96,
    totalEarnings: 10800,
    monthlyEarnings: 1950,
    studentFeedback: ['Clear communication', 'Engaging lessons', 'Responsive to questions'],
    specializations: ['Year 5/6', 'Year 7', 'Science'],
    joinDate: '2024-07-20',
    status: 'approved',
  },
  {
    id: 3,
    name: 'Ms. Emma Williams',
    rating: 4.9,
    totalRatings: 156,
    sessionsCompleted: 189,
    sessionsCancelled: 2,
    attendanceRate: 99,
    totalEarnings: 15200,
    monthlyEarnings: 2450,
    studentFeedback: ['Outstanding teacher', 'Very supportive', 'Makes learning fun', 'Highly recommended'],
    specializations: ['Year 5/6', 'Year 7', 'Year 8', 'Year 9'],
    joinDate: '2024-05-10',
    status: 'approved',
  },
];

// Performance trend data
const performanceTrendData = [
  { month: 'Jan', avgRating: 4.5, sessionsCompleted: 12, earnings: 1800 },
  { month: 'Feb', avgRating: 4.6, sessionsCompleted: 15, earnings: 2100 },
  { month: 'Mar', avgRating: 4.7, sessionsCompleted: 18, earnings: 2400 },
  { month: 'Apr', avgRating: 4.75, sessionsCompleted: 20, earnings: 2600 },
  { month: 'May', avgRating: 4.8, sessionsCompleted: 22, earnings: 2800 },
  { month: 'Jun', avgRating: 4.85, sessionsCompleted: 25, earnings: 3100 },
];

// Session status distribution
const sessionStatusData = [
  { name: 'Completed', value: 156, color: '#10b981' },
  { name: 'Cancelled', value: 3, color: '#ef4444' },
  { name: 'Rescheduled', value: 8, color: '#f59e0b' },
];

export default function TeacherPerformanceDashboard() {
  const topTeacher = useMemo(() => {
    return mockTeacherStats.reduce((prev, current) =>
      current.rating > prev.rating ? current : prev
    );
  }, []);

  const avgRating = useMemo(() => {
    const sum = mockTeacherStats.reduce((acc, t) => acc + t.rating, 0);
    return (sum / mockTeacherStats.length).toFixed(2);
  }, []);

  const totalEarnings = useMemo(() => {
    return mockTeacherStats.reduce((acc, t) => acc + t.totalEarnings, 0);
  }, []);

  const totalSessions = useMemo(() => {
    return mockTeacherStats.reduce((acc, t) => acc + t.sessionsCompleted, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Teacher Performance Dashboard</h1>
          <p className="text-gray-600">Real-time analytics on teacher performance, ratings, and earnings</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white shadow-lg hover:shadow-xl transition">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-500" />
                Average Rating
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{avgRating}</div>
              <p className="text-xs text-gray-500 mt-1">Based on {mockTeacherStats.reduce((acc, t) => acc + t.totalRatings, 0)} ratings</p>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg hover:shadow-xl transition">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-500" />
                Active Teachers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{mockTeacherStats.length}</div>
              <p className="text-xs text-gray-500 mt-1">All approved and active</p>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg hover:shadow-xl transition">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
                <Clock className="w-4 h-4 text-green-500" />
                Sessions Completed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{totalSessions}</div>
              <p className="text-xs text-gray-500 mt-1">98% completion rate</p>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg hover:shadow-xl transition">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-purple-500" />
                Total Earnings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">${(totalEarnings / 1000).toFixed(1)}K</div>
              <p className="text-xs text-gray-500 mt-1">Across all teachers</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Performance Trend */}
          <Card className="bg-white shadow-lg">
            <CardHeader>
              <CardTitle>Performance Trend</CardTitle>
              <CardDescription>Average ratings and sessions over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={performanceTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="avgRating" stroke="#f59e0b" name="Avg Rating" />
                  <Line type="monotone" dataKey="sessionsCompleted" stroke="#10b981" name="Sessions" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Session Status Distribution */}
          <Card className="bg-white shadow-lg">
            <CardHeader>
              <CardTitle>Session Status Distribution</CardTitle>
              <CardDescription>Breakdown of session outcomes</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={sessionStatusData} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}: ${value}`} outerRadius={80} fill="#8884d8" dataKey="value">
                    {sessionStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Top Performer Spotlight */}
        <Card className="bg-gradient-to-r from-yellow-50 to-amber-50 shadow-lg mb-8 border-2 border-yellow-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Award className="w-6 h-6 text-yellow-600" />
                <div>
                  <CardTitle>Top Performer</CardTitle>
                  <CardDescription>Highest rated teacher this month</CardDescription>
                </div>
              </div>
              <Badge className="bg-yellow-600 text-white">⭐ {topTeacher.rating}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900">{topTeacher.name}</h3>
                <p className="text-sm text-gray-600 mt-1">Specializations: {topTeacher.specializations.join(', ')}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Sessions Completed</p>
                <p className="text-2xl font-bold text-gray-900">{topTeacher.sessionsCompleted}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Monthly Earnings</p>
                <p className="text-2xl font-bold text-green-600">${topTeacher.monthlyEarnings.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Teacher Leaderboard */}
        <Card className="bg-white shadow-lg">
          <CardHeader>
            <CardTitle>Teacher Leaderboard</CardTitle>
            <CardDescription>Performance rankings and detailed metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockTeacherStats
                .sort((a, b) => b.rating - a.rating)
                .map((teacher, index) => (
                  <div key={teacher.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                    <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                      #{index + 1}
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-gray-900">{teacher.name}</h4>
                        <Badge variant={teacher.status === 'approved' ? 'default' : 'secondary'}>{teacher.status}</Badge>
                      </div>
                      <div className="flex gap-6 mt-2 text-sm text-gray-600">
                        <span>⭐ {teacher.rating} ({teacher.totalRatings} ratings)</span>
                        <span>📊 {teacher.sessionsCompleted} sessions</span>
                        <span>✓ {teacher.attendanceRate}% attendance</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900">${teacher.monthlyEarnings.toLocaleString()}</p>
                      <p className="text-xs text-gray-500">This month</p>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

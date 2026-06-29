import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { ImpersonationProvider } from "./contexts/ImpersonationContext";
import ImpersonationBanner from "./components/ImpersonationBanner";
import Home from "./pages/Home";
import Login from "./pages/Login";
import RoleSelector from "./pages/RoleSelector";
import DemoRoleSelector from "./pages/DemoRoleSelector";
import DemoLanding from "./pages/DemoLanding";
import StudentDashboard from "./pages/StudentDashboard";
import ParentDashboard from "./pages/ParentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Enrollment from "./pages/Enrollment";
import TeacherApplication from "./pages/TeacherApplication";
import TeacherAvailability from "./pages/TeacherAvailability";
import AdminTeachers from "./pages/AdminTeachers";
import EliteEnrollment from "./pages/EliteEnrollment";
import StandardEnrollment from "./pages/StandardEnrollment";
import TeacherApplicationNew from "./pages/TeacherApplicationNew";
import Enroll from "./pages/Enroll";
import EnrollmentSuccess from "./pages/EnrollmentSuccess";
import { EnrollmentForm } from "./pages/EnrollmentForm";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import MagicLinkLogin from "./pages/MagicLinkLogin";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import VerifyEnrollment from "./pages/VerifyEnrollment";
import { StudentReports } from "./pages/StudentReports";
import { AdminReportCustomization } from "./pages/AdminReportCustomization";
import TeacherPerformanceDashboard from "./pages/TeacherPerformanceDashboard";
import SuperAdminLogin from "./pages/SuperAdminLogin";
import SuperAdminDashboard from "./pages/SuperAdminDashboard";

function Router() {
  return (
    <>
      <ImpersonationBanner />
      <Switch>
        <Route path={"/"} component={DemoLanding} />
        <Route path={"/home"} component={Home} />
        <Route path={"/login"} component={Login} />
        <Route path={"/register"} component={Register} />
        <Route path={"forgot-password"} component={ForgotPassword} />
        <Route path={"reset-password"} component={ResetPassword} />
        <Route path="/auth/magic-link" component={MagicLinkLogin} />
        <Route path="/verify-enrollment/:token" component={VerifyEnrollment} />
        <Route path={"/select-role"} component={RoleSelector} />
         <Route path={"student"} component={StudentDashboard} />
        <Route path={"student/reports"} component={StudentReports} />
        <Route path={"parent"} component={ParentDashboard} />
        <Route path={"/teacher"} component={TeacherDashboard} />
        <Route path={"/admin"} component={AdminDashboard} />
          <Route path="/enroll" component={Enroll} />
          <Route path="/enroll-new" component={EnrollmentForm} />
          <Route path="/enrollment/success" component={EnrollmentSuccess} />
          <Route path="/enroll/elite" component={EliteEnrollment} />
          <Route path="/enroll/standard" component={StandardEnrollment} />
          <Route path="/enrollment/old" component={Enrollment} />
          <Route path="/teacher/apply-new" component={TeacherApplicationNew} />
          <Route path="/teacher/apply" component={TeacherApplication} />
          <Route path="/teacher/availability" component={TeacherAvailability} />
          <Route path="/terms" component={Terms} />
          <Route path="/privacy" component={Privacy} />
          <Route path="/admin/teachers" component={AdminTeachers} />
          <Route path="/admin/reports" component={AdminReportCustomization} />
          <Route path="/admin/teacher-performance" component={TeacherPerformanceDashboard} />
          <Route path="/super-admin/login" component={SuperAdminLogin} />
          <Route path="/super-admin/dashboard" component={SuperAdminDashboard} />
        <Route path={"/404"} component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <ImpersonationProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </ImpersonationProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;

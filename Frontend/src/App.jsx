// App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import EmailVerificationSent from "./pages/emailVerificationSent";
import VerifyEmail from "./pages/verifyEmail";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/resetPassword";
import PrivacyPolicy from "./pages/privacyPolicy";
import TermsConditions from "./pages/terms";

// User
import OnboardingPage from "./pages/onboarding";
import UserLayout from "./components/User/userLayout";
import Dashboard from "./pages/Users/Dashboard";
import Tasks from "./pages/Users/Tasks";
import Earnings from "./pages/Users/Earnings";
import UserProfile from "./pages/Users/Profile";
import CustomerSupport from "./pages/Users/customerSupport";

import PostCreationIntro from "./pages/Users/post-create/postCreationIntro";
import PostCreationWizard from "./pages/Users/post-create/PostCreationWizard";
import VotingTaskPage from "./pages/Users/voting-task/voting";
import RedditPostingTaskList from "./pages/Users/redit-posting/reditList";
import RedditPostingTaskPage from "./pages/Users/redit-posting/reditTask";
import CommentingTasksList from "./pages/Users/commenting-tasks/Commenting";
import CommentingTaskDetail from "./pages/Users/commenting-tasks/task";
import ModerationCategory from "./pages/Users/moderation/ModerationTask";
import ModerationTaskPage from "./pages/Users/moderation/taskDetails";
import ModerationTaskSubmission from "./pages/Users/moderation/submission";
import TaskHistory from "./pages/Users/taskHistory";

// Admin Routes
import AdminLayout from "./components/Admin/AdminLayout";
import AdminDashboard from "./pages/Admin/dashboard";
import UsersList from "./pages/Admin/UserManagement/users";
import UserDetails from "./pages/Admin/UserManagement/userDetails";
import TaskList from "./pages/Admin/Tasks/tasksList";
import AdminSubredditSync from "./pages/Admin/Tasks/subRedditSync";
import TaskDetails from "./pages/Admin/Tasks/taskDetails";
import TaskForm from "./pages/Admin/Tasks/taskForm";
import TaskSubmissions from "./pages/Admin/Tasks/taskSubmissions";
import TaskVoting from "./pages/Admin/Tasks/taskVoting";
import TaskPayouts from "./pages/Admin/Tasks/taskPayouts";
import AdminModeration from "./pages/Admin/Moderation";
import AdminPayments from "./pages/Admin/Payments";
import AdminAnalytics from "./pages/Admin/analytics";
import AdminSettings from "./pages/Admin/settings";

// Auth
import { AuthProvider } from "./contexts/authContext";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleBasedRoute from "./components/RoleBasedRoute";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/home" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/email-sent" element={<EmailVerificationSent />} />
          <Route path="/verify-email/:token" element={<VerifyEmail />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />
          <Route path="/signup" element={<SignUp />} />

          <Route path="/onboarding" element={<OnboardingPage />} />

          {/* Protected User Routes */}
          <Route
            path="/user"
            element={
              <ProtectedRoute>
                <RoleBasedRoute allowedRoles={["user"]}>
                  <UserLayout />
                </RoleBasedRoute>
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="tasks" element={<Tasks />} />
            <Route path="earning" element={<Earnings />} />
            <Route path="support" element={<CustomerSupport />} />
            <Route path="post-creation-intro" element={<PostCreationIntro />} />
            <Route path="post-creation" element={<PostCreationWizard />} />
            <Route path="voting" element={<VotingTaskPage />} />
            <Route path="reddit-posting" element={<RedditPostingTaskList />} />
            <Route
              path="reddit-posting/:id"
              element={<RedditPostingTaskPage />}
            />
            <Route path="commenting" element={<CommentingTasksList />} />
            <Route path="commenting/:id" element={<CommentingTaskDetail />} />
            <Route path="moderation" element={<ModerationCategory />} />
            <Route path="moderation/:id" element={<ModerationTaskPage />} />
            <Route
              path="moderation/:id/submission/:submissionId"
              element={<ModerationTaskSubmission />}
            />

            <Route path="history" element={<TaskHistory />} />
            <Route path="profile" element={<UserProfile />} />
          </Route>

          {/* Protected User Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <RoleBasedRoute allowedRoles={["admin"]}>
                  <AdminLayout />
                </RoleBasedRoute>
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="users" element={<UsersList />} />
            <Route path="users/:id" element={<UserDetails />} />
            <Route path="tasks" element={<TaskList />} />
            <Route path="tasks/:id" element={<TaskDetails />} />
            <Route path="tasks/create" element={<TaskForm />} />
            <Route path="tasks/:taskId/edit" element={<TaskForm />} />
            <Route path="tasks/subreddit" element={<AdminSubredditSync />} />
            <Route path="tasks/submissions" element={<TaskSubmissions />} />
            <Route path="tasks/voting" element={<TaskVoting />} />
            <Route path="tasks/payouts" element={<TaskPayouts />} />
            <Route path="moderation" element={<AdminModeration />} />
            <Route path="payments" element={<AdminPayments />} />
            <Route path="analytics" element={<AdminAnalytics />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

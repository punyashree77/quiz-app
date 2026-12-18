import { Routes, Route } from "react-router-dom";

// Public Pages
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import NotFound from "./Pages/NotFound";

// User Pages
import Dashboard from "./Pages/Dashboard";
import Quiz from "./Pages/Quiz";
import Result from "./Pages/Result";
import Leaderboard from "./Pages/Leaderboard";
import Profile from "./Pages/Profile";

// Admin Pages
import AdminDashboard from "./Pages/AdminDashboard";
import CreateQuiz from "./Pages/CreateQuiz";
import EditQuiz from "./Pages/EditQuiz";
import CreateQuestion from "./Pages/CreateQuestion";
import QuestionList from "./Pages/QuestionList";
import EditQuestion from "./Pages/EditQuestion";
import AdminAnalytics from "./Pages/AdminAnalytics";

// Route Protection
import AdminRoute from "./Components/AdminRoute";
import UserRoute from "./Components/UserRoute";

function App() {
  return (
    <Routes>

      {/* ================= Public Routes ================= */}

      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      {/* ================= User Routes ================= */}

      <Route
        path="/dashboard"
        element={
          <UserRoute>
            <Dashboard />
          </UserRoute>
        }
      />

      <Route
        path="/quiz/:id"
        element={
          <UserRoute>
            <Quiz />
          </UserRoute>
        }
      />

      <Route
        path="/result"
        element={
          <UserRoute>
            <Result />
          </UserRoute>
        }
      />

      <Route
        path="/leaderboard"
        element={
          <UserRoute>
            <Leaderboard />
          </UserRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <UserRoute>
            <Profile />
          </UserRoute>
        }
      />

      {/* ================= Admin Routes ================= */}

      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/create-quiz"
        element={
          <AdminRoute>
            <CreateQuiz />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/edit-quiz/:id"
        element={
          <AdminRoute>
            <EditQuiz />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/create-question"
        element={
          <AdminRoute>
            <CreateQuestion />
          </AdminRoute>
        }
      />

      <Route
  path="/admin/questions/:quizId"
  element={
    <AdminRoute>
      <QuestionList />
    </AdminRoute>
  }
/>

      <Route
        path="/admin/edit-question/:id"
        element={
          <AdminRoute>
            <EditQuestion />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/analytics"
        element={
          <AdminRoute>
            <AdminAnalytics />
          </AdminRoute>
        }
      />

      {/* ================= 404 Page ================= */}

      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default App;
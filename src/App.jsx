
import { lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Loader from "./components/Loader";

import { AuthProvider, useAuth } from "./context/AuthContext";
import { EventProvider } from "./context/EventContext";

// Lazy loading
const Home = lazy(() =>
  import("./pages/Pages").then(m => ({ default: m.Home }))
);

const AllEvents = lazy(() =>
  import("./pages/Pages").then(m => ({ default: m.AllEvents }))
);

const EventDetails = lazy(() =>
  import("./pages/Pages").then(m => ({ default: m.EventDetails }))
);

const StudentRegistration = lazy(() =>
  import("./pages/Pages").then(m => ({ default: m.StudentRegistration }))
);

const MyRegistrations = lazy(() =>
  import("./pages/Pages").then(m => ({ default: m.MyRegistrations }))
);

const StudentDashboard = lazy(() =>
  import("./pages/Pages").then(m => ({ default: m.StudentDashboard }))
);

const AdminDashboard = lazy(() =>
  import("./pages/Pages").then(m => ({ default: m.AdminDashboard }))
);

const ManageEvents = lazy(() =>
  import("./pages/Pages").then(m => ({ default: m.ManageEvents }))
);

const Login = lazy(() =>
  import("./pages/Pages").then(m => ({ default: m.Login }))
);

// Protected Route
const ProtectedRoute = ({ children, role }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
};

const AppContent = () => {
  return (
    <>
      <Navbar />

      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />

          <Route path="/events" element={<AllEvents />} />

          <Route path="/events/:id" element={<EventDetails />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute role="student">
                <StudentDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/register/:id"
            element={
              <ProtectedRoute role="student">
                <StudentRegistration />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-registrations"
            element={
              <ProtectedRoute role="student">
                <MyRegistrations />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/manage-events"
            element={
              <ProtectedRoute role="admin">
                <ManageEvents />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<h1 className="p-10 text-center">404 - Page Not Found</h1>} />
        </Routes>
      </Suspense>
    </>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <EventProvider>
          <AppContent />
        </EventProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loadMe } from "../redux/authSlice";
import LoginScreen from "../screens/auth/LoginScreen";
import SignupScreen from "../screens/auth/SignupScreen";
import ForgotPasswordScreen from "../screens/auth/ForgotPasswordScreen";
import StudentHomeScreen from "../screens/student/StudentHomeScreen";
import AttendanceScreen from "../screens/student/AttendanceScreen";
import CalendarScreen from "../screens/student/CalendarScreen";
import NotificationsScreen from "../screens/student/NotificationsScreen";
import InternshipScreen from "../screens/student/InternshipScreen";
import PlacementScreen from "../screens/student/PlacementScreen";
import ProfileScreen from "../screens/student/ProfileScreen";
import MarkAttendanceScreen from "../screens/faculty/MarkAttendanceScreen";
import StudentListScreen from "../screens/faculty/StudentListScreen";
import AttendanceReportScreen from "../screens/faculty/AttendanceReportScreen";
import ManageStudentsScreen from "../screens/admin/ManageStudentsScreen";
import ManageTeachersScreen from "../screens/admin/ManageTeachersScreen";
import AnalyticsDashboardScreen from "../screens/admin/AnalyticsDashboardScreen";

const studentRoutes = [
  { key: "home", label: "Dashboard", component: StudentHomeScreen },
  { key: "attendance", label: "Attendance", component: AttendanceScreen },
  { key: "calendar", label: "Calendar", component: CalendarScreen },
  { key: "notifications", label: "Notifications", component: NotificationsScreen },
  { key: "internships", label: "Internships", component: InternshipScreen },
  { key: "placements", label: "Placements", component: PlacementScreen },
  { key: "profile", label: "Profile", component: ProfileScreen }
];

const facultyRoutes = [
  { key: "mark", label: "Mark Attendance", component: MarkAttendanceScreen },
  { key: "students", label: "Students", component: StudentListScreen },
  { key: "reports", label: "Reports", component: AttendanceReportScreen },
  { key: "profile", label: "Profile", component: ProfileScreen }
];

const adminRoutes = [
  { key: "analytics", label: "Analytics", component: AnalyticsDashboardScreen },
  { key: "students", label: "Students", component: ManageStudentsScreen },
  { key: "teachers", label: "Teachers", component: ManageTeachersScreen },
  { key: "notifications", label: "Notifications", component: NotificationsScreen },
  { key: "calendar", label: "Calendar", component: CalendarScreen },
  { key: "profile", label: "Profile", component: ProfileScreen }
];

function AuthShell() {
  const [mode, setMode] = useState("login");
  const Screen = mode === "signup" ? SignupScreen : mode === "forgot" ? ForgotPasswordScreen : LoginScreen;

  return (
    <div className="auth-layout">
      <div className="auth-panel">
        <Screen setAuthMode={setMode} />
      </div>
      <aside className="auth-art">
        <h2>One campus dashboard for attendance, updates, and opportunities.</h2>
      </aside>
    </div>
  );
}

function DashboardShell({ user }) {
  const routes = useMemo(() => {
    if (user.role === "admin") return adminRoutes;
    if (user.role === "faculty") return facultyRoutes;
    return studentRoutes;
  }, [user.role]);
  const [activeKey, setActiveKey] = useState(routes[0].key);
  const activeRoute = routes.find((route) => route.key === activeKey) || routes[0];
  const ActiveScreen = activeRoute.component;

  useEffect(() => {
    setActiveKey(routes[0].key);
  }, [routes]);

  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <div className="brand">
          <h1 className="brand-title">E-Campus</h1>
          <p className="brand-subtitle">{user.name} · {user.role}</p>
        </div>
        <nav className="nav-list" aria-label="Main navigation">
          {routes.map((route) => (
            <button
              className={`nav-button ${activeRoute.key === route.key ? "active" : ""}`}
              key={route.key}
              onClick={() => setActiveKey(route.key)}
              type="button"
            >
              {route.label}
            </button>
          ))}
        </nav>
      </aside>
      <main className="content">
        <ActiveScreen navigate={setActiveKey} />
      </main>
    </div>
  );
}

export default function AppNavigator() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    dispatch(loadMe());
  }, [dispatch]);

  return (
    <div className="app-shell">
      {user ? <DashboardShell user={user} /> : <AuthShell />}
    </div>
  );
}

import { useState } from "react";
import { Landing } from "./components/Landing";
import { AuthScreen } from "./components/AuthScreen";
import { BuyerDashboard } from "./components/buyer/BuyerDashboard";
import { FarmerDashboard } from "./components/farmer/FarmerDashboard";
import { TransporterDashboard } from "./components/transporter/TransporterDashboard";
import { AdminDashboard } from "./components/admin/AdminDashboard";
import { Toaster } from "./components/ui/sonner";
import { UserRole } from "./types";

type Page = "landing" | "login" | "register" | "explore" | "dashboard";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("landing");
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [currentUser, setCurrentUser] = useState<{
    name: string;
    email: string;
    role: UserRole;
  } | null>(null);

  const handleNavigate = (page: Page) => {
    if (page === "login") {
      setAuthMode("login");
      setCurrentPage("login");
    } else if (page === "register") {
      setAuthMode("register");
      setCurrentPage("register");
    } else if (page === "explore") {
      // Navigate to buyer dashboard without auth for demo
      setCurrentUser({
        name: "Usuario Invitado",
        email: "guest@agroconnect.com",
        role: "buyer",
      });
      setCurrentPage("dashboard");
    } else {
      setCurrentPage(page);
    }
  };

  const handleAuthSuccess = (email: string, role: UserRole) => {
    // Mock user creation
    const name = email.split("@")[0];
    setCurrentUser({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      email,
      role,
    });
    setCurrentPage("dashboard");
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage("landing");
  };

  const renderDashboard = () => {
    if (!currentUser) return null;

    switch (currentUser.role) {
      case "buyer":
        return <BuyerDashboard user={currentUser} onLogout={handleLogout} />;
      case "farmer":
        return <FarmerDashboard user={currentUser} onLogout={handleLogout} />;
      case "transporter":
        return (
          <TransporterDashboard user={currentUser} onLogout={handleLogout} />
        );
      case "admin":
        return <AdminDashboard user={currentUser} onLogout={handleLogout} />;
      default:
        return null;
    }
  };

  return (
    <>
      {currentPage === "landing" && <Landing onNavigate={handleNavigate} />}
      
      {(currentPage === "login" || currentPage === "register") && (
        <AuthScreen
          mode={authMode}
          onBack={() => setCurrentPage("landing")}
          onSuccess={handleAuthSuccess}
        />
      )}

      {currentPage === "dashboard" && renderDashboard()}

      <Toaster />
    </>
  );
}

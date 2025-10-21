import { Header } from "./components/Header";
import { SideBar } from "./components/SideBar";
import { ChatView } from "./components/ChatView";
import { DocumentView } from "./components/DocumentView";
import { LoginPage } from "./pages/LoginPage";
import { SignupPage } from "./pages/SignupPage";
import { useState, useEffect } from "react";
import { isAuthenticated, getCurrentUser, logout } from "./utils/auth";

function App() {
  const [file, setFile] = useState(null);
  const [currentPage, setCurrentPage] = useState('login');
  const [user, setUser] = useState(null);

  // Check authentication on mount
  useEffect(() => {
    if (isAuthenticated()) {
      setUser(getCurrentUser());
      setCurrentPage('app');
    }
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setCurrentPage('app');
  };

  const handleSignupSuccess = (userData) => {
    setUser(userData);
    setCurrentPage('app');
  };

  const handleLogout = () => {
    logout();
    setUser(null);
    setCurrentPage('login');
    setFile(null);
  };

  // Show login page
  if (currentPage === 'login') {
    return (
      <LoginPage 
        onLoginSuccess={handleLoginSuccess}
        onSwitchToSignup={() => setCurrentPage('signup')}
      />
    );
  }

  // Show signup page
  if (currentPage === 'signup') {
    return (
      <SignupPage 
        onSignupSuccess={handleSignupSuccess}
        onSwitchToLogin={() => setCurrentPage('login')}
      />
    );
  }

  // Show main app after authentication
  return (
    <div className="flex flex-col h-screen">
      <Header user={user} onLogout={handleLogout} />
      <div className="flex flex-1 overflow-hidden">
        <SideBar file={file} setFile={setFile} />
        <ChatView />
        <DocumentView file={file} />
      </div>
    </div>
  );
}

export default App;
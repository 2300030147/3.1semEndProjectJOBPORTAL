import React, { useState } from 'react';
import {
  BrowserRouter as Router,
  Link,
  Routes,
  Route,
  useLocation,
  Navigate,
} from 'react-router-dom';
import './App.css';

// Pages & Components
import LoginPage from './component/LoginPage';
import RegistrationPage from './component/RegistrationPage';
import JobDashboard from './component/JobDashboard';
import AddJob from './component/AddJob';
import JobList from './component/JobList';
import Statistics from './component/Statistics';

// Backend API
const BASE_URL = "http://localhost:9091/api/v1/customer";

// Function to login
const loginCustomer = async (email, password) => {
  const response = await fetch(
    `${BASE_URL}/get?email=${email}&password=${password}`
  );
  if (!response.ok) throw new Error('Invalid email or password');
  return response.json();
};

function App() {
  const [user, setUser] = useState(null); // store user object

  // Handle login
  const handleLogin = async (loginData) => {
    try {
      const customer = await loginCustomer(loginData.email, loginData.password);
      setUser(customer);
    } catch (error) {
      alert(error.message);
    }
  };

  // Handle logout
  const handleLogout = () => {
    setUser(null);
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Login (default route) */}
          <Route
            path="/"
            element={
              !user ? (
                <LoginPage onLogin={handleLogin} />
              ) : (
                <Navigate to="/dashboard" replace />
              )
            }
          />

          {/* Registration */}
          <Route path="/register" element={<RegistrationPage />} />

          {/* Dashboard (Protected routes) */}
          <Route
            path="/dashboard"
            element={
              user ? (
                <JobDashboard user={user} onLogout={handleLogout} />
              ) : (
                <Navigate to="/" replace />
              )
            }
          >
            <Route index element={<div style={{ padding: 20 }}>Select a page</div>} />
            <Route path="add-job" element={<AddJob />} />
            <Route path="jobs" element={<JobList />} />
            <Route path="statistics" element={<Statistics />} />
          </Route>
        </Routes>

        {/* Show Register link only if not logged in */}
        <div>
          {!user && <AuthLink />}
        </div>
      </div>
    </Router>
  );
}

// Helper component for Register link
function AuthLink() {
  const location = useLocation();
  if (location.pathname !== '/register') {
    return (
      <p className="registration-link">
        Don&apos;t have an account?{' '}
        <Link to="/register">Click here to register</Link>
      </p>
    );
  }
  return null;
}

export default App;

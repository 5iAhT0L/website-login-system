import { useState, useEffect } from "react";
import "./App.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

import LoginForm from "./components/LoginForm.jsx";
import RegisterForm from "./components/RegisterForm";
import UserDashboard from "./components/UserDashboard.jsx";
import SocialButtons from "./components/SocialButton.jsx";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [users, setUsers] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);

  // Load users from localStorage
  useEffect(() => {
    const storedUsers = localStorage.getItem("users");
    if (storedUsers) setUsers(JSON.parse(storedUsers));

    const loggedInUser = localStorage.getItem("currentUser");
    if (loggedInUser) {
      setCurrentUser(JSON.parse(loggedInUser));
      setIsLoggedIn(true);
    }
  }, []);

  // Handle Register
  const handleRegister = (data) => {
    // cek email duplicate
    if (users.some((user) => user.email === data.email)) {
      alert("Email already exists!");
      return;
    }

    const newUser = { ...data };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    setRegistrationSuccess(true);
    setIsLogin(true); // langsung switch ke login
  };

  // Handle Login
  const handleLogin = (data) => {
    const user = users.find(
      (u) =>
        (u.email === data.emailOrUsername || u.fullName === data.emailOrUsername) &&
        u.password === data.password
    );

    if (user) {
      setIsLoggedIn(true);
      setCurrentUser(user);
      localStorage.setItem("currentUser", JSON.stringify(user));
      setRegistrationSuccess(false);
    } else {
      alert("Email/Username atau password salah!");
    }
  };

  // Handle Logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    localStorage.removeItem("currentUser");
  };

  if (isLoggedIn) {
    return <UserDashboard currentUser={currentUser} handleLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          {isLogin ? "Welcome Back!" : "Create Account"}
        </h1>
        <p className="text-center text-gray-600 mb-6">
          {isLogin
            ? "To keep connected with us please login with your personal info"
            : "Sign up to get started with our service"}
        </p>

        {registrationSuccess && (
          <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-4 rounded">
            <p>Registration successful! Please login with your credentials.</p>
          </div>
        )}

        {isLogin ? (
          <LoginForm onLoginSuccess={handleLogin} />
        ) : (
          <RegisterForm onRegisterSuccess={handleRegister} />
        )}

        <div className="text-center mb-6">
          <p className="text-gray-600">
            or use your {isLogin ? "social media" : "email"} for registration
          </p>
        </div>

        <SocialButtons />

        <div className="text-center">
          <p className="text-gray-600">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setRegistrationSuccess(false);
              }}
              className="text-blue-600 hover:text-blue-800 font-semibold transition duration-200 cursor-pointer"
            >
              {isLogin ? "Create Account" : "Sign In"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;

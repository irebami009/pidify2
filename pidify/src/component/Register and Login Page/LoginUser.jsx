import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../firebase/firebase";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { doc, getDoc } from "firebase/firestore";

const LoginUser = () => {
  const [userType, setUserType] = useState("student");
  const [adminKey, setAdminKey] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const ADMIN_SECRET = "Samytech99";

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (userType === "admin" && adminKey !== ADMIN_SECRET) {
      return toast.error("Invalid Admin Key. Access Denied.");
    }

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Fetch user info from Firestore
      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (!userDoc.exists()) {
        return toast.error("User data not found!");
      }

      const userData = userDoc.data();

      toast.success(`Welcome back, ${userData.fullname}!`);

      setTimeout(() => {
        if (userType === "student") {
          if (userData.faculty === "FPAS") navigate("/dashboard/fpas");
          else navigate("/dashboard/fsms");
        } else {
          navigate("/dashboard/admin");
        }
      }, 1500);
    } catch (error) {
      console.error(error);
      toast.error("Login failed: " + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-inter flex flex-col fade-up px-4 sm:px-6">
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="flex items-center justify-center py-8 sm:py-12 md:py-16">
        <div className="w-full max-w-md bg-white rounded-xl sm:rounded-2xl shadow-lg p-5 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-bold text-center mb-4 sm:mb-6">Log In to Your Account</h2>
          <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
            <div>
              <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5">Account Type</label>
              <select
                value={userType}
                onChange={(e) => setUserType(e.target.value)}
                className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#006666] focus:outline-none"
              >
                <option value="student">Student</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5">Email</label>
              <input
                type="email"
                placeholder="your@email.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#006666] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#006666] focus:outline-none pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-[#006666]"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {userType === "admin" && (
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5">Admin Access Key</label>
                <input
                  type="password"
                  placeholder="Enter admin key"
                  value={adminKey}
                  onChange={(e) => setAdminKey(e.target.value)}
                  required
                  className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-400 focus:outline-none"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 sm:py-3 bg-[#006666] text-white text-sm sm:text-base rounded-lg font-semibold hover:bg-[#005757] transition-colors duration-200 mt-4 sm:mt-6"
            >
              Log In
            </button>
          </form>

          <p className="text-center mt-4 text-xs sm:text-sm text-gray-600">
            Don&apos;t have an account?{" "}
            <a href="/register" className="text-[#006666] hover:underline font-semibold">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginUser;
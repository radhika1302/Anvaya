import { useState } from "react";
import { useNavigate, Link } from "react-router-dom"; // Import useNavigate
import { useAuthStore } from "../store/useAuthStore";
import { Eye, EyeOff, Loader2, Lock, Mail, MessageSquare } from "lucide-react";
import headerImg from "./header_img.png";

const LoginPage = () => {
  const navigate = useNavigate(); // Initialize navigate
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const { login, isLoggingIn } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    login(formData);
  };  

  return (
    <div className="h-screen grid lg:grid-cols-2">
      {/* Left Side - Form */}
      <div className="flex flex-col justify-center items-center p-6 sm:p-12 bg-amber-300">
        <div className="w-full max-w-md space-y-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="flex flex-col items-center gap-2 group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <MessageSquare className="w-6 h-6 text-primary" />
              </div>
              <h1 className="text-2xl font-bold mt-2">Welcome Back</h1>
              <p className="text-base-content/60">Sign in to your account</p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6 text-center">
            {/* Email Field */}
            <div className="relative flex items-center bg-amber-200 px-4 py-3 rounded-full">
              <Mail className="text-gray-600 w-5 h-5" />
              <input
                type="email"
                className="bg-transparent flex-1 outline-none border-none text-gray-800 placeholder-gray-600 px-3"
                placeholder="Email id"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            {/* Password Field */}
            <div className="relative flex items-center bg-amber-200 px-4 py-3 rounded-full">
              <Lock className="text-gray-600 w-5 h-5" />
              <input
                type={showPassword ? "text" : "password"}
                className="bg-transparent flex-1 outline-none border-none text-gray-800 placeholder-gray-600 px-3"
                placeholder="Password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? (
                  <EyeOff className="text-gray-600 w-5 h-5" />
                ) : (
                  <Eye className="text-gray-600 w-5 h-5" />
                )}
              </button>
            </div>

            {/* Forgot Password */}
            <p
              onClick={() => navigate("/forgot-password")} 
              className="mb-4 text-amber-50 cursor-pointer"
            >
              Forget Password?
            </p>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-yellow-400 text-black font-semibold py-3 rounded-full shadow-md"
              disabled={isLoggingIn}
            >
              {isLoggingIn ? <Loader2 className="h-5 w-5 animate-spin inline-block" /> : "Login"}
            </button>
          </form>

          <div className="text-center">
            <p className="text-base-content/60">
              Don&apos;t have an account?{" "}
              <Link to="/signup" className="link link-primary">
                Create account
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Information */}
      <div className="flex flex-col justify-center items-center bg-gray-100 p-10 text-center bg-gradient-to-r from-amber-300 to-amber-400">
        <img src={headerImg} alt="Anvaya Guidance" className="w-40 h-40 object-cover mb-4 rounded-full" />
        <h2 className="text-2xl font-bold mb-4">Welcome Back to ANVAYA!</h2>
        <p className="text-base text-gray-700 max-w-lg">
          Connect, learn, and grow with Anvaya! 🚀 Juniors can get guidance on internships, placements, academic
          programs, and personal growth. Whether you need career advice, study tips, or insights from someone who’s been
          in your shoes, Anvaya makes mentorship seamless and accessible.
        </p>
      </div>
    </div>
  );
};

export default LoginPage;

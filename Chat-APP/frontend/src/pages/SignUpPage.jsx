import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { Eye, EyeOff, Loader2, Lock, Mail, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import headerImg from "./header_img.png";

const SignUpPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const { signup, isSigningUp } = useAuthStore();
  const navigate = useNavigate();

  const validateForm = () => {
    if (!formData.fullName.trim()) return toast.error("Full name is required");
    if (!formData.email.trim()) return toast.error("Email is required");

    // Extract the first name (before any space)
    const firstName = formData.fullName.split(" ")[0];

    // Regular Expression for email validation
    const emailPattern = new RegExp(`^btbt[a-zA-Z]\\d{5}_${firstName}@banasthali\\.in$`);

    if (!emailPattern.test(formData.email)) {
      return toast.error(
        `Invalid email format. Expected: btbtX12345_${firstName}@banasthali.in`
      );
    }

    if (!formData.password) return toast.error("Password is required");
    if (formData.password.length < 6)
      return toast.error("Password must be at least 6 characters");

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const success = await signup(formData);
    if (success) navigate("/"); // ✅ Redirect on success
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side: Signup Form */}
      <div className="flex flex-col justify-center items-center p-6 sm:p-12 bg-amber-300">
        <div className="w-full max-w-md space-y-6">
          {/* Heading Section */}
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white">Create account</h1>
            <p className="text-white mt-2">Create your account</p>
          </div>

          {/* Signup Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-amber-200">
              <User className="text-gray-600" />
              <input
                type="text"
                className="bg-transparent flex-1 outline-none border-none text-gray-800 placeholder-gray-500"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
              />
            </div>

            {/* Email */}
            <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-amber-200">
              <Mail className="text-gray-600" />
              <input
                type="email"
                className="bg-transparent flex-1 outline-none border-none text-gray-800 placeholder-gray-500"
                placeholder="Email id (btbtX12345_First@banasthali.in)"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>

            {/* Password */}
            <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-amber-200">
              <Lock className="text-gray-600" />
              <input
                type={showPassword ? "text" : "password"}
                className="bg-transparent flex-1 outline-none border-none text-gray-800 placeholder-gray-500"
                placeholder="Password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="text-gray-600" />
                ) : (
                  <Eye className="text-gray-600" />
                )}
              </button>
            </div>

            {/* Verify Email */}
            <div className="text-left">
              <Link to="/verify-email" className="text-white text-sm font-semibold">
                Verify Email
              </Link>
            </div>

            {/* Signup Button */}
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-amber-400 text-orange-900 font-bold text-lg"
            >
              {isSigningUp ? <Loader2 className="animate-spin mx-auto" /> : "Sign Up"}
            </button>
          </form>

          {/* Already have an account? */}
          <p className="text-white mt-4">
            Already have an account?{" "}
            <Link to="/login" className="underline font-semibold">
              Login here
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side: Image & Content */}
      <div className="relative flex flex-col justify-center items-center bg-gradient-to-r from-amber-300 to-amber-400 p-10 text-center">
        {/* Image Positioned Above Content */}
        <img
          src={headerImg}
          alt="Anvaya Guidance"
          className="w-40 h-40 object-cover mb-6 rounded-full"
        />
        <h2 className="text-2xl font-bold mb-4">
          Start your journey with the right guidance!
        </h2>
        <p className="text-base text-gray-700 max-w-lg">
          Connect, learn, and grow with Anvaya! 🚀 Juniors can get guidance on
          internships, placements, academic programs, and personal growth.
          Whether you need career advice, study tips, or insights from someone
          who’s been in your shoes, Anvaya makes mentorship seamless and
          accessible.
        </p>
      </div>
    </div>
  );
};

export default SignUpPage;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail } from "lucide-react";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Send OTP request to backend
    try {
      const response = await fetch("http://localhost:5001/api/password/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();
      if (data.success) {
        navigate("/verify-otp", { state: { email } });
      } else {
        alert("Error sending OTP. Try again.");
      }
    } catch (error) {
      console.error("Error:", error);
    }

    setLoading(false);
  };

  return (
    <div className="h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-lg w-96 text-center">
        <h2 className="text-2xl font-bold mb-4">Forgot Password?</h2>
        <p className="text-gray-600 mb-4">Enter your email to receive an OTP</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative flex items-center bg-gray-200 px-4 py-3 rounded-full">
            <Mail className="text-gray-600 w-5 h-5" />
            <input
              type="email"
              className="bg-transparent flex-1 outline-none border-none text-gray-800 placeholder-gray-600 px-3"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-yellow-400 text-black font-semibold py-3 rounded-full shadow-md"
            disabled={loading}
          >
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;

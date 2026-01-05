import { useState } from "react";
import { Button, Input, message } from "antd";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import AuthSlider from "../components/AuthSlider";
import Slider1 from "../assets/Slider1.jpg";
import Slider2 from "../assets/Slider2.jpg";
import authService from "../services/authService";
import toast from "react-hot-toast";

const sliderData = [
  {
    image: Slider1,
    title: "Reset Your Password",
    description:
      "Forgot your password? No worries. Enter your email and we’ll send you a secure reset link instantly.",
  },
  {
    image: Slider2,
    title: "Secure & Simple",
    description:
      "We take security seriously. Your password reset is encrypted and protected at every step.",
  },
];

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      message.error("Please enter your email address");
      return;
    }

    try {
      setLoading(true);

      const response = await authService.forgotPassword(email);
      if (response?.data?.success) {
        setEmail("");
        toast.success("Password reset link sent to your email");
      } else {
        toast.error("Something went wrong");
      }
    } catch (err) {
      message.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex">
      {/* LEFT */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-8 py-12">
        <div className="w-full max-w-md">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Forgot Password
          </h1>

          <p className="text-gray-600 mb-10">
            Enter your registered email address and we’ll send you a link to
            reset your password.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-900 font-semibold mb-3">
                Email Address
              </label>
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="!h-12 !text-base !rounded-lg"
                prefix={<Mail className="w-4 h-4 text-gray-400 mr-2" />}
              />
            </div>

            <Button
              htmlType="submit"
              loading={loading}
              className="
                w-full
                !h-12
                !text-lg
                !font-semibold
                !bg-blue-500
                !border-blue-500
                !text-white
                !rounded-full
                hover:!bg-blue-600
              "
            >
              Send Reset Link
            </Button>
          </form>

          <p className="mt-8 text-center text-gray-600">
            Remembered your password?{" "}
            <Link
              to="/login"
              className="text-blue-500 hover:text-blue-600 font-semibold"
            >
              Back to Login
            </Link>
          </p>
        </div>
      </div>

      {/* RIGHT */}
      <div className="hidden lg:block w-1/2 h-screen p-6">
        <div className="h-full rounded-3xl overflow-hidden">
          <AuthSlider slides={sliderData} />
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Button, Input } from "antd";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Lock } from "lucide-react";
import AuthSlider from "../components/AuthSlider";
import Slider1 from "../assets/Slider1.jpg";
import Slider2 from "../assets/Slider2.jpg";
import authService from "../services/authService";
import toast from "react-hot-toast";

const sliderData = [
  {
    image: Slider1,
    title: "Create a New Password",
    description:
      "Choose a strong password to keep your Cloveo account secure.",
  },
  {
    image: Slider2,
    title: "Security Matters",
    description:
      "Your new password is encrypted and safely stored using industry best practices.",
  },
];

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!password || !confirmPassword) {
      toast.error("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      await authService.resetPassword(token, {
        password,
        confirmPassword,
      });

      toast.success("Password reset successfully");
      navigate("/login");
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Reset link is invalid or expired"
      );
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
            Reset Password
          </h1>

          <p className="text-gray-600 mb-10">
            Enter a new password for your account. Make sure it’s strong and
            secure.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-900 font-semibold mb-3">
                New Password
              </label>
              <Input.Password
                placeholder="Enter new password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="!h-12 !text-base !rounded-lg"
                prefix={<Lock className="w-4 h-4 text-gray-400 mr-2" />}
              />
            </div>

            <div>
              <label className="block text-gray-900 font-semibold mb-3">
                Confirm Password
              </label>
              <Input.Password
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="!h-12 !text-base !rounded-lg"
                prefix={<Lock className="w-4 h-4 text-gray-400 mr-2" />}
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
              Update Password
            </Button>
          </form>

          <p className="mt-8 text-center text-gray-600">
            Back to{" "}
            <Link
              to="/login"
              className="text-blue-500 hover:text-blue-600 font-semibold"
            >
              Login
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

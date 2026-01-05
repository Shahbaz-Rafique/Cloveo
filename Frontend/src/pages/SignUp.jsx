import { useState } from "react";
import { Button, Input, message } from "antd";
import { useNavigate, Link } from "react-router-dom";
import AuthSlider from "../components/AuthSlider";
import { Lock, Mail } from "lucide-react";
import Slider1 from "../assets/Slider1.jpg";
import Slider2 from "../assets/Slider2.jpg";
import authService from "../services/authService";
import toast from "react-hot-toast";

const sliderData = [
  {
    image: Slider1,
    title: "Be Part of the Cloveo Community",
    description:
      "Thousands of users already trust Cloveo to streamline their daily tasks. Join our growing network of professionals and experience seamless collaboration, instant insights, and real results.",
  },
  {
    image: Slider2,
    title: "Earn Real Money",
    description:
      "Join thousands of people earning money by completing simple online tasks. No experience needed. Start today and see your earnings grow.",
  },
];

export default function SignUp() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignUp = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const res = await authService.signup({ email, password });
      if (res.success) {
        navigate("/email-sent");
      } else {
        toast.error("Something went wrong");
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="h-screen bg-white flex overflow-hidden">
      {/* LEFT FORM */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-8">
        <div className="w-full max-w-md">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Sign Up</h1>

          <form onSubmit={handleSignUp} className="space-y-5">
            <div>
              <label className="block text-gray-900 font-semibold mb-2">
                Email
              </label>
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="!h-11 !rounded-lg"
                prefix={<Mail className="w-4 h-4 text-gray-400 mr-2" />}
              />
            </div>

            <div>
              <label className="block text-gray-900 font-semibold mb-2">
                Password
              </label>
              <Input.Password
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="!h-11 !rounded-lg"
                prefix={<Lock className="w-4 h-4 text-gray-400 mr-2" />}
              />
            </div>

            <div>
              <label className="block text-gray-900 font-semibold mb-2">
                Confirm Password
              </label>
              <Input.Password
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="!h-11 !rounded-lg"
                prefix={<Lock className="w-4 h-4 text-gray-400 mr-2" />}
              />
            </div>

            <Button
              htmlType="submit"
              loading={loading}
              className="w-full !h-11 !font-semibold !bg-blue-500 !border-blue-500 !text-white !rounded-full hover:!bg-blue-600"
            >
              Sign Up
            </Button>
          </form>

          {/* Divider */}
          <div className="my-6 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">
                Login with Others
              </span>
            </div>
          </div>

          <Button className="w-full !h-11 !border-gray-300 !rounded-full">
            Login with SSO
          </Button>

          <p className="mt-6 text-center text-gray-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-500 hover:text-blue-600 font-semibold"
            >
              Login
            </Link>
          </p>
        </div>
      </div>

      {/* RIGHT SLIDER */}
      <div className="hidden lg:block w-1/2 h-screen p-6">
        <div className="h-full rounded-3xl overflow-hidden">
          <AuthSlider slides={sliderData} />
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Button, Input, Checkbox, message } from "antd";
import { useNavigate, Link } from "react-router-dom";
import AuthSlider from "../components/AuthSlider";
import { Lock, Mail } from "lucide-react";
import Slider1 from "../assets/Slider1.jpg";
import Slider2 from "../assets/Slider2.jpg";
import { useAuth } from "../contexts/authContext";
import toast from "react-hot-toast";

const sliderData = [
  {
    image: Slider1,
    title: "Get Started — It's Fast & Free",
    description:
      "Signing up takes less than a minute. No credit card, no hassle. Just fill out a few quick details and step into a smarter, more efficient way to manage your projects.",
  },
  {
    image: Slider2,
    title: "Earn Real Money",
    description:
      "Join thousands of people earning money by completing simple online tasks. No experience needed. Start today and see your earnings grow.",
  },
];

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await login({ email, password });
      console.log(res);
      const { role, onboarding } = res.user;

      if (role === "admin") {
        navigate("/admin/dashboard");
        return;
      }

      if (!onboarding) {
        navigate("/onboarding");
      } else {
        navigate("/user/dashboard");
      }
    } catch (err) {
      console.error("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex">
      <div className="w-full lg:w-1/2 flex items-center justify-center px-8 py-12">
        <div className="w-full max-w-md">
          <h1 className="text-5xl font-bold text-gray-900 mb-12">Login</h1>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-gray-900 font-semibold mb-3">
                Email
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

            <div>
              <label className="block text-gray-900 font-semibold mb-3">
                Password
              </label>
              <Input.Password
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="!h-12 !text-base !rounded-lg"
                prefix={<Lock className="w-4 h-4 text-gray-400 mr-2" />}
              />
            </div>

            <div className="flex items-center justify-between">
              <Checkbox
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              >
                <span className="text-gray-700">Remember me</span>
              </Checkbox>
              <Link
                to="/forgot-password"
                className="text-blue-500 hover:text-blue-600 font-medium"
              >
                Forget Password
              </Link>
            </div>

            <Button
              htmlType="submit"
              loading={loading}
              className="w-full !h-12 !text-lg !font-semibold !bg-blue-500 !border-blue-500 !text-white !rounded-full hover:!bg-blue-600"
            >
              Login
            </Button>
          </form>

          <div className="my-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">
                  Login with Others
                </span>
              </div>
            </div>
          </div>

          <Button className="w-full !h-12 !text-base !font-semibold !border-gray-300 !text-gray-900 !rounded-full">
            Login with SSO
          </Button>

          <p className="mt-8 text-center text-gray-600">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-blue-500 hover:text-blue-600 font-semibold"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>

      <div className="hidden lg:block w-1/2 h-screen p-6">
        <div className="h-full rounded-3xl overflow-hidden">
          <AuthSlider slides={sliderData} />
        </div>
      </div>
    </div>
  );
}

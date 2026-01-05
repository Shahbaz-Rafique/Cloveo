import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import authService from "../services/authService";

export default function VerifyEmail() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [status, setStatus] = useState("loading");
  const [message, setMessage] = useState("");

  const hasVerified = useRef(false); // 🔒 guard

  useEffect(() => {
    if (!token || hasVerified.current) return;

    hasVerified.current = true;

    const verify = async () => {
      try {
        const res = await authService.verifyEmail(token);

        setMessage(res.message || "Email verified successfully");
        setStatus("success");

        toast.success("Email verified successfully");

        setTimeout(() => {
          navigate("/login");
        }, 3000);
      } catch (err) {
        const errorMsg =
          err?.response?.data?.message || "Verification failed";

        setMessage(errorMsg);
        setStatus("error");

        toast.error(errorMsg);
      }
    };

    verify();
  }, [token, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white border border-gray-200 rounded-lg p-8 text-center">
        <div className="flex justify-center mb-4">
          {status === "loading" && (
            <Loader2 className="w-10 h-10 text-gray-500 animate-spin" />
          )}
          {status === "success" && (
            <CheckCircle className="w-10 h-10 text-green-600" />
          )}
          {status === "error" && (
            <XCircle className="w-10 h-10 text-red-600" />
          )}
        </div>

        <h1 className="text-xl font-semibold text-gray-900 mb-2">
          {status === "loading" && "Verifying your email"}
          {status === "success" && "Email verified"}
          {status === "error" && "Verification failed"}
        </h1>

        <p className="text-sm text-gray-600 mb-6">
          {status === "loading"
            ? "Please wait while we verify your email address."
            : message}
        </p>

        {status === "success" && (
          <button
            onClick={() => navigate("/login")}
            className="px-4 py-2 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 rounded-md transition"
          >
            Continue to login
          </button>
        )}

        {status === "error" && (
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 rounded-md transition"
          >
            Back to home
          </button>
        )}
      </div>
    </div>
  );
}

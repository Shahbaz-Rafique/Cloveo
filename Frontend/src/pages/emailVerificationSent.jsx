import { MailCheck, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function EmailVerificationSent() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white border border-gray-200 rounded-lg p-8 text-center">
        <div className="flex justify-center mb-4">
          <MailCheck className="w-12 h-12 text-green-600" />
        </div>

        <h1 className="text-xl font-semibold text-gray-900 mb-2">
          Verification email sent
        </h1>

        <p className="text-sm text-gray-600 mb-6">
          We’ve sent a verification link to your email address.
          Please check your inbox and follow the instructions to complete
          your signup.
        </p>

        {/* Info */}
        <p className="text-xs text-gray-500 mb-8">
          If you don’t see the email, check your spam or junk folder.
        </p>
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#53a3ff] rounded-md transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>
      </div>
    </div>
  );
}

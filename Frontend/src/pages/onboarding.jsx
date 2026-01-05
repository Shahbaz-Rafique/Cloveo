import React, { useState, useEffect, useRef } from "react";
import {
  CheckCircleFilled,
  RightOutlined,
  TrophyOutlined,
  DollarOutlined,
  SafetyOutlined,
  CheckOutlined,
} from "@ant-design/icons";
import { Button, Checkbox, Progress } from "antd";
import logo from "../assets/Logo.webp";
import { useNavigate } from "react-router-dom";
import authService from "../services/authService";
import { useAuth } from "../contexts/authContext";
import toast from "react-hot-toast";

const OnboardingPage = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([false, false, false]);
  const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false);
  const [hasCheckedUnderstand, setHasCheckedUnderstand] = useState(false);
  const contentRef = useRef(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  const steps = [
    {
      title: "Welcome to Cloveo",
      subtitle: "Platform Overview",
      icon: <TrophyOutlined className="text-4xl" />,
      content: (
        <div className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-gray-800">
              What is Cloveo?
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Cloveo is a task-based platform where you earn real money by
              creating content, engaging with posts, and helping maintain
              community quality.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-gray-800">
              How Does It Work?
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-blue-600 font-semibold">1</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">
                    Complete Tasks
                  </h4>
                  <p className="text-gray-600">
                    Choose from various tasks that match your skills
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-blue-600 font-semibold">2</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">
                    Submit Quality Work
                  </h4>
                  <p className="text-gray-600">
                    Your submissions are reviewed for quality and accuracy
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-blue-600 font-semibold">3</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Earn Money</h4>
                  <p className="text-gray-600">
                    Get paid for approved, high-quality contributions
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-blue-800 font-medium">
              💡 Important: Quality matters more than speed. Focus on creating
              valuable content rather than rushing through tasks.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Earning Money on Cloveo",
      subtitle: "Task Types & Payment",
      icon: <DollarOutlined className="text-4xl" />,
      content: (
        <div className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-gray-800">
              How You Earn
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Each task you complete successfully earns you money. Your earnings
              depend on:
            </p>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start gap-2">
                <CheckOutlined className="text-green-600 mt-1" />
                <span>
                  <strong>Task approval:</strong> Your work must meet quality
                  standards
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckOutlined className="text-green-600 mt-1" />
                <span>
                  <strong>Accuracy:</strong> Especially important for voting and
                  moderation
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckOutlined className="text-green-600 mt-1" />
                <span>
                  <strong>Task complexity:</strong> More complex tasks pay more
                </span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-gray-800">
              Available Task Types
            </h3>

            <div className="space-y-3">
              <div className="border-l-4 border-blue-500 pl-4 py-2">
                <h4 className="font-semibold text-gray-800">Post Creation</h4>
                <p className="text-gray-600 text-sm">
                  Create engaging, original social media posts that could go
                  viral. Quality and creativity are key.
                </p>
              </div>

              <div className="border-l-4 border-green-500 pl-4 py-2">
                <h4 className="font-semibold text-gray-800">Voting</h4>
                <p className="text-gray-600 text-sm">
                  Evaluate content quality by voting on posts. Accurate voting
                  builds your reputation and unlocks higher-paying tasks.
                </p>
              </div>

              <div className="border-l-4 border-purple-500 pl-4 py-2">
                <h4 className="font-semibold text-gray-800">Reddit Posting</h4>
                <p className="text-gray-600 text-sm">
                  Share content on Reddit communities. Must follow subreddit
                  rules and provide value to the community.
                </p>
              </div>

              <div className="border-l-4 border-orange-500 pl-4 py-2">
                <h4 className="font-semibold text-gray-800">Commenting</h4>
                <p className="text-gray-600 text-sm">
                  Write thoughtful, engaging comments on posts. Generic or spam
                  comments will be rejected.
                </p>
              </div>

              <div className="border-l-4 border-red-500 pl-4 py-2">
                <h4 className="font-semibold text-gray-800">Moderation</h4>
                <p className="text-gray-600 text-sm">
                  <span className="inline-block bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded mb-1">
                    Unlocked Later
                  </span>
                  <br />
                  Review and moderate content. Available after building a strong
                  accuracy record.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <p className="text-amber-800 font-medium">
              ⚠️ Rejected submissions do not earn money. Focus on quality to
              maximize your earnings.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Quality Standards & Rules",
      subtitle: "Avoiding Warnings & Suspensions",
      icon: <SafetyOutlined className="text-4xl" />,
      content: (
        <div className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-gray-800">
              What "Viral-Worthy" Means
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Content should be engaging, original, and have the potential to
              resonate with audiences. It should:
            </p>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start gap-2">
                <CheckOutlined className="text-green-600 mt-1" />
                <span>Be authentic and relatable</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckOutlined className="text-green-600 mt-1" />
                <span>
                  Provide value (entertainment, information, or emotion)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckOutlined className="text-green-600 mt-1" />
                <span>Follow platform guidelines and community standards</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckOutlined className="text-green-600 mt-1" />
                <span>
                  Be free of spam, hate speech, or misleading information
                </span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-gray-800">
              Voting Accuracy
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Your voting accuracy is tracked. Consistently inaccurate voting
              affects your standing:
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-3 p-3 bg-red-50 rounded-lg">
                <span className="text-2xl">🔴</span>
                <div>
                  <p className="font-semibold text-gray-800">
                    Low Accuracy (Below 70%)
                  </p>
                  <p className="text-sm text-gray-600">
                    Warning issued, limited task access
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                <span className="text-2xl">🟡</span>
                <div>
                  <p className="font-semibold text-gray-800">
                    Repeated Low Accuracy
                  </p>
                  <p className="text-sm text-gray-600">
                    Temporary suspension from voting tasks
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <span className="text-2xl">🟢</span>
                <div>
                  <p className="font-semibold text-gray-800">
                    High Accuracy (Above 85%)
                  </p>
                  <p className="text-sm text-gray-600">
                    Unlock premium tasks and higher earnings
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-gray-800">
              Suspension System
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Repeated violations or extremely low-quality work will result in:
            </p>
            <ol className="space-y-2 text-gray-600 list-decimal list-inside">
              <li>
                <strong>First offense:</strong> Warning message and educational
                resources
              </li>
              <li>
                <strong>Second offense:</strong> Temporary restriction (24-72
                hours)
              </li>
              <li>
                <strong>Third offense:</strong> Extended suspension pending
                review
              </li>
              <li>
                <strong>Severe violations:</strong> Permanent account
                restriction
              </li>
            </ol>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800 font-medium">
              🚫 Zero Tolerance: Spam, plagiarism, hate speech, and manipulation
              attempts result in immediate suspension without warning.
            </p>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-green-800 font-medium">
              ✅ Success Tip: Take your time, read instructions carefully, and
              prioritize quality over quantity to build a strong reputation.
            </p>
          </div>
        </div>
      ),
    },
  ];

  useEffect(() => {
    setHasScrolledToBottom(false);
    setHasCheckedUnderstand(false);
  }, [currentStep]);

  useEffect(() => {
    const handleScroll = () => {
      if (contentRef.current) {
        const { scrollTop, scrollHeight, clientHeight } = contentRef.current;
        const isAtBottom = scrollTop + clientHeight >= scrollHeight - 10;
        if (isAtBottom) {
          setHasScrolledToBottom(true);
        }
      }
    };

    const currentRef = contentRef.current;
    if (currentRef) {
      currentRef.addEventListener("scroll", handleScroll);
      handleScroll();
    }

    return () => {
      if (currentRef) {
        currentRef.removeEventListener("scroll", handleScroll);
      }
    };
  }, [currentStep]);

  const handleContinue = () => {
    const newCompletedSteps = [...completedSteps];
    newCompletedSteps[currentStep] = true;
    setCompletedSteps(newCompletedSteps);

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleFinish();
    }
  };

  const handleFinish = async () => {
    try {
      await authService.onboarding(user.id);

      toast.success("Onboarding completed");

      const updatedUser = { ...user, onboarding: true };
      localStorage.setItem("user", JSON.stringify(updatedUser));

      navigate("/user/dashboard");
    } catch (err) {
      toast.error("Failed to complete onboarding");
    }
  };

  const canContinue = hasScrolledToBottom && hasCheckedUnderstand;
  const progressPercent = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center">
            <img src={logo} alt="Cloveo Logo" className="h-8 sm:h-10" />
          </div>
          <p className="text-gray-600">
            Complete this tutorial to unlock task access
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <Progress
            percent={progressPercent}
            strokeColor={{
              "0%": "#3b82f6",
              "100%": "#8b5cf6",
            }}
            showInfo={false}
            className="mb-2"
          />
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">
              Step {currentStep + 1} of {steps.length}
            </span>
            <div className="flex gap-2">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                    completedSteps[index]
                      ? "bg-green-500 text-white"
                      : index === currentStep
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {completedSteps[index] ? <CheckCircleFilled /> : index + 1}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content Card */}
        <div
          className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 overflow-hidden"
          style={{
            boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.15)",
          }}
        >
          {/* Step Header */}
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                {steps[currentStep].icon}
              </div>
              <div>
                <h2 className="text-2xl font-bold">
                  {steps[currentStep].title}
                </h2>
                <p className="text-blue-100">{steps[currentStep].subtitle}</p>
              </div>
            </div>
          </div>

          {/* Scrollable Content */}
          <div
            ref={contentRef}
            className="p-8 overflow-y-auto"
            style={{ maxHeight: "500px" }}
          >
            {steps[currentStep].content}
          </div>

          {/* Footer Actions */}
          <div className="p-6 bg-gray-50/50 backdrop-blur-sm border-t border-gray-200">
            <div className="mb-4">
              <Checkbox
                checked={hasCheckedUnderstand}
                onChange={(e) => setHasCheckedUnderstand(e.target.checked)}
                className="text-gray-700"
              >
                <span className="font-medium">
                  I have read and understand this section
                </span>
              </Checkbox>
            </div>

            {!hasScrolledToBottom && (
              <p className="text-sm text-amber-600 mb-4 flex items-center gap-2">
                Please scroll to the bottom to continue
              </p>
            )}

            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-500">
                {completedSteps.filter(Boolean).length} of {steps.length} steps
                completed
              </div>
              <Button
                type="primary"
                size="large"
                disabled={!canContinue}
                onClick={handleContinue}
                icon={
                  currentStep === steps.length - 1 ? (
                    <CheckCircleFilled />
                  ) : (
                    <RightOutlined />
                  )
                }
                className="px-8"
                style={{
                  background: canContinue
                    ? "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)"
                    : undefined,
                  border: "none",
                  height: "44px",
                }}
              >
                {currentStep === steps.length - 1
                  ? "Finish & Unlock Tasks"
                  : "Continue"}
              </Button>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-6 text-sm text-gray-500">
          <p>
            This onboarding is mandatory to ensure platform quality and user
            success
          </p>
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;

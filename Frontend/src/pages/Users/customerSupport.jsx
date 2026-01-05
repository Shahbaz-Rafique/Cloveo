import React, { useState } from "react";
import {
  Mail,
  MessageCircle,
  Clock,
  Send,
  ChevronDown,
  AlertTriangle,
} from "lucide-react";

const faqs = [
  {
    question: "Why was my post creation task rejected?",
    answer:
      "Post creation tasks are reviewed through our voting system. If your submission did not receive enough positive votes, it was marked as not engaging enough for the target subreddit.",
  },
  {
    question: "How does the voting system work?",
    answer:
      "Each post is shown to multiple users who must choose one of three options: Not Engaging, Engaging, or Very Engaging. Your payout depends on the final voting outcome.",
  },
  {
    question: "When will my earnings be credited?",
    answer:
      "Earnings are credited instantly once a task is approved. Withdrawals may take additional time depending on your payout method.",
  },
  {
    question: "Can my account be suspended?",
    answer:
      "Yes. Accounts may be temporarily or permanently suspended for spam submissions, incorrect voting behavior, or repeated violations of task rules.",
  },
  {
    question: "Can I appeal a rejection or suspension?",
    answer:
      "Yes. You may submit a support ticket under the Appeals category. Our team will review your case manually.",
  },
];

export default function CustomerSupport() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-10">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Support & Help</h1>
        <p className="text-gray-500 mt-1">
          Need help with tasks, voting, earnings, or account status? You’re in the
          right place.
        </p>
      </div>

      {/* Support Info Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border shadow-sm">
          <Mail className="text-indigo-600 mb-3" />
          <h3 className="font-semibold text-gray-900">Email Support</h3>
          <p className="text-sm text-gray-500 mt-1">
            For detailed issues or appeals
          </p>
          <p className="mt-3 font-medium text-indigo-600">
            support@cloveo.com
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border shadow-sm">
          <Clock className="text-yellow-600 mb-3" />
          <h3 className="font-semibold text-gray-900">Response Time</h3>
          <p className="text-sm text-gray-500 mt-1">
            Typical response window
          </p>
          <p className="mt-3 font-medium text-gray-900">
            24–48 business hours
          </p>
        </div>
      </div>

      {/* Important Notice */}
      <div className="bg-yellow-50 border border-yellow-200 p-5 rounded-2xl flex gap-3">
        <AlertTriangle className="text-yellow-600 mt-1" />
        <p className="text-sm text-yellow-800">
          Please note: Task rejections caused by community voting are not always
          reversible. Make sure you follow task instructions and review example
          posts before submitting.
        </p>
      </div>

      {/* Ticket Form */}
      <div className="bg-white p-6 rounded-2xl border shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Submit a Support Ticket
        </h2>

        <form className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Subject"
            className="border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <select className="border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500">
            <option>General Question</option>
            <option>Task Rejection</option>
            <option>Voting Issue</option>
            <option>Earnings / Withdrawal</option>
            <option>Account Suspension</option>
            <option>Appeal Decision</option>
          </select>

          <textarea
            rows="5"
            placeholder="Describe your issue in detail. Include task ID if applicable..."
            className="md:col-span-2 border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <button
            type="submit"
            className="md:col-span-2 flex items-center justify-center gap-2 bg-[#53a3ff] text-white py-2 rounded-xl hover:bg-indigo-700 transition"
          >
            <Send size={16} />
            Submit Ticket
          </button>
        </form>
      </div>

      {/* FAQ Section */}
      <div className="bg-white p-6 rounded-2xl border shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Frequently Asked Questions
        </h2>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border rounded-xl p-4 cursor-pointer"
              onClick={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
            >
              <div className="flex justify-between items-center">
                <p className="font-medium text-gray-900">{faq.question}</p>
                <ChevronDown
                  className={`transition ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </div>
              {openIndex === index && (
                <p className="text-sm text-gray-500 mt-2">{faq.answer}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

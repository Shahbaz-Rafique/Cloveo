import Icon1 from "../../assets/Icon1.png";
import Icon2 from "../../assets/Icon2.png";
import Icon3 from "../../assets/Icon3.png";
import Icon4 from "../../assets/Icon4.png";

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Sign Up & Verify",
      description: "Create your free Cloveo account.",
      icon: Icon4,
    },
    {
      number: "02",
      title: "Choose a Task",
      description: "Choose from posting, creating, or moderating.",
      icon: Icon3,
    },
    {
      number: "03",
      title: "Complete & Submit",
      description: "Follow instructions and complete the task.",
      icon: Icon1,
    },
    {
      number: "04",
      title: "Get Paid Instantly",
      description: "Earn instantly after approval.",
      icon: Icon2,
    },
  ];

  const layouts = [
    {
      numberPosition: "-top-8 -left-2",
      borderStyle: {
        border: "4px solid #60a5fa",
        borderBottomStyle: "dotted",
        borderLeftStyle: "dotted",
      },
    },
    {
      numberPosition: "-bottom-8 -left-2",
      borderStyle: {
        border: "4px solid #60a5fa",
        borderTopStyle: "dotted",
        borderLeftStyle: "dotted",
      },
    },
    {
      numberPosition: "-top-8 -left-2",
      borderStyle: {
        border: "4px solid #60a5fa",
        borderTopStyle: "dotted",
        borderRightStyle: "dotted",
      },
    },
    {
      numberPosition: "-bottom-8 -left-2",
      borderStyle: {
        border: "4px solid #60a5fa",
        borderBottomStyle: "dotted",
        borderRightStyle: "dotted",
      },
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Join Cloveo, pick a task that interests you, complete it as
            instructed, and get paid.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 lg:gap-10">
          {steps.map((step, index) => {
            const layout = layouts[index];

            return (
              <div
                key={index}
                className="relative pt-6 pb-6 lg:pt-10 lg:pb-10"
              >
                {/* Step Number — DESKTOP ONLY */}
                <div
                  className={`hidden lg:block absolute ${layout.numberPosition} text-5xl font-bold text-blue-400 z-20`}
                >
                  {step.number}
                </div>

                {/* Card */}
                <div
                  className="bg-white rounded-3xl shadow-sm hover:shadow-md transition-shadow min-h-[260px] lg:min-h-[280px]"
                  style={layout.borderStyle}
                >
                  {/* Inner Content */}
                  <div className="bg-[#f7f7f7] rounded-3xl p-6 m-3 min-h-[240px] lg:min-h-[256px] flex flex-col">
                    {/* Icon */}
                    <div className="w-16 h-16 mb-6 relative">
                      <img
                        src={step.icon}
                        alt=""
                        className="absolute inset-0 m-auto w-16 h-16 object-contain"
                      />
                    </div>

                    {/* Text */}
                    <div className="flex-grow">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

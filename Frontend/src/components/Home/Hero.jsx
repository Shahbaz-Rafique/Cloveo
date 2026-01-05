import herobg from "../../assets/herobg.png";
import hero from "../../assets/hero.png";

export default function Hero() {
  return (
    <section className="relative overflow-hidden mb">
      {/* Background Image - Reduced height */}
      <div
        className="relative"
        style={{ height: "600px" }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${herobg})`,
          }}
        >
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-blue-950 opacity-85"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 relative z-10">
          {/* Hero Content */}
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white mb-1 leading-[1.05] tracking-tight">
              Earn Real Money
            </h1>

            <div className="flex items-center justify-center mb-1">
              <span
                className="inline-block px-8 py-0.5 bg-[#53a3ff] text-white text-xl sm:text-2xl font-bold rounded-md shadow-lg leading-none"
                style={{ letterSpacing: "0.5em" }}
              >
                Completing Simple
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.05] tracking-tight">
              Online Tasks
            </h1>

            <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mt-3">
              Join thousands of people earning by designing memes, posting on
              Reddit, or moderating tasks — all from one simple dashboard.
            </p>
          </div>
        </div>
      </div>

      {/* Animated Background Stripe - Inclined with dotted borders */}
      <div
        className="relative h-12 overflow-hidden bg-[#53a3ff] z-10"
        style={{
          transform: "skewY(1.5deg)",
          transformOrigin: "top left",
          marginTop: "-100px",
        }}
      >
        {/* Top dotted border */}
        <div
          className="absolute top-0 left-0 right-0 h-0 border-t-2 border-white border-dotted"
          style={{ transform: "translateY(4px)" }}
        ></div>

        <div className="flex items-center h-full">
          <div className="animate-scroll flex whitespace-nowrap">
            <span className="text-black font-bold text-base mx-6">
              EARN MONEY
            </span>
            <span className="text-white font-bold text-base mx-6">●</span>
            <span className="text-black font-bold text-base mx-6">
              ONLINE TASKS
            </span>
            <span className="text-white font-bold text-base mx-6">●</span>
            <span className="text-black font-bold text-base mx-6">
              WORK FROM HOME
            </span>
            <span className="text-white font-bold text-base mx-6">●</span>
            <span className="text-black font-bold text-base mx-6">
              EARN MONEY
            </span>
            <span className="text-white font-bold text-base mx-6">●</span>
            <span className="text-black font-bold text-base mx-6">
              ONLINE TASKS
            </span>
            <span className="text-white font-bold text-base mx-6">●</span>
            <span className="text-black font-bold text-base mx-6">
              WORK FROM HOME
            </span>
            <span className="text-white font-bold text-base mx-6">●</span>
            <span className="text-black font-bold text-base mx-6">
              EARN MONEY
            </span>
            <span className="text-white font-bold text-base mx-6">●</span>
            <span className="text-black font-bold text-base mx-6">
              ONLINE TASKS
            </span>
            <span className="text-white font-bold text-base mx-6">●</span>
          </div>
        </div>

        {/* Bottom dotted border */}
        <div
          className="absolute bottom-0 left-0 right-0 h-0 border-b-2 border-white border-dotted"
          style={{ transform: "translateY(-4px)" }}
        ></div>
      </div>

      {/* White section below banner */}
      <div className="bg-white relative pt-20">
        {/* Laptop Image - Positioned to overlap banner and hero */}
        <div
          className="max-w-2xl mx-auto relative z-20 px-4 sm:px-6 lg:px-8"
          style={{ marginTop: "-280px" }}
        >
          <div className="relative">
            <div className="relative rounded-lg overflow-hidden">
              <img
                src={hero}
                alt="Person working on laptop"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
      `}</style>
    </section>
  );
}

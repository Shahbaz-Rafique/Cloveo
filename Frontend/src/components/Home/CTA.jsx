import { Row, Col, Button } from "antd";
import CTABG from "../../assets/ctabg.png";
import ctapic from "../../assets/ctaimage.png";

export default function CTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto relative">
        
        {/* CARD */}
        <div className="relative rounded-3xl h-[360px]">
          
          {/* BACKGROUND (SAME FOR ALL SCREENS) */}
          <div
            className="absolute inset-0 rounded-3xl overflow-hidden"
            style={{
              backgroundImage: `url(${CTABG})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />

          {/* CONTENT */}
          <div className="relative z-10 h-full px-6 md:px-10">
            <Row align="middle" className="h-full">
              
              {/* LEFT CONTENT */}
              <Col xs={24} md={14}>
                <div className="text-white text-center md:text-left">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4">
                    Ready To Start
                    <br />
                    Earning?
                  </h2>

                  <p className="text-base sm:text-lg opacity-90 mb-6">
                    Join Cloveo today and complete your first task in minutes.
                  </p>

                  <Button
                    size="large"
                    className="!bg-white !text-blue-600 !border-none !rounded-full !px-8 !h-12 font-semibold"
                  >
                    Create Account
                  </Button>
                </div>
              </Col>

              {/* RIGHT IMAGE (DESKTOP ONLY) */}
              <Col xs={24} md={10} className="relative h-full hidden md:block">
                <img
                  src={ctapic}
                  alt="User"
                  className="
                    absolute
                    bottom-0
                    right-0
                    h-[520px]
                    max-w-none
                    z-20
                  "
                />
              </Col>

            </Row>
          </div>
        </div>
      </div>
    </section>
  );
}

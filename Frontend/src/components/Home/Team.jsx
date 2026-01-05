import { Row, Col, Button } from "antd";
import team from "../../assets/team.webp";

export default function Team() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <Row gutter={[64, 32]} align="middle">
          <Col xs={24} md={12}>
            <div className="relative flex justify-center">
              <img
                src={team}
                alt="Team illustration"
                className="w-full max-w-lg"
              />
            </div>
          </Col>

          <Col xs={24} md={12}>
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Turn Your Free Time into{" "}
              <span className="text-blue-400">Real Income</span>
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Cloveo lets you earn money by completing simple online tasks
              anytime, anywhere. From creating posts to moderating content,
              every action counts — and every task pays.
            </p>
            <Button
              type="primary"
              size="large"
              className="!bg-blue-400 !border-blue-400 hover:!bg-blue-500 !rounded-full !px-10 !h-14 !text-base"
            >
              Start Task
            </Button>
          </Col>
        </Row>
      </div>
    </section>
  );
}

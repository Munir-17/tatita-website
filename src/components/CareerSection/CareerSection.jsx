import HandShakeImage from "../../utils/images/careercards/handshake.jpg";

import AboutCardLeft from "../AboutCardLeft/AboutCardLeft";

const CareerSection = () => {
  return (
    <div className="xl:py-16 2xl:py-20">
      <AboutCardLeft
        image={HandShakeImage}
        title="Start Your Career with Us"
        description="TATITA is looking for dedicated security personnel with Section 34a training and a successfully passed competency test. If you are interested, please send your application documents to info@TATITA.com. We offer a competitive salary that exceeds industry standards."
      />
    </div>
  );
};

export default CareerSection;

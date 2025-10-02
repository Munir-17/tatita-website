import About1 from "../../utils/images/aboutcards/about-2.jpg";
import About2 from "../../utils/images/aboutcards/about-3.jpg";

import AboutCardLeft from "../AboutCardLeft/AboutCardLeft";
import AboutCardRight from "../AboutCardRight/AboutCardRight";

const AboutUsSection = () => {
  return (
    <div className="flex justify-center ">
      <div className="lg:mt-14 ">
        <AboutCardLeft
          title={"Who are we?"}
          image={About1}
          description={
            "TATITA RISK & SECURITY SERVICES (PVT) LIMITED is a company registered in terms of the Companies Act (Chapter 24:03) under Registration Number 15523/2019. TATITA is in full compliance with all relevant statutory bodies such as the Ministry of Home Affairs under the Private Investigators and Security Guards Control Act (2:10), professionally indemnified and tax cleared. The company's purpose from inception is to offer robust security and risk management services as a way of facilitating growth of our clients by affording them the conducive environment to focus well on their core activities. The company was re-established and re-branded to the current state in 2019. Any additional information is available onrequest."
          }
        />
        <AboutCardRight
          title={"Our Vision"}
          image={About2}
          description={
            "To be a leading dynamic solution provider in the risk and security services industry by 2024. To shape the future of security and risk management by providing sustainable, robust and cost effective solutions to valuep reservation and property security challenges."
          }
        />
      </div>
    </div>
  );
};

export default AboutUsSection;

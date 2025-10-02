import AboutCardLeft from "../AboutCardLeft/AboutCardLeft";
import Footer from "../Footer/Footer";
import Header from "../Header/Header";
import HomeSection from "../HomeSection/HomeSection";
import ServicesSection from "../ServicesSection/ServicesSection";

import About1 from "../../utils/images/aboutcards/about-2.jpg";
import MapImage from "../../utils/images/map/map.jpg";
import UniqueSection from "../UniqueSection/UniqueSection";
import QuestionSection from "../QuestionSection/QuestionSection";
import AboutCardRight from "../AboutCardRight/AboutCardRight";
import CtaSection from "../CtaSection/CtaSection";
import { useEffect } from "react";

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="min-h-screen">
      <div className="home-page min-h-screen">
        <Header page="Home" />
        <HomeSection />
      </div>
      <AboutCardLeft
        title={"Who are we?"}
        image={About1}
        description={
          "TATITA RISK & SECURITY SERVICES (PVT) LIMITED is a company registered in terms of the Companies Act (Chapter 24:03) under Registration Number 15523/2019. TATITA is in full compliance with all relevant statutory bodies such as the Ministry of Home Affairs under the Private Investigators and Security Guards Control Act (2:10), professionally indemnified and tax cleared. The company's purpose from inception is to offer robust security and risk management services as a way of facilitating growth of our clients by affording them the conducive environment to focus well on their core activities. The company was re-established and re-branded to the current state in 2019. Any additional information is available onrequest."
        }
      />
      <UniqueSection />
      <ServicesSection />
      <QuestionSection />
      <AboutCardRight
        title={"Service Area"}
        image={MapImage}
        description={
          "In our Service Area section, we proudly present the extensive regions covered by our security services. Our commitment to protection extends across Zimbabwe, ensuring that individuals, residences, and businesses within this region benefit from our comprehensive security solutions. By strategically defining our service area, we aim to build a strong and responsive security network that allows for rapid and efficient protection for our valued clients. Explore the map to see how TATITA stands as a vigilant protector within these defined boundaries, providing safety where it matters most."
        }
      />

      <CtaSection />
      <Footer />
    </div>
  );
};

export default Home;

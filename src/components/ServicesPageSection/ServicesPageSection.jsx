import { Fade } from "react-awesome-reveal";
import Service1 from "../../utils/images/servicecards/service-1.jpg";
import Service2 from "../../utils/images/servicecards/service-2.jpg";
import Service3 from "../../utils/images/servicecards/service-3.jpg";
import Service4 from "../../utils/images/servicecards/service-4.jpg";
import Service5 from "../../utils/images/servicecards/service-5.jpg";
import Service6 from "../../utils/images/servicecards/service-6.jpg";
import Service7 from "../../utils/images/servicecards/service-7.jpg";
import ServicesCard from "../ServicesCard/ServicesCard";

const ServicesPageSection = () => {
  return (
    <div className="flex justify-center lg:pt-24">
      <div className="md:w-5/6 p-2 md:p-0">
        <Fade direction="left">
          <div>
            <p className="text-center text-3xl sm:text-5xl font-bold my-2">
              <span className="text-sky-700">Security</span>-Services
            </p>
            <p className="text-center text-lg sm:text-xl font-medium tracking-wide mb-10 p-5 sm:p-0">
              Welcome to TATITA, where security meets simplicity. Our commitment
              is clear: your safety. Our tailored solutions, supported by a
              dedicated team, ensure a shield around what matters most to you.
              Experience peace of mind with TATITA—here, security is not just a
              service; it is our mission.
            </p>
          </div>
        </Fade>
        <div className="flex justify-around flex-wrap overflow-auto gap-y-5 items-center py-5">
          <ServicesCard
            title={"Pysical Gaurding"}
            image={Service1}
            description="Guarding with precision and vigilance: Our security personnel at TATITA stand as unwavering sentinels dedicated to securing your premises and assets. Carefully trained and highly professional, our guards provide a visible deterrent against potential threats, ensuring a safe environment. Whether securing your business, residence, event, or construction site—our guarding service is your line of defense. Trust TATITA for robust guarding services that exceed expectations."
          />
          <ServicesCard
            title={"Reaction Services"}
            image={Service3}
            description="Responding with speed and accuracy: Our reaction teams at TATITA are always ready to act as your rapid line of defense. Highly trained and strategically deployed, our professionals respond immediately to alarms, emergencies, and potential threats, ensuring swift intervention and maximum protection. Whether safeguarding your business, residence, or event—our reaction service delivers peace of mind when it matters most. Trust TATITA for reliable, fast, and effective response solutions that go beyond expectations."
          />
          <ServicesCard
            title={"Security Risk Assesment"}
            image={Service4}
            description="Engage in proactive protection with our comprehensive risk assessment service. At TATITA, our highly skilled specialists analyze vulnerabilities, identify potential threats, and evaluate existing security measures to ensure a strong defense framework. Whether for residential, commercial, or event environments—our risk assessments are designed to prevent breaches and prepare for emerging risks. With a focus on foresight and prevention, our service plays a crucial role in building a resilient security strategy. Choose a smarter, proactive approach to safety with TATITA."
          />
          <ServicesCard
            title={"Electronic Security Solutions"}
            image={Service5}
            description="Our electronic security solutions are your reliable shield in a digital-driven world. At TATITA, we understand the evolving security challenges businesses and individuals face. Our comprehensive systems provide real-time surveillance, access control, and threat detection. With advanced technologies and expert integration, we ensure seamless protection of your assets and premises. Partner with us to strengthen your security infrastructure and focus on growth with complete peace of mind."
          />
          <ServicesCard
            title={"Private Investigation"}
            image={Service6}
            description="Enhance your peace of mind with our premium private investigation services. Our skilled and discreet investigators are not just information gatherers; they embody professionalism, confidentiality, and precision. Trained to provide a seamless blend of observation, analysis, and reporting, our investigators ensure that every detail is uncovered, every lead is pursued with integrity, and your interests are protected. Trust us to work on the front line, delivering the truth you need with the highest level of professionalism."
          />
          <ServicesCard
            title={"Security Training"}
            image={Service7}
            description="At TATITA, your preparedness comes first. Our specialized security training programs provide tailored learning solutions for individuals and organizations. Our experienced instructors work closely with you to deliver comprehensive training, from risk assessment to practical execution. Trust us to equip you with the skills and confidence needed to handle real-world security challenges effectively."
          />
        </div>
      </div>
    </div>
  );
};

export default ServicesPageSection;

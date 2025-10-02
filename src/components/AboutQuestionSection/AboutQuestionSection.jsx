import QuestionAccordion from "../QuestionAccordion/QuestionAccordion";
// import "./AboutQuestionSection.css";
const AboutQuestionSection = () => {
  return (
    <div className="flex justify-center flex-col items-center py-5">
      <div className="sm:w-5/6">
        <p className="text-center text-3xl md:text-4xl lg:text-5xl font-black">
          Any <span className="text-sky-700">Questions?</span>
        </p>
        <p className="text-center text-3xl md:text-4xl lg:text-5xl font-black">
          We have answers!
        </p>
      </div>
      <div className="my-5 mt-10 flex flex-col justify-center items-center ">
        <QuestionAccordion
          question="What security services do you offer?"
          answer="We offer a comprehensive range of security services, including surveillance, access control, alarm systems, and security personnel for both private and commercial needs."
        />
        <QuestionAccordion
          question="How can I request a security assessment for my property?"
          answer="Requesting a security assessment is easy. Use our contact form to request a consultation, and we will promptly schedule an assessment. Our team will then recommend tailored security solutions based on your unique requirements."
        />
        <QuestionAccordion
          question="What sets your security personnel apart?"
          answer="Our security personnel are distinguished by rigorous training, selection based on expertise, professionalism, and a strong commitment to our clients' safety. They are an integral part of our comprehensive security approach."
        />
        <QuestionAccordion
          question="Can I integrate existing security systems with your services?"
          answer="Absolutely. We specialize in seamlessly integrating our security solutions with your current systems, ensuring enhanced functionality and a cohesive security infrastructure tailored to your specific needs."
        />
        <QuestionAccordion
          question="Do you offer 24/7 monitoring services?"
          answer="Yes, our commitment to your safety extends around the clock. Our 24/7 monitoring services guarantee continuous protection with rapid responses to potential security incidents."
        />
        <QuestionAccordion
          question="How do you handle emergency situations?"
          answer="In emergencies, our team follows detailed response plans, acting swiftly and efficiently to manage the situation. We also work seamlessly with local authorities when necessary, ensuring a comprehensive emergency response."
        />
        <QuestionAccordion
          question="Can I customize security packages to my needs?"
          answer="Absolutely. We understand that each client has unique security requirements. Our team works closely with you to create personalized security packages that address your specific concerns and provide tailored solutions."
        />
        <QuestionAccordion
          question="In which areas do you offer security services?"
          answer="Our services extend across [list of areas/cities/regions you cover]. Feel free to contact us to inquire about availability at your specific location and discuss your security needs."
        />
        <QuestionAccordion
          question="How can I get in touch with your team for more information?"
          answer="Getting in touch is easy. You can reach us through our user-friendly contact form on the website, call our dedicated hotline, or visit our office during regular business hours. Our team is ready to assist with any inquiries or concerns."
        />
        <QuestionAccordion
          question="Do your services comply with industry standards?"
          answer="Yes, we take pride in adhering to the highest industry standards and regulations. Our security services are designed to meet or exceed the security requirements of relevant authorities, ensuring the utmost reliability and professionalism in all aspects of our offerings."
        />
      </div>
    </div>
  );
};

export default AboutQuestionSection;
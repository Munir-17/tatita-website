import QuestionAccordion from "../QuestionAccordion/QuestionAccordion";
import { Link } from "react-router-dom";

const QuestionSection = () => {
  return (
    <div className="flex justify-center">
      <div className="sm:w-5/6">
        <div className="flex flex-col justify-between items-center lg:flex-row pb-5 lg:pb-10 lg:pt-10">
          <div className="p-4 flex justify-center flex-col items-center lg:items-start">
            <p className="text-center lg:text-start text-4xl md:text-5xl font-black">
              Do you have <span className="text-sky-700">questions?</span>
            </p>
            <p className="text-center lg:text-start text-4xl md:text-5xl font-black">
              We have answers!
            </p>
            <p className="text-gray-900 text-center lg:text-start text-lg sm:text-xl mt-5">
              Can't find an answer here? Just send us a message for any inquiry.
            </p>
            <Link
              to="/contactus"
              className="btn btn-info text-white px-8 p-4 mt-8 text-lg"
            >
              Contact Us
            </Link>
          </div>
          <div className="lg:w-5/6 flex flex-col items-center">
            <QuestionAccordion
              question="What security services do you offer?"
              answer="Our comprehensive services include surveillance, access control, alarm systems, and specially trained security personnel. Whether for private or business needs, we provide tailored solutions for robust protection."
            />
            <QuestionAccordion
              question="Do you offer 24/7 monitoring services?"
              answer="Yes, our commitment to your safety extends around the clock. Our 24/7 monitoring services ensure continuous protection with quick responses to potential security incidents."
            />
            <QuestionAccordion
              question="What makes your security personnel special?"
              answer="Our security personnel stand out due to rigorous training, selection based on expertise, professionalism, and a strong commitment to our clients' safety. They are an integral part of our comprehensive security strategy."
            />
            <QuestionAccordion
              question="How do you handle emergency situations?"
              answer="In emergencies, our team follows detailed response plans, acting quickly and efficiently to manage the situation. We also coordinate seamlessly with local authorities when necessary to ensure a comprehensive emergency response."
            />
            <QuestionAccordion
              question="Do your services comply with industry standards?"
              answer="Yes, we take pride in adhering to the highest industry standards and regulations. Our security services are designed to meet or exceed the security requirements of relevant authorities, ensuring the utmost reliability and professionalism in all aspects of our offerings."
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionSection;

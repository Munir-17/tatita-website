import ContactUsForm from "../ContactUsForm/ContactUsForm";
import { FaPhone, FaEnvelope, FaWhatsapp } from "react-icons/fa";

const ContactUsSection = () => {
  return (
    <div className="flex justify-center lg:pt-40 lg:pb-20">
      <div className="px-3 sm:px-0 sm:w-5/6 flex flex-col lg:grid lg:grid-cols-2 lg:gap-2">
        <div className="col-span-1 flex flex-col justify-center mt-5 lg:mt-10 mb-10">
          <p className="text-4xl font-black text-sky-700 mb-5">
            Get in Touch with TATITA
          </p>
          <p className="text-lg ">
            Whether you have questions, need more information about our security
            services, or want to discuss a tailored solution for your specific
            requirements, we are here for you. Please use the contact form to
            reach out to us. Our dedicated team will respond to your inquiries
            promptly and provide you with the support you need. Thank you for
            considering TATITA for your security needs.
          </p>
          <br />
          <h3 className="text-2xl font-bold text-sky-700 mb-3">
            <div className="flex items-center gap-3 mb-2">
              <FaPhone size={20} /> 
              <a href="tel:+2630242721801">0242721801</a>
            </div>
            <div className="flex items-center gap-3 mb-2">
              <FaEnvelope size={20} />
              <a href="mailto:info@tatitasecurity.co.zw">info@tatitasecurity.co.zw</a>
            </div>
            <div className="flex items-center gap-3">
              <FaWhatsapp size={20} />
              <a href="https://wa.me/+263786864530">+263786864530</a>
            </div>
          </h3>
        </div>
        <ContactUsForm />
      </div>
    </div>
  );
};

export default ContactUsSection;

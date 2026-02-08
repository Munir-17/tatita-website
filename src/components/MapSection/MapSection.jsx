const MapSection = () => {
  return (
    <div className="flex justify-center lg:pt-16 lg:pb-12">
      <div className="px-3 sm:px-0 sm:w-5/6 flex flex-col lg:grid lg:grid-cols-2 lg:gap-4">
        <div className="col-span-1 flex flex-col justify-center mt-5 lg:mt-10 mb-10">
          <p className="text-4xl font-black text-sky-700 mb-5">Our Location</p>
          <p className="text-lg ">
            Our security company is strategically located in the heart of
            Harare, Zimbabwe. Our central location in a vibrant business
            district ensures quick response times and easy access to our
            services for clients in the entire region. Whether you need
            comprehensive security solutions for your business or are seeking
            personal protection services, our conveniently located headquarters
            serves as a hub for our operations. Visit us at our headquarters to
            discuss your security needs and find out how we can protect your
            assets and provide peace of mind.
          </p>
        </div>
        {/* <div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3798.3891674242554!2d31.07689707494534!3d-17.82038248314251!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1931bb2b2d61330b%3A0xc5b986b8dd3539ca!2s3%20Renfrew%20Rd%2C%20Harare!5e0!3m2!1sen!2szw!4v1770556333276!5m2!1sen!2szw"
            width="600" height="450" style="border:0;" allowfullscreen="true" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div> */}
        <div style={{ width: "100%", maxWidth: "100%", overflow: "hidden" }}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3798.3891674242554!2d31.07689707494534!3d-17.82038248314251!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1931bb2b2d61330b%3A0xc5b986b8dd3539ca!2s3%20Renfrew%20Rd%2C%20Harare!5e0!3m2!1sen!2szw!4v1770556333276!5m2!1sen!2szw"
            width="100%"
            height="450"
            style={{ border: 0, display: "block" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Map"
          />
        </div>

      </div>
    </div>
  );
};

export default MapSection;

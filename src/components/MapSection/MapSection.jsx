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
        <div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3798.4237322035046!2d31.07332037514893!3d-17.818760476052656!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1931a4d599a27adb%3A0x78d57cf69ec138da!2s30%20Midlothian%20Ave%2C%20Harare!5e0!3m2!1sen!2szw!4v1756052985385!5m2!1sen!2szw"
            className="rounded-lg shadow-lg w-full h-96"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default MapSection;

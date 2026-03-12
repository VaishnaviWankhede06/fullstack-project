import React from "react";

const ContactSection = () => {
  return (
    <section className="bg-[#FAF1E2] py-12 px-6" id="contact">
      <h2 className="text-3xl font-bold text-center mb-8 text-[#045366]">Contact Us</h2>

      <div className="flex flex-col md:flex-row gap-8 max-w-6xl mx-auto">
        {/* Left: Google Map */}
        <div className="w-full md:w-1/2 h-96">
          <iframe
            title="Institute Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.8264122480864!2d79.05086487380024!3d21.11948568465906!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c1c87101da25%3A0xe4d3cab7eb5fa93f!2sStudypoint%20Home%20Tutorials!5e0!3m2!1sen!2sin!4v1751624416445!5m2!1sen!2sin"
            width="100%"
            height="100%"
            allowFullScreen=""
            loading="lazy"
            className="rounded-xl shadow-lg"
          ></iframe>
        </div>

        {/* Right: Contact Details */}
        <div className="w-full md:w-1/2 space-y-6 text-[#045366] text-lg">
          <div className="hover:scale-[1.02] transition-all duration-300">
            <h4 className="font-bold text-lg mb-1">Address</h4>
            <p>
              SkillOrbit Training Institute,  <br />
              Shedegaon, Chimur, Chandrapur, Maharashtra - 442903
            </p>
          </div>

          <div className="hover:scale-[1.02] transition-all duration-300">
            <h4 className="font-bold text-xl mb-1">Phone</h4>
            <a href="tel:+919876543210" className="hover:underline">+91 98765 43210</a>
          </div>

          <div className="hover:scale-[1.02] transition-all duration-300">
            <h4 className="font-bold text-xl mb-1">WhatsApp</h4>
            <a
              href="https://wa.me/919876543210?text=Hello%20Shiksha%20Institute%2C%20I%20want%20to%20know%20about%20your%20courses."
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-600 hover:underline"
            >
              Chat with us on WhatsApp
            </a>
          </div>

          <div className="hover:scale-[1.02] transition-all duration-300">
            <h4 className="font-bold text-xl mb-1">Email</h4>
            <a href="mailto:info@shikshainstitute.com" className="hover:underline">
              info@skillorbit.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

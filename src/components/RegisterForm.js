"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Who Can Join The Courses At Dawley Institute Of Technology?",
    answer:
      "Anyone with a passion to learn technology skills can join our courses, including students and professionals.",
  },
  {
    question: "Are The Courses Certified?",
    answer: "Yes, all our courses are certified and recognized by the institute.",
  },
  {
    question: "Is There Any Admission Or Registration Fee?",
    answer:
      "No, there is no admission or registration fee for most courses.",
  },
  {
    question: "Do You Offer Online Classes?",
    answer: "Yes, we offer both online and on-campus classes.",
  },
  {
    question: "What Documents Do I Need For Admission?",
    answer:
      "You need a copy of your CNIC/B-Form and last qualification document.",
  },
];

export default function RegisterForm() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="max-w-7xl 2xl:max-w-360 mx-auto px-4 sm:px-6 md:px-8 lg:px-10 py-10 sm:py-14 lg:py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 xl:gap-16">
        {/* ================= LEFT FAQ ================= */}
        <div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#0B0D3B]">
            Frequently Asked Questions (FAQs)
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-gray-600 mt-2 max-w-xl">
            Helping You Make The Right Decision At Dawley Institute Of Technology
          </p>

          <div className="mt-5 sm:mt-6 md:mt-8 space-y-3 sm:space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border rounded-md bg-gray-50">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex justify-between items-start gap-4 p-3 sm:p-4 text-left font-semibold text-gray-800 text-sm sm:text-base"
                >
                  <span className="leading-relaxed">{faq.question}</span>
                  <span className="text-xl sm:text-2xl font-bold shrink-0">
                    {activeIndex === index ? "−" : "+"}
                  </span>
                </button>

                {activeIndex === index && (
                  <div className="px-3 sm:px-4 pb-4 text-gray-600 text-sm sm:text-base leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ================= RIGHT FORM ================= */}
        <div>
          <p className="text-red-600 font-semibold uppercase tracking-wide text-xs sm:text-sm">
            Talk To Us
          </p>

          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#0B0D3B] mt-1">
            How May We Help You!
          </h2>

          <form className="mt-5 sm:mt-6 md:mt-8 space-y-4 sm:space-y-5">
            {/* Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <input
                type="text"
                placeholder="First Name *"
                className="w-full border px-4 py-3 rounded-md text-sm sm:text-base focus:ring-2 focus:ring-blue-600 outline-none"
              />
              <input
                type="text"
                placeholder="Last Name *"
                className="w-full border px-4 py-3 rounded-md text-sm sm:text-base focus:ring-2 focus:ring-blue-600 outline-none"
              />
            </div>

            {/* Email & Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <input
                type="email"
                placeholder="Email *"
                className="w-full border px-4 py-3 rounded-md text-sm sm:text-base focus:ring-2 focus:ring-blue-600 outline-none"
              />
              <input
                type="tel"
                placeholder="Phone Number *"
                className="w-full border px-4 py-3 rounded-md text-sm sm:text-base focus:ring-2 focus:ring-blue-600 outline-none"
              />
            </div>

            {/* Select */}
            <select className="w-full border px-4 py-3 rounded-md text-sm sm:text-base focus:ring-2 focus:ring-blue-600 outline-none">
              <option>Select Courses *</option>
              <option>Web Development</option>
              <option>Graphic Design</option>
              <option>Digital Marketing</option>
              <option>Mobile App Development</option>
            </select>

            {/* Button */}
            <button
              type="submit"
              className="w-full sm:w-auto bg-red-600 text-white px-8 py-3 rounded-md font-semibold text-sm sm:text-base hover:bg-red-700 transition"
            >
              Submit Now
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
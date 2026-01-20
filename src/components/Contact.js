import React from 'react'
import Image from "next/image"

function Contact() {
  return (
    <>
      <section id="contact" className="w-full py-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">

            {/* Contact Form */}
            <div>
              <Image src="/DIT-Locations.jpg" alt="contact" height="100" width="700" />
            </div>

            {/* Google Map */}
            <div className="overflow-hidden shadow-xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3399.820830043989!2d74.322232!3d31.556531399999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190554447ee737%3A0xec6ca6aa98c73bc!2sDawley%20Institute%20of%20Technology%20(DIT)!5e0!3m2!1sen!2s!4v1763805696646!5m2!1sen!2s"
                width="100%"
                height="100%"
                className="w-full h-[378px] border-0"
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

    </>
  )
}

export default Contact

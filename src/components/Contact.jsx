import { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const text = `Hello Dhakal Krishi Farm,%0A
Name: ${name}%0A
Phone: ${phone}%0A
Message: ${message}`;

    window.open(
      `https://wa.me/9779847323550?text=${text}`,
      "_blank"
    );
  };

  return (
    <section id="Contact" className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-center text-green-800">
          Get in Touch
        </h2>
        <p className="mt-4 text-center text-gray-700 max-w-2xl mx-auto">
          Have questions about our farm products or want to place an order?
          Contact us anytime — we’re happy to help.
        </p>

        <div className="mt-16 grid md:grid-cols-2 gap-12">

          {/* Contact Info */}
          <div className="space-y-6">

            {/* Phone */}
            <div className="flex items-start gap-4 p-6 bg-green-50 rounded-xl">
              <Phone className="text-green-700 w-6 h-6 mt-1" />
              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  Phone
                </h3>
                <p className="text-gray-600">
                  9847323550
                </p>
              </div>
            </div>

            {/* WhatsApp (Clickable) */}
            <a
              href="https://wa.me/9779847323550?text=Hello%20Dhakal%20Krishi%20Farm%2C%20I%20would%20like%20to%20know%20more%20about%20your%20products."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 p-6 bg-green-50 rounded-xl
                         hover:bg-green-100 transition"
            >
              <MessageCircle className="text-green-700 w-6 h-6 mt-1" />
              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  WhatsApp
                </h3>
                <p className="text-gray-600">
                  Chat with us instantly for orders & inquiries
                </p>
              </div>
            </a>

            {/* Location */}
            <div className="flex items-start gap-4 p-6 bg-green-50 rounded-xl">
              <MapPin className="text-green-700 w-6 h-6 mt-1" />
              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  Location
                </h3>
                <p className="text-gray-600">
                  Mechinagar-1, Jhapa, Nepal
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4 p-6 bg-green-50 rounded-xl">
              <Mail className="text-green-700 w-6 h-6 mt-1" />
              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  Email
                </h3>
                <p className="text-gray-600">
                  dhakalkrishifarm1@gmail.com
                </p>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-green-50 p-8 rounded-xl space-y-6"
          >
            <div>
              <label className="block text-gray-700 font-medium">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Your name"
                className="mt-2 w-full rounded-lg border-gray-300
                           focus:border-green-600 focus:ring-green-600"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium">
                Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                placeholder="Your phone number"
                className="mt-2 w-full rounded-lg border-gray-300
                           focus:border-green-600 focus:ring-green-600"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium">
                Message
              </label>
              <textarea
                rows="4"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                placeholder="How can we help you?"
                className="mt-2 w-full rounded-lg border-gray-300
                           focus:border-green-600 focus:ring-green-600"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-700 text-white py-3 rounded-lg
                         hover:bg-green-600 transition font-medium"
            >
              Send Message via WhatsApp
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}
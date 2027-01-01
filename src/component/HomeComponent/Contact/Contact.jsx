"use client";

import { useState } from "react";
import { Mail,  MapPin, Send,Phone } from "lucide-react";
import { FaFacebook } from "react-icons/fa";
import { BsInstagram } from "react-icons/bs";
import { useLocale } from "@/Component/shared/locale-context";

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "+880 1234-567890",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@yourbrand.com",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "Gulshan Avenue, Dhaka 1212, Bangladesh",
  },
];

const Contact = () => {
  const { t } = useLocale();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // ekhane API call/email service bosabe
    console.log(formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "", message: "" });

    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section className="overflow-hidden bg-[#fbf8f5] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="animate-enter mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-[#a95f65]">
            {t("Get In Touch")}
          </span>
          <h2 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
            {t("Let's Plan Your Special Day")}
          </h2>
          <p className="mt-3 text-gray-500">
            {t("Have a question or ready to book? Reach out and we’ll get back to you soon.")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          {/* Left: Contact Info */}
          <div
            className="flex flex-col justify-between rounded-2xl bg-[#a95f65] p-8 text-white lg:col-span-2"
          >
            <div>
              <h3 className="text-xl font-semibold">{t("Contact Information")}</h3>
              <p className="mt-2 text-sm text-white/80">
                {t("Fill up the form or reach us directly through the details below.")}
              </p>

              <div className="mt-8 flex flex-col gap-6">
                {contactInfo.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20">
                        <Icon size={18} />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-wide text-white/70">
                          {t(item.label)}
                        </p>
                        <p className="text-sm font-medium">{item.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Social Icons */}
            <div className="mt-10 flex gap-4">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 transition-colors duration-300 hover:bg-white/30"
              >
                <BsInstagram size={18} />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 transition-colors duration-300 hover:bg-white/30"
              >
                <FaFacebook size={18} />
              </a>
            </div>
          </div>

          {/* Right: Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 rounded-2xl border border-[#eee5df] bg-white p-8 shadow-sm lg:col-span-3"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">
                  {t("Full Name")}
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder={t("Your name")}
                  className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition-colors duration-300 focus:border-[#a95f65]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">
                  {t("Phone Number")}
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="+880 1XXX-XXXXXX"
                  className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition-colors duration-300 focus:border-[#a95f65]"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-700">
                {t("Email Address")}
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                  className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition-colors duration-300 focus:border-[#a95f65]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-700">
                {t("Message")}
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder={t("Tell us about your event...")}
                  className="resize-none rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition-colors duration-300 focus:border-[#a95f65]"
              />
            </div>

            <button
              type="submit"
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#a95f65] px-6 py-3 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#914e55] active:translate-y-0"
            >
              <Send size={16} />
              {submitted ? t("Message Sent!") : t("Send Message")}
            </button>

            {submitted && (
              <p className="text-center text-sm font-medium text-green-600">
                {t("Thank you! We’ll get back to you soon.")}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

"use client";

import { useState } from "react";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import Button from "@/components/Button";
import { Input, Textarea, Select } from "@/components/FormFields";
import { siteConfig } from "@/data/site";

const serviceTypes = [
  { value: "residential-architecture", label: "Residential Architecture" },
  { value: "interior-design", label: "Interior Design" },
  { value: "real-estate-development", label: "Real Estate Development" },
  { value: "heritage-restoration", label: "Heritage Restoration" },
  { value: "consultation", label: "Design Consultation" },
  { value: "other", label: "Other" }
];

function CircleArrowIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8.5 12h7m0 0l-2.75-2.75M15.5 12l-2.75 2.75"
      />
    </svg>
  );
}

export default function ClientContact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    projectLocation: "",
    message: ""
  });
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState("idle");
  const [touched, setTouched] = useState({});

  const validateField = (name, value) => {
    switch (name) {
      case "name":
        return value.trim().length < 2 ? "Name must be at least 2 characters" : "";
      case "email":
        return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "Please enter a valid email address" : "";
      case "phone":
        return !/^[\+]?[0-9\s\-\(\)]{10,}$/.test(value) ? "Please enter a valid phone number" : "";
      case "serviceType":
        return !value ? "Please select a service type" : "";
      case "projectLocation":
        return value.trim().length < 3 ? "Please enter project location" : "";
      case "message":
        return value.trim().length < 20 ? "Message must be at least 20 characters" : "";
      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
    if (submitStatus === "error") {
      setSubmitStatus("idle");
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const prefillConsultation = (modeLabel) => {
    setFormData((prev) => ({
      ...prev,
      serviceType: "consultation",
      message: prev.message || `I would like to book a ${modeLabel} with the Aravalli Greens studio team.`
    }));
    setErrors((prev) => ({ ...prev, serviceType: "" }));
    document.getElementById("inquiry-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    setErrors(newErrors);
    setTouched(Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {}));

    if (Object.keys(newErrors).length > 0) {
      setSubmitStatus("error");
      return;
    }

    setSubmitStatus("loading");

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        serviceType: "",
        projectLocation: "",
        message: ""
      });
      setTouched({});
    } catch {
      setSubmitStatus("error");
    }
  };

  return (
    <>
      {/* 1. Studio Directory & Coordinates Card */}
      <section className="py-20 sm:py-24 lg:py-28 bg-white" aria-labelledby="contact-details-heading">
        <div className="container-main">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-6 space-y-8">
              <ScrollReveal immediate>
                <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500 mb-3">
                  <span className="w-8 h-px bg-stone-300" />
                  Studio Directory
                </span>
                <h2
                  id="contact-details-heading"
                  className="font-sans text-3xl sm:text-4xl font-semibold tracking-[-0.02em] leading-[1.12] text-stone-900 mb-8"
                >
                  Visit or Reach Our Studio
                </h2>

                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  <div className="p-6 bg-[#F7F6F4] border border-stone-200/80 hover:border-stone-300 transition-colors duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-[2px]">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400 mb-2">
                      Studio Address
                    </span>
                    <address className="not-italic text-sm font-medium text-stone-800 leading-relaxed">
                      {siteConfig.address.street}
                      <br />
                      {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.postalCode}
                      <br />
                      {siteConfig.address.country}
                    </address>
                  </div>

                  <div className="p-6 bg-[#F7F6F4] border border-stone-200/80 hover:border-stone-300 transition-colors duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-[2px]">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400 mb-2">
                      Studio Hours
                    </span>
                    <p className="text-sm font-medium text-stone-800 leading-relaxed">
                      {siteConfig.hours}
                    </p>
                    <p className="text-xs text-stone-500 mt-1">By scheduled appointment</p>
                  </div>

                  <div className="p-6 bg-[#F7F6F4] border border-stone-200/80 hover:border-stone-300 transition-colors duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-[2px]">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400 mb-2">
                      Phone
                    </span>
                    <a
                      href={`tel:${siteConfig.phone}`}
                      className="text-sm font-semibold text-stone-900 hover:text-terracotta-600 transition-colors duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    >
                      {siteConfig.phone}
                    </a>
                  </div>

                  <div className="p-6 bg-[#F7F6F4] border border-stone-200/80 hover:border-stone-300 transition-colors duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-[2px]">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400 mb-2">
                      Email
                    </span>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-sm font-semibold text-stone-900 hover:text-terracotta-600 transition-colors duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] break-all"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                <div className="bg-[#181615] text-white rounded-[2px] p-7 sm:p-8">
                  <h3 className="font-sans text-xl font-semibold text-white mb-2">
                    Book a Consultation
                  </h3>
                  <p className="text-sm text-stone-300 leading-relaxed mb-6">
                    Located in the heart of Hauz Khas Enclave, our studio welcomes both in-person
                    and virtual project briefings.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => prefillConsultation("studio visit")}
                      className="inline-flex items-center gap-2 bg-white hover:bg-stone-100 text-stone-950 font-semibold text-xs uppercase tracking-wider px-5 py-3 rounded-[2px] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                    >
                      Schedule Visit
                    </button>
                    <button
                      type="button"
                      onClick={() => prefillConsultation("virtual consultation")}
                      className="inline-flex items-center gap-2 border border-white/35 text-white hover:bg-white/10 font-semibold text-xs uppercase tracking-wider px-5 py-3 rounded-[2px] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                    >
                      Virtual Consultation
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Architectural Location Plate */}
            <div className="lg:col-span-6">
               <div className="bg-white rounded-[2px] p-7 sm:p-10 shadow-2xl">
                {submitStatus === "success" && (
                  <div className="mb-8 p-4 bg-emerald-50 border border-emerald-200 rounded-[2px] text-emerald-900" role="status">
                    <div className="flex gap-3">
                      <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <div>
                        <p className="font-semibold text-sm">Inquiry Submitted Successfully!</p>
                        <p className="text-xs mt-1">
                          Thank you for reaching out to Aravalli Greens Residence. Our team will
                          review your project details and contact you within 2 business days.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {submitStatus === "error" && Object.keys(errors).length > 0 && (
                  <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-[2px] text-red-800" role="alert">
                    <p className="font-semibold text-sm">Please complete all required fields.</p>
                    <p className="text-xs mt-1">
                      Review the highlighted form errors below before submitting your inquiry.
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="space-y-6" aria-label="Project inquiry form">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <Input
                      label="Full Name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.name ? errors.name : undefined}
                      required
                      placeholder="Your full name"
                    />
                    <Input
                      label="Email Address"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.email ? errors.email : undefined}
                      required
                      placeholder="you@example.com"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <Input
                      label="Phone Number"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.phone ? errors.phone : undefined}
                      required
                      placeholder="+91 98765 43210"
                    />
                    <Select
                      label="Service Type"
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.serviceType ? errors.serviceType : undefined}
                      required
                      options={serviceTypes}
                      placeholder="Select Service Type"
                    />
                  </div>

                  <Input
                    label="Project Location"
                    name="projectLocation"
                    value={formData.projectLocation}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.projectLocation ? errors.projectLocation : undefined}
                    required
                    placeholder="e.g., Vasant Vihar, New Delhi / Gurugram, Haryana"
                  />

                  <Textarea
                    label="Project Details"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.message ? errors.message : undefined}
                    required
                    placeholder="Briefly describe your project — site details, scope, timeline, budget range, and any specific requirements..."
                    rows={5}
                  />

                  <div className="flex justify-end">
                    <Button
                      type="submit"
                      size="lg"
                      loading={submitStatus === "loading"}
                      disabled={submitStatus === "loading"}
                      className="rounded-[2px] bg-[#2C241E] hover:bg-stone-900"
                    >
                      {submitStatus === "loading" ? "Sending..." : "Send Inquiry"}
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import Button from "@/components/Button";
import { Input, Textarea, Select } from "@/components/FormFields";
import { careerData } from "@/data/career";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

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

export default function ClientCareer() {
  const [activeTab, setActiveTab] = useState("culture");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    roleApplied: "",
    experience: "",
    portfolioUrl: "",
    coverNote: ""
  });
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState("idle");
  const [touched, setTouched] = useState({});

  const validateField = (name, value) => {
    switch (name) {
      case "fullName":
        return value.trim().length < 2 ? "Full name must be at least 2 characters" : "";
      case "email":
        return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "Please enter a valid email address" : "";
      case "phone":
        return !/^[\+]?[0-9\s\-\(\)]{10,}$/.test(value) ? "Please enter a valid phone number" : "";
      case "roleApplied":
        return !value ? "Please select a position" : "";
      case "experience":
        return value.trim().length < 2 ? "Please enter your years of experience" : "";
      case "portfolioUrl":
        return !/^https?:\/\/.+/.test(value) ? "Please enter a valid URL (including http:// or https://)" : "";
      case "coverNote":
        return value.trim().length < 20 ? "Cover note must be at least 20 characters" : "";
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

  const handleApplyForRole = (roleId) => {
    setFormData((prev) => ({ ...prev, roleApplied: roleId }));
    setErrors((prev) => ({ ...prev, roleApplied: "" }));
    setActiveTab("apply");
    setTimeout(() => {
      document.getElementById("career-tabs")?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  const scrollToRoles = () => {
    setActiveTab("positions");
    setTimeout(() => {
      document.getElementById("career-tabs")?.scrollIntoView({ behavior: "smooth" });
    }, 50);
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
        fullName: "",
        email: "",
        phone: "",
        roleApplied: "",
        experience: "",
        portfolioUrl: "",
        coverNote: ""
      });
      setTouched({});
    } catch {
      setSubmitStatus("error");
    }
  };

  const roleOptions =
    careerData.applicationFields
      .find((f) => f.name === "roleApplied")
      ?.options.filter((opt) => opt.value !== "") || [];

  return (
    <div className="bg-white text-stone-900">
      {/* 1. Full-Bleed Dark Editorial Hero Banner */}
      <section
        className="relative min-h-[76vh] lg:min-h-[82vh] flex flex-col justify-between overflow-hidden pt-28 pb-10 sm:pb-12 lg:pb-14 bg-[#181818]"
        aria-labelledby="career-hero-heading"
      >
        <Image
          src="/images/banners/studio-courtyard-banner.jpg"
          alt="Aravalli Greens studio workspace and courtyard pavilion"
          fill
          priority
          unoptimized
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#141414]/86 via-[#141414]/52 to-[#141414]/25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#141414]/78 via-transparent to-[#141414]/35"
          aria-hidden="true"
        />

        <div className="relative z-10 container-main pt-6 sm:pt-10 lg:pt-12">
          <ScrollReveal immediate className="max-w-2xl">
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/75 mb-5">
              <span className="w-8 h-px bg-white/40" />
              Join Our Studio · New Delhi
            </span>
            <h1
              id="career-hero-heading"
              className="font-sans text-4xl sm:text-6xl lg:text-[4.25rem] xl:text-[4.75rem] font-bold uppercase tracking-[-0.025em] leading-[1.0] text-white mb-6"
            >
              BUILD
              <br />
              CAREERS WITH
              <br />
              PURPOSE
            </h1>
            <p className="font-sans text-sm sm:text-base text-white/85 leading-relaxed max-w-lg mb-8">
              We&apos;re looking for thoughtful architects and interior designers to join our
              collaborative studio at Plot 18, Hauz Khas Enclave, New Delhi.
            </p>
            <button
              type="button"
              onClick={scrollToRoles}
              className="group inline-flex items-center gap-3 bg-white hover:bg-stone-100 text-stone-950 font-sans font-semibold text-sm px-6 py-4 rounded-[2px] shadow-lg transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-xl cursor-pointer"
            >
              <span>Explore Open Roles ({careerData.positions.length})</span>
              <CircleArrowIcon className="w-4 h-4 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
            </button>
          </ScrollReveal>
        </div>

        <div className="relative z-10 container-main pt-10 flex items-end justify-between gap-6">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/65">
            Architecture · Interiors · Research
          </span>
          <div className="font-sans text-[clamp(2.4rem,7.2vw,7.4rem)] font-bold uppercase tracking-[-0.02em] leading-[0.88] text-white select-none whitespace-nowrap">
            CAREERS
          </div>
        </div>
      </section>

      {/* 2. Architectural Tabbed Section */}
      <section id="career-tabs" className="py-20 sm:py-24 lg:py-28 bg-white" aria-labelledby="culture-heading">
        <div className="container-main">
          {/* Header + Tab Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 mb-12 border-b border-stone-200/80">
            <div>
              <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500 mb-3">
                <span className="w-8 h-px bg-stone-300" />
                Studio Practice
              </span>
              <h2
                id="culture-heading"
                className="font-sans text-3xl sm:text-4xl font-semibold tracking-[-0.02em] leading-[1.12] text-stone-900"
              >
                Culture, Openings &amp; Applications
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Career sections">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "culture"}
                aria-controls="panel-culture"
                id="tab-culture"
                onClick={() => setActiveTab("culture")}
                className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-[2px] transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-stone-900 focus:ring-offset-2 ${
                  activeTab === "culture"
                    ? "bg-[#2C241E] text-white"
                    : "bg-[#F7F6F4] text-stone-700 border border-stone-200 hover:border-stone-400"
                }`}
              >
                Our Culture
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "positions"}
                aria-controls="panel-positions"
                id="tab-positions"
                onClick={() => setActiveTab("positions")}
                className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-[2px] transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-stone-900 focus:ring-offset-2 ${
                  activeTab === "positions"
                    ? "bg-[#2C241E] text-white"
                    : "bg-[#F7F6F4] text-stone-700 border border-stone-200 hover:border-stone-400"
                }`}
              >
                Open Positions ({careerData.positions.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "apply"}
                aria-controls="panel-apply"
                id="tab-apply"
                onClick={() => setActiveTab("apply")}
                className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-[2px] transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-stone-900 focus:ring-offset-2 ${
                  activeTab === "apply"
                    ? "bg-[#2C241E] text-white"
                    : "bg-[#F7F6F4] text-stone-700 border border-stone-200 hover:border-stone-400"
                }`}
              >
                Apply Now
              </button>
            </div>
          </div>

          {activeTab === "culture" && (
            <div id="panel-culture" role="tabpanel" aria-labelledby="tab-culture">
              <ScrollReveal immediate>
                <div className="grid lg:grid-cols-12 gap-12 items-start">
                  <div className="lg:col-span-7 space-y-8">
                    <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
                      {careerData.culture.description}
                    </p>
                    <div className="grid sm:grid-cols-2 gap-5">
                      {careerData.culture.values.map((value, index) => (
                        <div
                          key={value.title}
                          className="p-6 bg-[#F7F6F4] border border-stone-200/80 rounded-[2px] flex flex-col justify-between"
                        >
                          <span className="font-sans text-2xl font-bold text-stone-300 mb-4 block">
                            0{index + 1}
                          </span>
                          <div>
                            <h3 className="font-sans text-base font-semibold text-stone-900 mb-2">
                              {value.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                              {value.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-[#F7F6F4] border border-stone-200/80 rounded-[2px] p-8 lg:sticky lg:top-28">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-500 mb-2">
                      Studio Environment
                    </span>
                    <h3 className="font-sans text-2xl font-semibold text-stone-900 mb-6">
                      Benefits &amp; Perks
                    </h3>
                    <ul className="space-y-4" role="list">
                      {careerData.culture.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-start gap-3 text-sm text-stone-700">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#2C241E] flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 pt-6 border-t border-stone-200/80">
                      <button
                        type="button"
                        onClick={scrollToRoles}
                        className="group inline-flex w-full items-center justify-center gap-3 bg-[#2C241E] hover:bg-stone-900 text-white text-xs font-semibold uppercase tracking-wider px-6 py-3.5 rounded-[2px] transition-colors cursor-pointer"
                      >
                        <span>View Open Roles</span>
                        <CircleArrowIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          )}

          {activeTab === "positions" && (
            <div id="panel-positions" role="tabpanel" aria-labelledby="tab-positions">
              <div className="space-y-6">
                {careerData.positions.map((position, index) => (
                  <ScrollReveal key={position.id} delay={index * 60}>
                    <div className="bg-white border border-stone-200/85 rounded-[2px] p-7 lg:p-9 hover:border-stone-400 hover:-translate-y-1 hover:shadow-lg transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                        <div className="flex flex-wrap gap-2">
                          <span className="px-3 py-1 bg-[#2C241E] text-white text-[11px] font-semibold uppercase tracking-wider rounded-[2px]">
                            {position.type}
                          </span>
                          <span className="px-3 py-1 bg-[#F7F6F4] border border-stone-200 text-stone-700 text-[11px] font-medium rounded-[2px]">
                            {position.experience}
                          </span>
                          <span className="px-3 py-1 bg-[#F7F6F4] border border-stone-200 text-stone-700 text-[11px] font-medium rounded-[2px]">
                            {position.location}
                          </span>
                        </div>
                        <span className="font-sans text-2xl font-bold text-stone-200 select-none">
                          0{index + 1}
                        </span>
                      </div>

                      <h3 className="font-sans text-2xl font-semibold text-stone-900 mb-3">
                        {position.title}
                      </h3>
                      <p className="text-sm sm:text-base text-stone-600 leading-relaxed mb-7">
                        {position.description}
                      </p>

                      <div className="grid sm:grid-cols-2 gap-8 mb-7">
                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-widest text-stone-500 mb-3">
                            Key Responsibilities
                          </h4>
                          <ul className="space-y-2.5" role="list">
                            {position.responsibilities.map((resp, i) => (
                              <li key={i} className="text-sm text-stone-600 flex items-start gap-2.5">
                                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-stone-800 flex-shrink-0" />
                                <span>{resp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-widest text-stone-500 mb-3">
                            Requirements
                          </h4>
                          <ul className="space-y-2.5" role="list">
                            {position.requirements.map((req, i) => (
                              <li key={i} className="text-sm text-stone-600 flex items-start gap-2.5">
                                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-stone-400 flex-shrink-0" />
                                <span>{req}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-stone-200/80">
                        <p className="text-xs text-stone-500">
                          Posted: {formatDate(position.postedDate)}
                        </p>
                        <button
                          type="button"
                          onClick={() => handleApplyForRole(position.id)}
                          className="group inline-flex items-center gap-3 bg-[#2C241E] hover:bg-stone-900 text-white text-xs font-semibold uppercase tracking-wider px-6 py-3.5 rounded-[2px] transition-colors cursor-pointer"
                        >
                          <span>Apply for This Role</span>
                          <CircleArrowIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          )}

          {activeTab === "apply" && (
            <div id="panel-apply" role="tabpanel" aria-labelledby="tab-apply">
              <ScrollReveal immediate>
                <div className="grid lg:grid-cols-12 gap-10 items-start">
                  <div className="lg:col-span-4 bg-[#F7F6F4] border border-stone-200/80 rounded-[2px] p-7 sm:p-8 space-y-4">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-500 block">
                      Application Guide
                    </span>
                    <h3 className="font-sans text-2xl font-semibold text-stone-900">
                      Career Application
                    </h3>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      Share your CV, curated architectural portfolio link, and a concise note on how
                      your craft aligns with Aravalli Greens Residence. We respond within 2 weeks.
                    </p>
                  </div>

                  <div className="lg:col-span-8 bg-white border border-stone-200/85 rounded-[2px] p-7 sm:p-9">
                    {submitStatus === "success" && (
                      <div className="mb-8 p-4 bg-emerald-50 border border-emerald-200 rounded-[2px] text-emerald-900" role="status">
                        <div className="flex gap-3">
                          <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <div>
                            <p className="font-semibold text-sm">Application Submitted Successfully!</p>
                            <p className="text-xs mt-1">
                              Thank you for applying to Aravalli Greens Residence. Our studio team
                              will review your portfolio and respond within 2 weeks.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {submitStatus === "error" && Object.keys(errors).length > 0 && (
                      <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-[2px] text-red-800" role="alert">
                        <p className="font-semibold text-sm">Please review the highlighted fields below.</p>
                        <p className="text-xs mt-1">
                          Complete all required fields before submitting your application.
                        </p>
                      </div>
                    )}

                    <form onSubmit={handleSubmit} noValidate className="space-y-6" aria-label="Career application form">
                      <div className="grid sm:grid-cols-2 gap-6">
                        <Input
                          label="Full Name"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={touched.fullName ? errors.fullName : undefined}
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
                          label="Role Applied For"
                          name="roleApplied"
                          value={formData.roleApplied}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={touched.roleApplied ? errors.roleApplied : undefined}
                          required
                          options={roleOptions}
                          placeholder="Select a position"
                        />
                      </div>

                      <Input
                        label="Years of Experience"
                        name="experience"
                        value={formData.experience}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.experience ? errors.experience : undefined}
                        required
                        placeholder="e.g., 3 years in residential interiors"
                      />

                      <Input
                        label="Portfolio / Resume URL"
                        type="url"
                        name="portfolioUrl"
                        value={formData.portfolioUrl}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.portfolioUrl ? errors.portfolioUrl : undefined}
                        required
                        placeholder="https://your-portfolio.com or Google Drive link"
                      />

                      <Textarea
                        label="Cover Note"
                        name="coverNote"
                        value={formData.coverNote}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.coverNote ? errors.coverNote : undefined}
                        required
                        placeholder="Tell us why you're a great fit for Aravalli Greens..."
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
                          {submitStatus === "loading" ? "Submitting..." : "Submit Application"}
                        </Button>
                      </div>
                    </form>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          )}
        </div>
      </section>

      {/* 3. Full-Bleed CTA Banner */}
      <section
        className="relative py-24 sm:py-32 overflow-hidden bg-[#261F1A]"
        aria-labelledby="career-cta-heading"
      >
        <Image
          src="/images/banners/hero-aravalli-banner.jpg"
          alt="Aravalli Greens Residence studio architecture"
          fill
          unoptimized
          className="object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-[#1F1915]/70" aria-hidden="true" />

        <div className="relative z-10 container-main text-center">
          <ScrollReveal className="max-w-xl mx-auto">
            <h2
              id="career-cta-heading"
              className="font-sans text-3xl sm:text-5xl font-semibold tracking-[-0.02em] leading-[1.1] text-white mb-4"
            >
              Have Questions About a Role?
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-8">
              Reach out to our Hauz Khas Enclave studio directly or send an open portfolio for
              upcoming residential and interior collaborations.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 bg-white hover:bg-stone-100 text-stone-950 font-semibold text-xs sm:text-sm px-7 py-4 rounded-[2px] shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>Contact Studio</span>
              <CircleArrowIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}

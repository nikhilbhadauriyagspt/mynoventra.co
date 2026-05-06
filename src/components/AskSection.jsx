import { Mail, ArrowRight, CheckCircle2, MessageSquare } from "lucide-react";
import { useState } from "react";
import { CONTACT_API_URL } from "../config";

const AskSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    const payload = {
      first_name: data.firstName,
      last_name: data.lastName,
      email: data.email,
      category: data.category,
      message: data.message,
      site_origin: "charmingtutor.co",
    };

    try {
      const response = await fetch(CONTACT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok && (result.status === "success" || result.success)) {
        setIsSuccess(true);
        e.target.reset();
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        alert("Submission failed. Please try again.");
      }
    } catch (error) {
      console.error("Submission Error:", error);
      alert("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="ask" className="bg-white  font-['Poppins'] overflow-hidden">
      {/* Toast */}
      <div
        className={`fixed bottom-8 right-8 z-[100] transition-all duration-500 ${
          isSuccess
            ? "translate-y-0 opacity-100"
            : "translate-y-12 opacity-0 pointer-events-none"
        }`}
      >
        <div className="bg-white border border-[#e5e7eb] text-[#111] px-6 py-5 rounded-[16px] shadow-2xl flex items-center gap-4">
          <div className="w-11 h-11 rounded-full bg-[#1565C0] flex items-center justify-center text-white">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <p className="text-sm font-bold">Question Received</p>
            <p className="text-xs text-[#5f6470]">
              Thank you for sharing your topic.
            </p>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="relative bg-white py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.35] bg-[linear-gradient(to_right,#dbeafe_1px,transparent_1px),linear-gradient(to_bottom,#dbeafe_1px,transparent_1px)] bg-[size:28px_28px]" />

        <div className="relative z-10 max-w-[1100px] mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-5 py-3 bg-[#1565C0] text-white rounded-[4px] text-[16px] font-medium mb-7">
            <MessageSquare size={18} />
            Driver Learning Questions
          </span>

          <h1 className="text-[42px] md:text-[62px] font-extrabold text-[#111] leading-tight mb-6">
            Ask About{" "}
            <span className="relative inline-block text-[#ff951c]">
              Driver Topics
              <span className="absolute left-0 right-0 -bottom-2 h-[5px] bg-[#ff951c] rounded-full rotate-[-2deg]" />
            </span>
          </h1>

          <p className="text-[#5f6470] text-[16px] md:text-[18px] leading-8 max-w-[780px] mx-auto mb-8">
            Share a learning question about software drivers, device connection,
            display, audio, printer, WiFi, USB, or general computer hardware
            behavior.
          </p>

          <a
            href="mailto:info@charmingtutor.co"
            className="inline-flex items-center gap-3 bg-[#ff951c] text-white px-8 py-4 rounded-[6px] font-semibold hover:bg-[#f1840d] transition"
          >
            <Mail size={18} />
            info@charmingtutor.co
          </a>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[40%_60%] gap-10 items-start">
          {/* Left Info */}
          <div className="bg-[#f4f9ff] border border-[#dbeafe] rounded-[24px] p-8 md:p-10">
            <div className="w-16 h-16 rounded-[16px] bg-[#1565C0] text-white flex items-center justify-center mb-7">
              <MessageSquare size={28} />
            </div>

            <h2 className="text-[36px] md:text-[48px] font-extrabold text-[#111] leading-tight mb-6">
              Share Your{" "}
              <span className="text-[#ff951c]">Learning Question</span>
            </h2>

            <p className="text-[#5f6470] text-[16px] leading-8 mb-8">
              This form is only for educational questions. You can ask what a
              driver means, how driver categories work, or why devices need
              drivers to communicate with a computer.
            </p>

            <div className="space-y-4">
              {[
                "Driver basics and meanings",
                "Display, sound, WiFi, printer, USB topics",
                "General device connection learning",
                "Beginner-friendly educational questions",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1565C0]" />
                  <span className="text-[#111] text-[15px] font-medium">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-[24px] border border-[#e5e7eb] shadow-[0_18px_45px_rgba(0,0,0,0.08)] p-6 md:p-10 lg:p-12">
            <div className="mb-9">
              <h2 className="text-[36px] md:text-[46px] font-extrabold text-[#111] mb-4">
                Send a Question
              </h2>

              <p className="text-[#5f6470] text-[16px] leading-7 max-w-[650px]">
                Fill out the form below and keep your message focused on the
                driver topic you want to learn about.
              </p>
            </div>

            <form className="space-y-7" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <input
                  required
                  name="firstName"
                  type="text"
                  placeholder="First name"
                  className="w-full bg-[#f8fbff] border border-[#dbeafe] px-5 py-4 rounded-[12px] outline-none focus:border-[#1565C0] transition"
                />

                <input
                  required
                  name="lastName"
                  type="text"
                  placeholder="Last name"
                  className="w-full bg-[#f8fbff] border border-[#dbeafe] px-5 py-4 rounded-[12px] outline-none focus:border-[#1565C0] transition"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="Email address"
                  className="w-full bg-[#f8fbff] border border-[#dbeafe] px-5 py-4 rounded-[12px] outline-none focus:border-[#1565C0] transition"
                />

                <select
                  required
                  name="category"
                  defaultValue=""
                  className="w-full bg-[#f8fbff] border border-[#dbeafe] px-5 py-4 rounded-[12px] outline-none focus:border-[#1565C0] transition"
                >
                  <option value="" disabled>
                    Select a topic
                  </option>
                  <option value="Driver Basics">Driver Basics</option>
                  <option value="Display Drivers">Display Drivers</option>
                  <option value="Audio Drivers">Audio Drivers</option>
                  <option value="Network Drivers">Network Drivers</option>
                  <option value="Printer Drivers">Printer Drivers</option>
                  <option value="USB Drivers">USB Drivers</option>
                  <option value="Storage Drivers">Storage Drivers</option>
                  <option value="Other Driver Topic">Other Driver Topic</option>
                </select>
              </div>

              <textarea
                required
                name="message"
                rows="5"
                placeholder="Write the driver topic you want to learn about..."
                className="w-full bg-[#f8fbff] border border-[#dbeafe] px-5 py-4 rounded-[12px] outline-none focus:border-[#1565C0] transition resize-none"
              />

              <button
                disabled={isSubmitting}
                aria-label="send driver learning question"
                className="inline-flex items-center justify-center gap-3 bg-[#1565C0] text-white px-12 py-4 rounded-[6px] font-semibold hover:bg-[#0f55a5] transition disabled:opacity-60"
              >
                {isSubmitting ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Send Question
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </section>
  );
};

export default AskSection;
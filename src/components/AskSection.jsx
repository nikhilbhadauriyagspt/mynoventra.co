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
      site_origin: "mynoventra.co",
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
    <section id="ask" className="bg-white font-['Poppins'] overflow-hidden">
      {/* Toast */}
      <div
        className={`fixed bottom-8 right-8 z-[100] transition-all duration-500 ${
          isSuccess
            ? "translate-y-0 opacity-100"
            : "translate-y-12 opacity-0 pointer-events-none"
        }`}
      >
        <div className="bg-white border border-[#dcecff] text-[#07152f] px-6 py-5 rounded-[18px] shadow-xl flex items-center gap-4">
          <div className="w-11 h-11 rounded-full bg-[#1565C0] flex items-center justify-center text-white">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <p className="text-sm font-semibold">Question Received</p>
            <p className="text-xs text-[#5f6470]">
              Thank you for sharing your learning topic.
            </p>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="relative bg-[#f3f8ff] py-20 px-6 overflow-hidden">
        <div className="absolute top-[-140px] right-[-120px] w-[360px] h-[360px] bg-[#1565C0]/10 rounded-full blur-[80px]" />
        <div className="absolute bottom-[-130px] left-[-100px] w-[320px] h-[320px] bg-[#1565C0]/10 rounded-full blur-[80px]" />

        <div className="relative z-10 max-w-[1300px] mx-auto grid grid-cols-1 lg:grid-cols-[48%_52%] gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-[#1565C0] text-[16px] font-semibold mb-5">
              <MessageSquare size={18} />
              Driver Learning Questions
            </span>

            <h1 className="text-[40px]  text-[#07152f] leading-[1.18] mb-6">
              Ask a Simple Question About{" "}
              <span className="text-[#1565C0]">Software Drivers</span>
            </h1>

            <p className="text-[#526477] text-[17px] leading-8 max-w-[680px] mb-8">
              Share the driver topic you want to understand. You can ask about
              display, sound, WiFi, printer, USB, storage, or general device
              connection basics.
            </p>

            <a
              href="mailto:info@mynoventra.co"
              className="inline-flex items-center gap-3 bg-white text-[#1565C0] border border-[#dcecff] px-7 py-4 rounded-full font-semibold hover:bg-[#1565C0] hover:text-white transition"
            >
              <Mail size={18} />
              info@mynoventra.co
            </a>
          </div>

          <div className="bg-white border border-[#dcecff] rounded-[30px] p-7 shadow-[0_8px_24px_rgba(21,101,192,0.06)]">
            <h2 className="text-[28px]  text-[#07152f] mb-5">
              What You Can Ask
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "Driver basics",
                "Display behavior",
                "Sound and audio",
                "WiFi connection",
                "Printer topics",
                "USB devices",
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-[#f7fbff] border border-[#e4f1ff] rounded-[16px] px-5 py-4 text-[#26364a] text-[15px] font-medium"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[38%_62%] gap-10 items-start">
          {/* Left Info */}
          <div className="bg-white border border-[#dcecff] rounded-[30px] p-8 md:p-10 shadow-[0_8px_24px_rgba(21,101,192,0.05)]">
            <div className="w-14 h-14 rounded-full bg-[#eaf4ff] text-[#1565C0] flex items-center justify-center mb-7">
              <MessageSquare size={26} />
            </div>

            <h2 className="text-[30px]  text-[#07152f] leading-[1.15] mb-6">
              Share Your Learning Topic
            </h2>

            <p className="text-[#526477] text-[16px] leading-8 mb-8">
              This page is for educational questions only. Write the driver topic
              you want to learn about, and keep your message simple and clear.
            </p>

            <div className="space-y-4">
              {[
                "Understand what a driver does",
                "Learn common device topics",
                "Ask beginner-friendly questions",
                "Keep the message educational",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="text-[#1565C0] shrink-0 mt-1"
                  />
                  <span className="text-[#26364a] text-[15px] leading-6">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-[#f7fbff] rounded-[30px] border border-[#dcecff] p-6 md:p-10 lg:p-12">
            <div className="mb-9">
              <h2 className="text-[30px]  text-[#07152f] mb-4">
                Send a Question
              </h2>

              <p className="text-[#526477] text-[16px] leading-7 max-w-[650px]">
                Fill out the form with your driver learning topic. This is for
                general education, not software download or installation help.
              </p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  required
                  name="firstName"
                  type="text"
                  placeholder="First name"
                  className="w-full bg-white border border-[#dcecff] px-5 py-4 rounded-[14px] outline-none focus:border-[#1565C0] transition"
                />

                <input
                  required
                  name="lastName"
                  type="text"
                  placeholder="Last name"
                  className="w-full bg-white border border-[#dcecff] px-5 py-4 rounded-[14px] outline-none focus:border-[#1565C0] transition"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="Email address"
                  className="w-full bg-white border border-[#dcecff] px-5 py-4 rounded-[14px] outline-none focus:border-[#1565C0] transition"
                />

                <select
                  required
                  name="category"
                  defaultValue=""
                  className="w-full bg-white border border-[#dcecff] px-4 py-4 rounded-[14px] outline-none focus:border-[#1565C0] transition"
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
                className="w-full bg-white border border-[#dcecff] px-5 py-4 rounded-[14px] outline-none focus:border-[#1565C0] transition resize-none"
              />

              <button
                disabled={isSubmitting}
                aria-label="send driver learning question"
                className="inline-flex items-center justify-center gap-3 bg-[#1565C0] text-white px-10 py-4 rounded-full font-semibold hover:bg-[#0f55a5] transition disabled:opacity-60"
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
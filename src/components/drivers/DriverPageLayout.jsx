import React from "react";
import { CheckCircle2, AlertTriangle, ChevronRight, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

const DriverPageLayout = ({
  title,
  description,
  icon: MainIcon,
  benefits,
  whyItMatters,
  commonSigns,
  whatItHelpsWith,
}) => {
  return (
    <div className=" bg-white font-['Poppins'] overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative bg-white py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.35] bg-[linear-gradient(to_right,#dbeafe_1px,transparent_1px),linear-gradient(to_bottom,#dbeafe_1px,transparent_1px)] bg-[size:28px_28px]" />

        <div className="relative z-10 max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="inline-flex px-5 py-3 bg-[#1565C0] text-white rounded-[4px] text-[16px] font-medium mb-7">
              Driver Learning Topic
            </span>

            <h1 className="text-[44px] md:text-[64px] font-extrabold text-[#111] leading-[1.08] mb-7">
              Learn About{" "}
              <span className="relative inline-block text-[#ff951c]">
                {title}
                <span className="absolute left-0 right-0 -bottom-2 h-[5px] bg-[#ff951c] rounded-full rotate-[-2deg]" />
              </span>
            </h1>

            <p className="text-[#5f6470] text-[17px] leading-8 max-w-[720px] mb-9">
              {description}
            </p>

            <Link
              to="/ask"
              className="inline-flex items-center gap-3 bg-[#ff951c] text-white px-9 py-4 rounded-[6px] font-semibold hover:bg-[#f1840d] transition"
            >
              Learn More <ChevronRight size={18} />
            </Link>
          </div>

          <div className="relative bg-white rounded-[28px] border border-[#e5e7eb] shadow-[0_22px_60px_rgba(0,0,0,0.08)] p-10 min-h-[430px] flex items-center justify-center">
            <div className="absolute w-[280px] h-[280px] rounded-full bg-[#eaf3ff]" />
            <div className="absolute w-[190px] h-[190px] rounded-full border-[18px] border-[#1565C0]/10" />

            <div className="relative z-10 w-[210px] h-[210px] rounded-[34px] bg-[#1565C0] text-white flex items-center justify-center shadow-xl">
              <MainIcon size={120} strokeWidth={1.3} />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-14">
            <span className="inline-flex px-5 py-3 bg-[#1565C0] text-white rounded-[4px] text-[16px] font-medium mb-7">
              Key Points
            </span>

            <h2 className="text-[40px] md:text-[56px] font-extrabold text-[#111] leading-tight">
              What You Can{" "}
              <span className="relative inline-block text-[#ff951c]">
                Learn
                <span className="absolute left-0 right-0 -bottom-2 h-[5px] bg-[#ff951c] rounded-full rotate-[-2deg]" />
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((item, index) => {
              const BenefitIcon = item.icon || MainIcon;

              return (
                <div
                  key={index}
                  className="bg-white border border-[#e5e7eb] rounded-[22px] p-9 shadow-[0_18px_45px_rgba(0,0,0,0.07)] hover:-translate-y-2 transition duration-300"
                >
                  <div className="w-[76px] h-[76px] rounded-[18px] bg-[#eaf3ff] text-[#1565C0] flex items-center justify-center mb-7">
                    <BenefitIcon size={34} />
                  </div>

                  <h3 className="text-[23px] font-bold text-[#111] mb-4">
                    {item.title}
                  </h3>

                  <p className="text-[#5f6470] text-[15px] leading-7">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detail Section */}
      <section className="py-24 px-6 bg-[#f8fbff]">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          <div className="bg-white rounded-[24px] p-9 md:p-10 border border-[#dbeafe] shadow-[0_14px_35px_rgba(0,0,0,0.06)]">
            <BookOpen className="text-[#1565C0] mb-6" size={42} />

            <h2 className="text-[36px] md:text-[48px] font-extrabold text-[#111] leading-tight mb-6">
              {whyItMatters.title || `Why ${title} Matters`}
            </h2>

            <p className="text-[#5f6470] text-[17px] leading-8">
              {whyItMatters.text}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8">
            <div className="bg-white rounded-[24px] p-9 border border-[#dbeafe] shadow-[0_14px_35px_rgba(0,0,0,0.06)]">
              <div className="w-[64px] h-[64px] rounded-[16px] bg-[#fff3e0] text-[#ff951c] flex items-center justify-center mb-6">
                <AlertTriangle size={30} />
              </div>

              <h3 className="text-[28px] font-extrabold text-[#111] mb-6">
                Common Signs
              </h3>

              <ul className="space-y-4">
                {commonSigns.map((sign, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-[#5f6470] text-[15px] leading-7">
                    <span className="mt-2 w-2 h-2 rounded-full bg-[#ff951c] shrink-0" />
                    {sign}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-[24px] p-9 border border-[#dbeafe] shadow-[0_14px_35px_rgba(0,0,0,0.06)]">
              <div className="w-[64px] h-[64px] rounded-[16px] bg-[#eaf3ff] text-[#1565C0] flex items-center justify-center mb-6">
                <CheckCircle2 size={30} />
              </div>

              <h3 className="text-[28px] font-extrabold text-[#111] mb-5">
                What It Helps With
              </h3>

              <p className="text-[#5f6470] text-[16px] leading-8">
                {whatItHelpsWith}
              </p>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default DriverPageLayout;
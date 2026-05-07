import React from "react";
import {
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  BookOpen,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const DriverPageLayout = ({
  title,
  description,
  icon: MainIcon,
  image,
  benefits,
  whyItMatters,
  commonSigns,
  whatItHelpsWith,
}) => {
  return (
    <div className="bg-white font-['Poppins'] overflow-hidden text-[#07152f]">
      {/* HERO */}
      <section className="relative bg-[#f3f8ff] py-20 px-6 overflow-hidden">
        <div className="absolute top-[-140px] right-[-120px] w-[360px] h-[360px] bg-[#1565C0]/10 rounded-full blur-[80px]" />
        <div className="absolute bottom-[-140px] left-[-120px] w-[340px] h-[340px] bg-[#1565C0]/10 rounded-full blur-[80px]" />

        <div className="relative z-10 max-w-[1450px] mx-auto grid grid-cols-1 lg:grid-cols-[52%_48%] gap-14 items-center">
          <div>
            <span className="inline-flex px-5 py-2 bg-white border border-[#dcecff] text-[#1565C0] rounded-full text-[15px] font-medium mb-6">
              Driver Learning Topic
            </span>

            <h1 className="text-[40px] font-medium text-[#07152f] leading-[1.18] mb-6">
              Learn About{" "}
              <span className="text-[#1565C0]">{title}</span>
            </h1>

            <p className="text-[#526477] text-[17px] leading-8 max-w-[720px] mb-8">
              {description}
            </p>

            <Link
              to="/ask"
              className="inline-flex items-center gap-4 bg-[#1565C0] text-white h-[58px] px-8 rounded-full font-bold shadow-lg hover:bg-[#0f55a5] transition"
            >
              Learn More
              <span className="w-10 h-10 rounded-full bg-white text-[#1565C0] flex items-center justify-center">
                <ArrowUpRight size={20} />
              </span>
            </Link>
          </div>

          <div className="relative bg-white rounded-[34px] border border-[#dcecff] p-8 min-h-[360px] flex items-center justify-center shadow-[0_8px_24px_rgba(21,101,192,0.06)]">
            <div className="absolute left-8 top-8 w-20 h-20 rounded-full bg-[#e8f4ff]" />
            <div className="absolute right-10 bottom-10 w-28 h-28 rounded-full bg-[#f3f8ff]" />

            <div className="relative z-10 w-[240px] h-[240px] rounded-3xl overflow-hidden bg-white shadow-lg flex items-center justify-center">
              <img 
                src={image} 
                alt={title} 
                className="w-full h-full object-contain p-4"
              />
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <div className="max-w-[760px] mb-12">
            <span className="inline-block text-[#1565C0] text-[15px] font-medium mb-4">
              Key Learning Points
            </span>

            <h2 className="text-[40px] font-medium text-[#07152f] leading-[1.18]">
              What You Can Learn From This Topic
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {benefits.map((item, index) => {
              const BenefitIcon = item.icon || MainIcon;

              return (
                <div
                  key={index}
                  className="bg-[#f7fbff] border border-[#dcecff] rounded-[24px] p-7"
                >
                  <div className="w-[62px] h-[62px] rounded-full bg-white text-[#1565C0] flex items-center justify-center mb-6 border border-[#dcecff]">
                    <BenefitIcon size={30} />
                  </div>

                  <h3 className="text-[22px] font-medium text-[#07152f] mb-3">
                    {item.title}
                  </h3>

                  <p className="text-[#5d6b7c] text-[15px] leading-7">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DETAIL */}
      <section className="py-20 px-6 bg-[#f3f8ff]">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[45%_55%] gap-8 items-stretch">
          <div className="bg-white rounded-[30px] p-8 md:p-10 border border-[#dcecff]">
            <div className="w-[64px] h-[64px] rounded-full bg-[#e8f4ff] text-[#1565C0] flex items-center justify-center mb-7">
              <BookOpen size={30} />
            </div>

            <h2 className="text-[40px] font-medium text-[#07152f] leading-[1.18] mb-6">
              {whyItMatters.title || `Why ${title} Matters`}
            </h2>

            <p className="text-[#526477] text-[17px] leading-8">
              {whyItMatters.text}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="bg-white rounded-[30px] p-8 border border-[#dcecff]">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-[58px] h-[58px] rounded-full bg-[#fff7ed] text-[#ff951c] flex items-center justify-center">
                  <AlertTriangle size={28} />
                </div>

                <h3 className="text-[30px] font-medium text-[#07152f]">
                  Common Signs
                </h3>
              </div>

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {commonSigns.map((sign, idx) => (
                  <li
                    key={idx}
                    className="bg-[#f7fbff] border border-[#e4f1ff] rounded-[16px] px-5 py-4 text-[#526477] text-[15px] leading-7"
                  >
                    {sign}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-[30px] p-8 border border-[#dcecff]">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-[58px] h-[58px] rounded-full bg-[#e8f4ff] text-[#1565C0] flex items-center justify-center">
                  <CheckCircle2 size={28} />
                </div>

                <h3 className="text-[30px] font-medium text-[#07152f]">
                  What It Helps With
                </h3>
              </div>

              <p className="text-[#526477] text-[16px] leading-8">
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
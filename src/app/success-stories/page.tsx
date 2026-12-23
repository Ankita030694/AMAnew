import Navbar from "@/newcomp/Navbar";
import Footer from "@/newcomp/Footer";
import Image from "next/image";
import { Metadata } from "next";
import { FaStar, FaChevronRight, FaChevronDown, FaCheckCircle, FaQuoteLeft } from "react-icons/fa";
import { baseTestimonials } from "@/data/testimonials";
import Link from "next/link";
import GoogleReviews from "@/components/GoogleReviews";

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://www.amalegalsolutions.com/success-stories',
  },
  title: "Success Stories | AMA Legal Solutions",
  description: "Read what clients wrote about AMA Legal Solutions on Google: 4.6 out of 5 across 166 reviews, copied as written.",
};

export default function SuccessStoriesPage() {
  const stats = [
    { label: "Google Rating", value: "4.6" },
    { label: "Google Reviews", value: "166" },
    { label: "Days Open", value: "7" },
  ];

  
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Success Stories | AMA Legal Solutions",
    "description": "Real stories of loan settlement and legal victory against harassment.",
    "publisher": {
      "@type": "Organization",
      "name": "AMA Legal Solutions",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.amalegalsolutions.com/ama-legal-solutions-logo.png"
      }
    }
  };

  return (
    <div className="bg-[#EAE6DB] min-h-screen font-[family-name:var(--font-polysans)]">
      {/* ... (Script and Navbar) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main className="pb-20 overflow-x-hidden relative">
        {/* ... (Hero and Strips remain same) */}
        {/* Hero Section with Twisted Tape */}
        <section className="relative pt-32 pb-20 text-center bg-[#EAE6DB] overflow-hidden">
          <h1 className="hidden md:block text-4xl md:text-6xl font-bold mb-4 text-[#30261C]">
            Legal Excellence,<br />
            <span className="text-[#D2A02A]">Proven by Numbers</span>
          </h1>

        {/* The Dark Intersecting Strip */}
        <div className="relative w-full mt-30 md:mt-32 z-0">
             <div 
               className="w-[120%] -ml-[10%] h-[110px] md:h-[140px] transform rotate-25 md:rotate-10 flex flex-col md:flex-row items-stretch border-y border-[#D2A02A]/20"
               style={{
                 background: "#30261C",
                 boxShadow: "3px 4px 30.5px 0 rgba(0, 0, 0, 0.05)",
                 backdropFilter: "blur(2px)",
               }}
             >
                <div className="flex flex-row w-full h-full items-center md:items-stretch md:pr-[5%]">
                   {/* Column 1: Testimonial Slider (Mobile: Full width, Desktop: 80%) */}
                   <div className="w-[65%] md:w-[80%] h-full flex items-center overflow-hidden relative border-r border-[#D2A02A]/10">
                      <div className="animate-marquee whitespace-nowrap flex gap-12 px-2 md:px-8">
                         {[...baseTestimonials, ...baseTestimonials].map((t, i) => (
                           <div key={i} className="inline-flex items-center gap-4 md:gap-6 min-w-[250px] md:min-w-[500px]">
                              {/* Left: Avatar & Info */}
                              <div className="flex items-center gap-2 md:gap-3 shrink-0">
                                 <div className="w-[30px] h-[30px] md:w-[40px] md:h-[40px] bg-white rounded-full flex items-center justify-center p-1">
                                    <Image src="/newAssets/google-g.svg" alt="G" width={24} height={24} unoptimized />
                                 </div>
                                 <div className="text-left">
                                    <div className="text-[#D2A02A] font-bold text-xs md:text-sm">{t.author}</div>
                                    <div className="flex items-center gap-0.5 mt-1">
                                      {[...Array(5)].map((_, i) => (
                                        <FaStar key={i} className={`${i < t.stars ? "text-[#FFC107]" : "text-gray-300"} text-[12px] md:text-[14px]`} />
                                      ))}
                                    </div>
                                 </div>
                              </div>
                              
                              {/* Center: Divider */}
                              <div className="w-[1px] h-[30px] md:h-[40px] bg-[#D2A02A]/30"></div>
                              
                              {/* Right: Text */}
                              <div className="text-white/80 text-xs md:text-sm whitespace-normal line-clamp-3 md:line-clamp-2 max-w-[150px] md:max-w-[300px] text-left italic">
                                "{t.text}"
                              </div>
                           </div>
                         ))}
                      </div>
                   </div>

                   {/* Column 2: Static Badge (Mobile: 35%, Desktop: 20%) */}
                   <div className="w-[35%] md:w-[20%] h-full flex flex-col items-center justify-center bg-[#251D16] z-10 p-2 md:p-4 shadow-[-10px_0_20px_rgba(0,0,0,0.2)] gap-2 md:gap-3">
                      <Image src="/newAssets/google.png" alt="Google" width={60} height={20} className="object-contain md:w-[80px] md:h-[26px]" unoptimized />
                      <div className="flex flex-col items-start scale-90 md:scale-100">
                          <div className="flex gap-0.5 mb-1">
                              {[1,2,3,4,5].map(s => <span key={s} className="text-[#F4B400] text-sm leading-none">★</span>)}
                          </div>
                          <div className="text-white text-[10px] font-light leading-none mb-0.5">Overall 4.6/5</div>
                          <div className="text-[#D2A02A] text-[9px] font-bold uppercase tracking-widest leading-none">Excellent</div>
                      </div>
                   </div>
                </div>
             </div>
        </div>

        {/* The Stats Strip Container */}
        <div className="relative w-full -mt-15 md:-mt-32 mb-10 md:mb-20 z-10">
          <div className="w-full transform -rotate-12 md:-rotate-8 scale-105 origin-center">
            <div 
              className="w-full min-h-[110px] md:min-h-[140px] flex flex-row items-center justify-between px-2 md:px-12 py-4 md:py-2"
              style={{
                background: "rgba(255, 255, 255, 0.45)",
                boxShadow: "0 0 89.8px 0 rgba(0, 0, 0, 0.45)",
                backdropFilter: "blur(78.5px)",
              }}
            >
               {/* Stats Content - Single Row */}
               <div className="w-full flex flex-row justify-around items-center">
                 {stats.map((stat, idx) => (
                   <div key={idx} className="text-center group cursor-default">
                     <div 
                       className="text-[#30261C] text-xl md:text-5xl font-medium mb-0.5 md:mb-1 group-hover:scale-110 transition-transform duration-300"
                       style={{ fontFamily: "var(--font-polysans)" }}
                     >
                       {stat.value}
                     </div>
                     <div 
                       className="text-[#30261C] text-[10px] md:text-sm uppercase tracking-widest opacity-80 leading-tight"
                       style={{ fontFamily: "var(--font-polysans)" }}
                     >
                       {stat.label.replace("Experience", "Exp.")}
                     </div>
                   </div>
                 ))}
               </div>
               
            </div>
          </div>
        </div>
        </section>

        {/* Stories Section */}
        <section className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#30261C] mb-4">What Clients Wrote on Google</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We do not publish made-up case studies. Below are reviews copied as written from our Google Business Profile.
            </p>
          </div>

          <GoogleReviews topic="debt" seed="success-stories" />
        </section>

      </main>
    </div>
  );
}

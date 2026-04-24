const imgArrow = "https://www.figma.com/api/mcp/asset/58ecdc8a-a2a5-4deb-965f-2cf20937ce59";

export default function Hero() {
  return (
    <section className="bg-[#fcfcfc] w-full">
      <div className="max-w-[1440px] mx-auto flex items-center gap-10 lg:gap-[60px] px-6 sm:px-10 lg:px-[120px] py-12 lg:py-[80px]">
        {/* Left content */}
        <div className="flex flex-col gap-8 flex-1 min-w-0">
          <div className="flex flex-col gap-4">
            <h1 className="font-bold text-[32px] sm:text-[42px] lg:text-[52px] leading-tight lg:leading-[68px] tracking-[-0.52px] text-neutral-black">
              Hidup Sehat, Lebih Hemat
            </h1>
            <p className="text-base lg:text-[20px] leading-[28px] tracking-[0.2px] text-neutral-body font-normal">
              Dengan satu membership Rey, kamu bisa menikmati berbagai akses dan manfaat sultan yang bikin hidup sehat lebih hemat!
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button className="bg-brand-primary text-white font-bold text-base lg:text-[20px] leading-8 px-[25px] py-3 rounded-[14px] whitespace-nowrap">
              Daftar Sekarang
            </button>
            <button className="flex items-center gap-2 text-brand-primary font-semibold text-base lg:text-[20px] leading-8 underline">
              Pelajari lebih lengkap
              <img src={imgArrow} alt="" className="w-[16px] h-[20px]" />
            </button>
          </div>
        </div>

        {/* Right illustration placeholder */}
        <div className="flex-1 min-w-0 bg-bg-secondary rounded-[20px] flex items-center justify-center aspect-square max-h-[400px]">
          <div className="w-8 h-8 text-gray-400">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

const imgBg = "https://www.figma.com/api/mcp/asset/e474c9bc-6073-4d57-b1c9-473e3691bf46";

export default function CTABanner() {
  return (
    <section className="relative flex items-center gap-[60px] px-[120px] py-[80px] overflow-hidden">
      {/* Background */}
      <img
        src={imgBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* Left text */}
      <div className="relative flex flex-col gap-8 flex-1 z-10">
        <div className="flex flex-col gap-4">
          <h2 className="font-bold text-[44px] leading-[56px] tracking-[-0.44px] text-white">
            Sehat atau Sakit, Tanpa Berkali-kali Keluar Duit
          </h2>
          <p className="text-[20px] leading-[28px] tracking-[0.2px] text-white font-normal">
            Satu solusi sehat bisa kasih kamu banyak keuntungan di setiap saat, dengan biaya membership yang tetap terjangkau!
          </p>
        </div>
        <button className="bg-white text-brand-primary font-bold text-[20px] leading-8 px-4 py-3 rounded-[14px] whitespace-nowrap self-start">
          Lihat Membershipnya
        </button>
      </div>

      {/* Right illustration placeholder */}
      <div className="relative flex-1 z-10 bg-[#eef0f1] rounded-[12px] flex items-center justify-center py-[166px] px-[212px]">
        <div className="w-10 h-10 text-gray-400">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
        </div>
      </div>
    </section>
  );
}

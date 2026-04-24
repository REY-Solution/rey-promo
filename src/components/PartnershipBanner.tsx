const imgBanner = "https://www.figma.com/api/mcp/asset/f2f553a7-15b1-4a13-9b8b-126b3986aea3";

export default function PartnershipBanner() {
  return (
    <section className="bg-gradient-to-b from-[#fcfcfc] from-50% to-[#e6f3f9] w-full">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center gap-10 px-6 sm:px-10 lg:px-[120px] py-10 lg:py-[60px]">
        {/* Title */}
        <h2 className="font-bold text-[28px] sm:text-[36px] lg:text-[44px] leading-tight lg:leading-[56px] tracking-[-0.44px] text-neutral-black text-center w-full">
          Keuntungan Terbaru dari Membership Rey
        </h2>

        {/* Image + dots */}
        <div className="flex flex-col items-center gap-4 w-full overflow-hidden">
          <div className="w-full aspect-[1200/626] relative rounded-lg overflow-hidden">
            <img
              src={imgBanner}
              alt="Partnership Banner"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          {/* Pagination dots */}
          <div className="flex items-center gap-2 bg-[#c7e5f4] px-2 py-1 rounded-full h-6">
            <span className="w-2 h-2 rounded-full bg-[#0076b6]" />
            <span className="w-2 h-2 rounded-full bg-[#aad8ef]" />
            <span className="w-2 h-2 rounded-full bg-[#aad8ef]" />
          </div>
        </div>
      </div>
    </section>
  );
}

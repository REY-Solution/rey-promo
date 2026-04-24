const imgReyLogo = "https://www.figma.com/api/mcp/asset/e25b4ad5-d95c-483a-bb0e-3ea11a0da8f7";
const imgGlobe = "https://www.figma.com/api/mcp/asset/241da06f-900a-408c-b156-d9309af37d6d";
const imgAngleDown = "https://www.figma.com/api/mcp/asset/5bcc85e1-c606-4759-88a7-bcfadc5d2cff";

const navItems = [
  { label: 'Beranda', active: true },
  { label: 'Tentang Kami', active: false },
  { label: 'ReyOne', active: false },
  { label: 'Untuk Individu & Bisnis', active: false, hasDropdown: true },
  { label: 'Untuk Perusahaan Asuransi', active: false },
];

export default function TopNavigation() {
  return (
    <nav className="bg-white border-b border-border-primary sticky top-0 z-50 w-full">
      <div className="flex items-center gap-4 px-6 sm:px-8 lg:px-12 py-3 max-w-[1440px] mx-auto">
        {/* Logo */}
        <div className="shrink-0 w-[56px] h-10 flex items-center">
          <img src={imgReyLogo} alt="Rey" className="h-full w-full object-contain object-left" />
        </div>

        {/* Nav links */}
        <div className="flex flex-1 items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`flex items-center gap-2 px-2 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${
                item.active
                  ? 'bg-brand-light text-brand-dark font-semibold'
                  : 'text-neutral-secondary hover:bg-gray-50 font-normal'
              }`}
            >
              {item.label}
              {item.hasDropdown && (
                <img src={imgAngleDown} alt="" className="w-4 h-4" />
              )}
            </button>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-4 shrink-0">
          <button className="flex items-center gap-1 border border-border-primary rounded-lg px-2 py-2 text-sm font-semibold text-neutral-title w-[100px]">
            <img src={imgGlobe} alt="" className="w-4 h-4" />
            <span className="flex-1">IDN</span>
            <img src={imgAngleDown} alt="" className="w-4 h-4" />
          </button>
          <button className="border border-border-primary rounded-lg px-3 py-2 text-sm font-semibold text-neutral-primary w-[100px]">
            Masuk
          </button>
          <button className="bg-brand-bolder text-white rounded-lg px-3 py-2 text-sm font-semibold whitespace-nowrap">
            Coba Simulasi
          </button>
        </div>
      </div>
    </nav>
  );
}

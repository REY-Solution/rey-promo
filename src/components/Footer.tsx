const imgReyLogo = "https://www.figma.com/api/mcp/asset/89245716-40c0-4518-8434-c8ca6eaa4278";
const imgGooglePlay = "https://www.figma.com/api/mcp/asset/6c751555-27ae-4dfc-8905-a3eef4943f7a";
const imgAppStore = "https://www.figma.com/api/mcp/asset/7531636d-4151-474c-973c-477ca3150570";
const imgInstagram = "https://www.figma.com/api/mcp/asset/2a6fac75-444c-4a8b-97c5-4eca9c31ad19";
const imgFacebook = "https://www.figma.com/api/mcp/asset/8d1464ea-34d7-43fe-a081-15073e8c6f69";
const imgX = "https://www.figma.com/api/mcp/asset/df016739-cc42-4dae-9243-fc829656d158";
const imgGlobe = "https://www.figma.com/api/mcp/asset/312e6280-7573-441a-8ae6-24697011547b";
const imgAngleDown = "https://www.figma.com/api/mcp/asset/f81e901b-6e5c-425a-9144-b8df1aa014c7";
const imgKomenkes = "https://www.figma.com/api/mcp/asset/2f274efb-3a40-40f3-9483-41cdcc2af5bc";
const imgKomdigi = "https://www.figma.com/api/mcp/asset/b9314e50-c07a-46a8-b5fe-a0e9873ca50e";
const imgFintech = "https://www.figma.com/api/mcp/asset/0b1c0fa0-efb8-4445-9f46-93e0f366c4f8";
const imgAtensi = "https://www.figma.com/api/mcp/asset/5e100b24-ecf9-439b-88d0-a9621eba4d3e";
const imgIso = "https://www.figma.com/api/mcp/asset/3ac35aaf-b274-43dd-afaa-a49a54833278";
const imgSectigo = "https://www.figma.com/api/mcp/asset/9e08356c-8c0b-4882-bd73-c5363bf3a7be";
const imgPerdokjasi = "https://www.figma.com/api/mcp/asset/d943a88f-5eef-4cd1-884b-b89320ce3933";

const footerMenus = [
  {
    title: 'Rey for Individu',
    items: ['Rey Membership', 'Rey Outpatient Care', 'Rey Complete Care', 'Rey Accident & Infection Care', 'Rey Critical Care', 'Rey Inpatient Allowance', 'ReyCare', 'ReyFit', 'ReyCoin'],
  },
];

const footerGroups = [
  { title: 'Rey For Insurer', items: ['ReyInforce'] },
  { title: 'Rey for Busines', items: ['ReyFlex for Business'] },
  { title: 'Rey App Fitur', items: ['ReyOne'] },
];

const footerCompany = {
  title: 'Perusahaan',
  items: ['Tentang Rey', 'Kontak Kami', 'FAQ', 'Blog', 'Kebijakan Privasi', 'Syarat & Ketentuan'],
};

export default function Footer() {
  return (
    <footer className="bg-white border-t border-border-primary w-full">
      {/* Main content */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-10 pt-8 pb-0">
        <div className="flex gap-6 items-start w-full">
          {/* Logo */}
          <div className="shrink-0 pt-1 w-[72px]">
            <img src={imgReyLogo} alt="Rey" className="h-10 w-full object-contain object-left" />
          </div>

          {/* Menus */}
          <div className="flex gap-4 lg:gap-6 items-start shrink-0 flex-wrap">
            {/* Rey for Individu */}
            <div className="flex flex-col gap-3 w-[160px] lg:w-[180px]">
              <p className="font-semibold text-sm leading-5 text-neutral-title">{footerMenus[0].title}</p>
              <div className="flex flex-col gap-3">
                {footerMenus[0].items.map((item) => (
                  <a key={item} href="#" className="text-xs text-neutral-primary hover:underline leading-5">{item}</a>
                ))}
              </div>
            </div>

            {/* Groups col */}
            <div className="flex flex-col gap-6 w-[140px] lg:w-[160px]">
              {footerGroups.map((group) => (
                <div key={group.title} className="flex flex-col gap-3">
                  <p className="font-semibold text-sm leading-5 text-neutral-title">{group.title}</p>
                  {group.items.map((item) => (
                    <a key={item} href="#" className="text-xs text-neutral-primary hover:underline leading-5">{item}</a>
                  ))}
                </div>
              ))}
            </div>

            {/* Perusahaan */}
            <div className="flex flex-col gap-3 w-[140px] lg:w-[160px]">
              <p className="font-semibold text-sm leading-5 text-neutral-title">{footerCompany.title}</p>
              {footerCompany.items.map((item) => (
                <a key={item} href="#" className="text-xs text-neutral-primary hover:underline leading-5">{item}</a>
              ))}
            </div>
          </div>

          {/* Certification panel */}
          <div className="flex-1 border border-border-primary rounded-2xl p-4 flex flex-col gap-4 min-w-0">
            {/* Komdigi */}
            <div className="flex items-center gap-3">
              <p className="flex-1 text-xs text-neutral-primary leading-5 min-w-0">
                Rey adalah platform digital yang tercatat dalam{' '}
                <span className="font-semibold text-[#177ec2]">Tanda Daftar PSE Domestik</span>
              </p>
              <img src={imgKomdigi} alt="Komdigi" className="shrink-0 h-8 w-auto max-w-[60px] object-contain" />
            </div>
            <hr className="border-border-primary" />
            {/* Kemenkes */}
            <div className="flex items-center gap-3">
              <p className="flex-1 text-xs text-neutral-primary leading-5 min-w-0">
                Rey adalah penyelenggara inovasi digital kesehatan klaster wellness wearables device
              </p>
              <img src={imgKomenkes} alt="Kemenkes" className="shrink-0 h-8 w-auto max-w-[88px] object-contain" />
            </div>
            <hr className="border-border-primary" />
            {/* Fintech + Atensi */}
            <div className="flex items-center gap-3">
              <p className="flex-1 text-xs text-neutral-primary leading-5 min-w-0">
                Rey adalah platform digital yang terdaftar dalam asosiasi
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <img src={imgFintech} alt="Fintech Indonesia" className="h-6 w-auto max-w-[48px] object-contain" />
                <img src={imgAtensi} alt="Atensi" className="h-6 w-auto max-w-[56px] object-contain" />
              </div>
            </div>
            <hr className="border-border-primary" />
            {/* Perdokjasi */}
            <div className="flex items-center gap-3">
              <p className="flex-1 text-xs text-neutral-primary leading-5 min-w-0">
                Rey adalah platform digital yang menjadi mitra resmi perhimpunan dokter pembiayaan jaminan sosial dan perasuransian indonesia (PERDOKJASI)
              </p>
              <img src={imgPerdokjasi} alt="PERDOKJASI" className="shrink-0 h-10 w-auto max-w-[52px] object-contain" />
            </div>
          </div>
        </div>

        {/* App stores + security */}
        <div className="flex items-center gap-8 py-8 w-full">
          <div className="flex gap-3 flex-1">
            <button className="bg-black border border-[#a6a6a6] rounded-lg px-3 py-2">
              <img src={imgGooglePlay} alt="Get it on Google Play" className="h-8 w-auto" />
            </button>
            <button className="bg-black border border-[#a6a6a6] rounded-lg px-3 py-2">
              <img src={imgAppStore} alt="Download on the App Store" className="h-8 w-auto" />
            </button>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <p className="text-xs text-neutral-primary leading-5 max-w-[200px]">
              Rey memiliki program keamanan dan melindungi data Anda di setiap lapisan
            </p>
            <img src={imgIso} alt="ISO" className="h-8 w-auto max-w-[48px] object-contain shrink-0" />
            <img src={imgSectigo} alt="Sectigo" className="h-8 w-auto max-w-[80px] object-contain shrink-0" />
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-[#076bad] flex items-center gap-4 lg:gap-8 px-6 sm:px-10 lg:px-20 py-3">
        <p className="flex-1 text-xs text-white leading-5 min-w-0">
          © 2025 PT Vertika Technologies Nusantara. Semua hak cipta dilindungi undang-undang.
        </p>
        <div className="flex items-center gap-3 shrink-0">
          {[imgInstagram, imgFacebook, imgX].map((img, i) => (
            <button key={i} className="bg-white p-2 rounded-lg">
              <img src={img} alt="" className="w-6 h-6" />
            </button>
          ))}
        </div>
        <button className="flex items-center gap-2 border border-white rounded-lg px-3 py-2 w-[160px] lg:w-[200px] shrink-0">
          <img src={imgGlobe} alt="" className="w-5 h-5 shrink-0" />
          <span className="flex-1 text-sm font-semibold text-white">Indonesia</span>
          <img src={imgAngleDown} alt="" className="w-5 h-5 shrink-0" />
        </button>
      </div>
    </footer>
  );
}

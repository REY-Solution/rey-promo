const imgReyLogo = "https://www.figma.com/api/mcp/asset/fa6ea9e5-d586-4e98-a777-a4ed9240bc23";
const imgGooglePlay = "https://www.figma.com/api/mcp/asset/bddcb4b3-f5f5-4f8e-825c-b0e88f20c807";
const imgAppStore = "https://www.figma.com/api/mcp/asset/cf543302-c4ce-48b4-b6b3-ba3e221ab2ca";
const imgInstagram = "https://www.figma.com/api/mcp/asset/466340a5-def5-4e93-8077-7e641e559584";
const imgFacebook = "https://www.figma.com/api/mcp/asset/fa058308-60cf-49f0-93d7-8746543a11d7";
const imgX = "https://www.figma.com/api/mcp/asset/6d3a731c-3b6f-4592-9922-601a74784707";
const imgGlobe = "https://www.figma.com/api/mcp/asset/301c3e03-e009-40da-8a0c-d4f654272b9c";
const imgAngleDown = "https://www.figma.com/api/mcp/asset/226890a8-e907-4a68-af72-ff35d63ffba6";
const imgKomenkes = "https://www.figma.com/api/mcp/asset/ada3885d-5323-4495-aafc-dbe671541dd9";
const imgKomdigi = "https://www.figma.com/api/mcp/asset/7498cf29-0505-445c-b970-19f8cf469583";
const imgFintech = "https://www.figma.com/api/mcp/asset/6cb5d826-3ff5-476d-a03c-ab03b4498a45";
const imgAtensi = "https://www.figma.com/api/mcp/asset/0695f0f0-9ca4-4c52-b7cd-a71f45d91293";
const imgIso = "https://www.figma.com/api/mcp/asset/1b54961a-02b2-4098-9b97-ad264f0be9de";
const imgSectigo = "https://www.figma.com/api/mcp/asset/417d5bf0-f19c-43b3-9294-c690d587d53c";

const footerMenus = [
  {
    title: 'Rey for Individu',
    items: ['Rey Membership', 'Rey Outpatient Care', 'Rey Complete Care', 'Rey Accident & Infection Care', 'Rey Critical Care', 'Rey Inpatient Allowance', 'ReyCare', 'ReyFit', 'ReyCoin'],
  },
];

const footerGroups = [
  {
    title: 'Rey For Insurer',
    items: ['ReyInforce'],
  },
  {
    title: 'Rey for Busines',
    items: ['ReyFlex for Business'],
  },
  {
    title: 'Rey App Fitur',
    items: ['ReyOne'],
  },
];

const footerCompany = {
  title: 'Perusahaan',
  items: ['Tentang Rey', 'Kontak Kami', 'FAQ', 'Blog', 'Kebijakan Privasi', 'Syarat & Ketentuan'],
};

export default function Footer() {
  return (
    <footer className="bg-white border-t border-border-primary">
      <div className="flex gap-8 items-start pt-8 pb-0 px-0 max-w-[1280px] mx-auto">
        {/* Logo */}
        <div className="shrink-0">
          <img src={imgReyLogo} alt="Rey" className="h-[60px] w-auto" />
        </div>

        {/* Menus */}
        <div className="flex gap-8 items-start shrink-0">
          {/* Rey for Individu */}
          <div className="flex flex-col gap-4 w-[220px]">
            <p className="font-semibold text-base leading-6 text-neutral-title">{footerMenus[0].title}</p>
            <div className="flex flex-col gap-4">
              {footerMenus[0].items.map((item) => (
                <a key={item} href="#" className="text-sm text-neutral-primary hover:underline">{item}</a>
              ))}
            </div>
          </div>

          {/* Groups col */}
          <div className="flex flex-col gap-8 w-[180px]">
            {footerGroups.map((group) => (
              <div key={group.title} className="flex flex-col gap-4">
                <p className="font-semibold text-base leading-6 text-neutral-title">{group.title}</p>
                {group.items.map((item) => (
                  <a key={item} href="#" className="text-sm text-neutral-primary hover:underline">{item}</a>
                ))}
              </div>
            ))}
          </div>

          {/* Perusahaan */}
          <div className="flex flex-col gap-4 w-[180px]">
            <p className="font-semibold text-base leading-6 text-neutral-title">{footerCompany.title}</p>
            {footerCompany.items.map((item) => (
              <a key={item} href="#" className="text-sm text-neutral-primary hover:underline">{item}</a>
            ))}
          </div>
        </div>

        {/* Certification panel */}
        <div className="flex-1 border border-border-primary rounded-2xl p-4 flex flex-col gap-4 min-w-0">
          {[
            {
              text: <>Rey adalah platform digital yang tercatat dalam <span className="font-semibold text-[#177ec2]">Tanda Daftar PSE Domestik</span></>,
              logo: imgKomdigi, logoH: 'h-12',
            },
            {
              text: 'Rey adalah penyelenggara inovasi digital kesehatan klaster wellness wearables device',
              logo: imgKomenkes, logoH: 'h-10',
            },
            {
              text: 'Rey adalah platform digital yang terdaftar dalam asosiasi',
              logos: [imgFintech, imgAtensi],
            },
            {
              text: 'Rey adalah platform digital yang menjadi mitra resmi perhimpunan dokter pembiayaan jaminan sosial dan perasuransian indonesia (PERDOKJASI)',
              logo: null,
            },
          ].map((row, i) => (
            <div key={i}>
              <div className="flex items-center gap-4">
                <p className="flex-1 text-xs text-neutral-primary leading-5">{row.text}</p>
                {row.logo && <img src={row.logo} alt="" className={`${row.logoH} w-auto shrink-0`} />}
                {row.logos && row.logos.map((l, j) => <img key={j} src={l} alt="" className="h-10 w-auto shrink-0" />)}
              </div>
              {i < 3 && <hr className="border-border-primary mt-4" />}
            </div>
          ))}
        </div>
      </div>

      {/* App stores + security */}
      <div className="flex items-center gap-8 max-w-[1280px] mx-auto py-8">
        <div className="flex gap-3 flex-1">
          <button className="bg-black border border-[#a6a6a6] rounded-lg px-3 py-2">
            <img src={imgGooglePlay} alt="Get it on Google Play" className="h-8 w-auto" />
          </button>
          <button className="bg-black border border-[#a6a6a6] rounded-lg px-3 py-2">
            <img src={imgAppStore} alt="Download on the App Store" className="h-8 w-auto" />
          </button>
        </div>
        <div className="flex items-center gap-4 w-[496px]">
          <p className="flex-1 text-xs text-neutral-primary leading-5">
            Rey memiliki program keamanan dan melindungi data Anda di setiap lapisan
          </p>
          <img src={imgIso} alt="ISO" className="h-12 w-auto shrink-0" />
          <img src={imgSectigo} alt="Sectigo" className="h-12 w-auto shrink-0" />
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-[#076bad] flex items-center gap-8 px-20 py-3">
        <p className="flex-1 text-xs text-white leading-5">
          © 2025 PT Vertika Technologies Nusantara. Semua hak cipta dilindungi undang-undang.
        </p>
        <div className="flex items-center gap-4">
          {[imgInstagram, imgFacebook, imgX].map((img, i) => (
            <button key={i} className="bg-white p-2 rounded-lg">
              <img src={img} alt="" className="w-6 h-6" />
            </button>
          ))}
        </div>
        <button className="flex items-center gap-2 border border-white rounded-lg px-3 py-2 w-[200px]">
          <img src={imgGlobe} alt="" className="w-6 h-6" />
          <span className="flex-1 text-sm font-semibold text-white">Indonesia</span>
          <img src={imgAngleDown} alt="" className="w-6 h-6" />
        </button>
      </div>
    </footer>
  );
}

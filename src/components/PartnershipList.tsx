const imgSearch = "https://www.figma.com/api/mcp/asset/e44dbfa3-1c5e-4716-bc5b-399db6943a36";
const imgArrowLeft = "https://www.figma.com/api/mcp/asset/bd846b37-2096-48d7-80a2-6bdafe3041fd";
const imgArrowRight = "https://www.figma.com/api/mcp/asset/78860f9b-0de6-4644-b2f5-d66b2ae5f775";

const partnerships = [
  {
    id: 1,
    title: "Diskon 15% Rawat Gigi di Satu Dental",
    img: "https://www.figma.com/api/mcp/asset/2536ff7d-2e4b-4600-aaa3-af73b6c0fa22",
  },
  {
    id: 2,
    title: "Diskon 10% Perawatan di DRI Clinic",
    img: "https://www.figma.com/api/mcp/asset/2b1a8930-8c2f-48f6-8116-f4d097fe395d",
  },
  {
    id: 3,
    title: "Diskon 20% di Saturdays Cafe",
    img: "https://www.figma.com/api/mcp/asset/7ff72305-4514-4459-b664-f5f121437685",
  },
  {
    id: 4,
    title: "Limited Special Price Daftar Membership FTL Gym",
    img: "https://www.figma.com/api/mcp/asset/a7034c8c-3472-45d7-b327-4421ed542f8a",
    titleItalic: "Limited Special Price",
  },
  {
    id: 5,
    title: "Diskon Beragam pada Optik Rekanan REY",
    img: "https://www.figma.com/api/mcp/asset/891c7ab2-514e-4c4e-83dd-3be171d8d540",
  },
  {
    id: 6,
    title: "Diskon 15% di seluruh merchant F&B ISMAYA",
    img: "https://www.figma.com/api/mcp/asset/5fa34982-8f27-465c-8aab-f115dbbacfd1",
  },
  { id: 7, title: "Partnership Title", img: null },
  { id: 8, title: "Partnership Title", img: null },
  { id: 9, title: "Partnership Title", img: null },
];

const tabs = ['Label', 'Label', 'Label', 'Label'];

function PartnershipCard({ title, img, titleItalic }: { title: string; img: string | null; titleItalic?: string }) {
  return (
    <div className="bg-white border border-border-tertiary rounded-3xl shadow-[0_0_8px_0_rgba(59,65,69,0.1),0_8px_8px_0_rgba(59,65,69,0.05)] overflow-hidden w-full flex flex-col">
      {/* Image area */}
      <div className="h-[200px] p-4 flex items-stretch">
        {img ? (
          <div className="flex-1 rounded-lg overflow-hidden relative">
            <img src={img} alt={title} className="absolute inset-0 w-full h-full object-contain" />
          </div>
        ) : (
          <div className="flex-1 bg-[#f3f5f6] rounded-lg" />
        )}
      </div>
      {/* Detail */}
      <div className="flex flex-col gap-4 p-4">
        <p className="font-semibold text-base leading-6 text-neutral-title">
          {titleItalic ? (
            <>
              <em>{titleItalic}</em>
              {title.replace(titleItalic, '')}
            </>
          ) : title}
        </p>
        <button className="w-full border border-[#0076b6] rounded-lg py-2 px-3 text-sm font-bold text-[#0076b6] bg-[#fafcfc]">
          Lihat Detail
        </button>
      </div>
    </div>
  );
}

function Pagination() {
  const pages = [1, 2, 3, '...', 8, 9, 10];
  return (
    <div className="flex items-center gap-4">
      <button className="w-10 h-10 flex items-center justify-center border border-[#c6cace] rounded-lg bg-white">
        <img src={imgArrowLeft} alt="prev" className="w-5 h-4" />
      </button>
      {pages.map((p, i) => (
        <button
          key={i}
          className={`w-10 h-10 flex items-center justify-center rounded-lg text-base font-normal ${
            p === 1 ? 'bg-brand-primary text-white' : 'bg-white text-neutral-black'
          }`}
        >
          {p}
        </button>
      ))}
      <button className="w-10 h-10 flex items-center justify-center border border-[#c6cace] rounded-lg bg-white">
        <img src={imgArrowRight} alt="next" className="w-5 h-4" />
      </button>
    </div>
  );
}

export default function PartnershipList() {
  return (
    <section className="w-full">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center gap-8 px-6 sm:px-10 lg:px-[120px] py-12 lg:py-[80px]">
      {/* Tabs */}
      <div className="flex items-center border-b border-[#c6cace] w-full max-w-[1200px]">
        {tabs.map((tab, i) => (
          <button
            key={i}
            className={`flex-1 text-center py-2 px-3 font-bold text-[20px] leading-8 whitespace-nowrap transition-colors ${
              i === 0
                ? 'border-b-2 border-brand-primary text-brand-primary'
                : 'text-neutral-black'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Search and sort */}
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-2 border border-[#c6cace] rounded-lg px-3 py-3 bg-white">
          <img src={imgSearch} alt="" className="w-5 h-5" />
          <span className="text-base text-[#6e7476] w-[264px]">Cari Promo</span>
        </div>
        <button className="border border-[#cdd1d3] rounded-lg px-3 py-3 text-base text-[#2a3439] bg-[#fafcfc] w-[160px]">
          Urutkan
        </button>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-3 gap-6 w-full">
        {partnerships.map((p) => (
          <PartnershipCard
            key={p.id}
            title={p.title}
            img={p.img}
            titleItalic={(p as any).titleItalic}
          />
        ))}
      </div>

      {/* Pagination */}
      <Pagination />
    </div>
    </section>
  );
}

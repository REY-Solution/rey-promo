import { useState } from 'react';

type FieldProps = {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
};

function TextField({ label, placeholder = 'Input Text', value, onChange }: FieldProps) {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="flex items-center gap-1 text-sm font-bold leading-5 text-neutral-title">
        {label}
        <span className="text-xs text-[#a32941]">*</span>
      </label>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="border border-border-primary rounded-lg px-3 py-3 h-12 text-sm font-normal text-neutral-black placeholder:text-[rgba(7,35,54,0.32)] outline-none focus:border-brand-primary transition-colors"
      />
    </div>
  );
}

export default function LeadForm() {
  const [form, setForm] = useState({ firstName: '', lastName: '', phone: '', email: '' });

  const set = (field: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [field]: v }));

  return (
    <section className="w-full">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-10 lg:gap-[60px] px-6 sm:px-10 lg:px-[120px] py-12 lg:py-[80px]">
        {/* Header */}
        <div className="flex flex-col gap-4">
          <h2 className="font-bold text-[28px] sm:text-[36px] lg:text-[44px] leading-tight lg:leading-[56px] tracking-[-0.44px] text-neutral-black">
            Yuk, isi datamu sekarang untuk berkesempatan mendapat ReyCoin senilai Rp 50,000!*
          </h2>
          <p className="text-base lg:text-[20px] leading-[28px] tracking-[0.2px] text-neutral-body font-normal">
            *syarat &amp; ketentuan berlaku
          </p>
        </div>

        {/* Content */}
        <div className="flex gap-10 lg:gap-[60px] items-start">
          {/* Illustration */}
          <div className="flex-1 min-w-0 bg-bg-secondary rounded-[20px] flex items-center justify-center aspect-square max-h-[500px]">
            <div className="w-8 h-8 text-gray-400">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="M21 15l-5-5L5 21" />
              </svg>
            </div>
          </div>

          {/* Form */}
          <div className="flex flex-col gap-8 flex-1 min-w-0 lg:max-w-[592px]">
            <div className="flex flex-col gap-5">
              <TextField label="First Name" value={form.firstName} onChange={set('firstName')} />
              <TextField label="Last Name" value={form.lastName} onChange={set('lastName')} />
              <TextField label="Phone Number" value={form.phone} onChange={set('phone')} />
              <TextField label="Email" value={form.email} onChange={set('email')} />
            </div>
            <button className="bg-brand-bolder text-white font-semibold text-base leading-6 h-12 rounded-lg w-full">
              Submit
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

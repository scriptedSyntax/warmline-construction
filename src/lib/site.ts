export const SITE = {
  name: "Ledanie Construction Ltd.",
  phoneDisplay: "0799 899 588",
  phoneAltDisplay: "0781 827 383",
  phoneTel: "+254799899588",
  phoneAltTel: "+254781827383",
  whatsapp: "254799899588",
  email: "info@ledanieconstruction.com",
  addressLine1: "Octad Court, Riverline Estate",
  addressLine2: "Bypass, Nairobi, Kenya",
};

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${SITE.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

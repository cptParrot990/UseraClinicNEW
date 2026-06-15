export const SITE = {
  name: 'Clínica Dental Marcelo Usera',
  shortName: 'Marcelo Usera Dental',
  address: 'C/ de Marcelo Usera, 102 — 28026 Madrid',
  tel: '913 60 93 09',
  telHref: 'tel:+34913609309',
  whatsapp: '+34 660 19 55 28',
  whatsappHref: 'https://wa.me/34660195528',
  email: 'info@marcelouseradental.es',
  emailHref: 'mailto:info@marcelouseradental.es',
  url: 'https://marcelouseradental.es',
  description:
    'Clínica dental en Usera, Madrid. Primera visita gratis con valoración, diagnóstico y radiografías 3D. Ortodoncia, implantes y diseño de sonrisa sin franquicias — solo doctores.',
  claim: 'No somos franquicia, somos doctores.',
  firstVisit: '1ª visita GRATIS — Valoración · Diagnóstico · Radiografías 3D',
  financing: 'Financiación 24 meses sin intereses',
} as const;

export const NAV_ITEMS = [
  { label: 'Inicio', href: '/#inicio', id: 'inicio' },
  { label: 'Especialidades', href: '/#especialidades', id: 'especialidades' },
  { label: 'Clínica', href: '/#clinica', id: 'clinica' },
  { label: 'Contacto', href: '/#contacto', id: 'contacto' },
] as const;

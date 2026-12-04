import type { Language } from '../i18n/translations';

export type ProfessorId = 'hend' | 'anas' | 'asma' | 'maysoun';

export type CertificateRecipientSelection = 'all' | ProfessorId;

export interface HonoredProfessor {
  id: ProfessorId;
  name: string;
  nameEn: string;
  courseTitle: string;
  courseTitleEn: string;
  courseCode: string;
  accentColor: string;
}

export const HONORED_PROFESSORS: readonly HonoredProfessor[] = [
  {
    id: 'hend',
    name: 'د. هند نبيل',
    nameEn: 'Dr. Hend Nabil',
    courseTitle: 'الصحة والسلامة المهنية',
    courseTitleEn: 'Occupational Health and Safety',
    courseCode: 'OHS-101',
    accentColor: '#00A884',
  },
  {
    id: 'anas',
    name: 'د. أنس الصبري',
    nameEn: 'Dr. Anas Al-Sabri',
    courseTitle: 'الأخلاقيات المهنية',
    courseTitleEn: 'Professional Ethics',
    courseCode: 'ETH',
    accentColor: '#1FA8E0',
  },
  {
    id: 'asma',
    name: 'د. اسماء عبيد',
    nameEn: 'Dr. Asma Obaid',
    courseTitle: 'مقدمة في إدارة الأعمال',
    courseTitleEn: 'Introduction to Business Management',
    courseCode: 'MGT',
    accentColor: '#F2CA66',
  },
  {
    id: 'maysoun',
    name: 'د. ميسون صبحي',
    nameEn: 'Dr. Maysoun Subhi',
    courseTitle: 'مقدمة في نظم المعلومات الحاسوبية',
    courseTitleEn: 'Introduction to Computer Information Systems',
    courseCode: 'CIS',
    accentColor: '#6C7BFF',
  },
] as const;

export const APPRECIATION_CITATION =
  'تقديراً لجهودهم الحثيثة وإسهاماتهم المستمرة في دعم الطلبة وإثراء مسيرتهم التعليمية والإبداعية.';

export const APPRECIATION_CITATION_EN =
  'In sincere appreciation of their dedicated efforts and continuous contributions to supporting students and enriching their educational and creative journey.';

export const APPRECIATION_SIGNER_TITLE = 'إدارة ARTDOM';

export const APPRECIATION_SIGNER_TITLE_EN = 'ARTDOM Management';

export interface LocalizedCertificateCopy {
  ariaLabel: string;
  logoAlt: string;
  title: string;
  leadAll: string;
  leadSingle: string;
  leadAllCanvas: string;
  leadSingleCanvas: string;
  citation: string;
  openQuote: string;
  closeQuote: string;
  signedApproved: string;
  signerTitle: string;
  signatureAriaLabel: string;
  sealSubtitle: string;
  sealCanvasSubtitle: string;
  officialTribute: string;
  platformName: string;
}

export function getCertificateCopy(lang: Language): LocalizedCertificateCopy {
  if (lang === 'en') {
    return {
      ariaLabel: 'Certificate of Appreciation from ARTDOM Management',
      logoAlt: 'ARTDOM Logo',
      title: 'Certificate of Appreciation',
      leadAll:
        'ARTDOM Management extends its highest gratitude and appreciation to our esteemed professors',
      leadSingle: 'ARTDOM Management extends its highest gratitude and appreciation to',
      leadAllCanvas:
        'ARTDOM Management extends its sincere gratitude and appreciation to our esteemed professors',
      leadSingleCanvas: 'ARTDOM Management extends its sincere gratitude and appreciation to',
      citation: APPRECIATION_CITATION_EN,
      openQuote: '“',
      closeQuote: '”',
      signedApproved: 'Signed & Approved',
      signerTitle: APPRECIATION_SIGNER_TITLE_EN,
      signatureAriaLabel: 'ARTDOM Management Signature',
      sealSubtitle: 'Appreciation',
      sealCanvasSubtitle: 'Gratitude & Honor',
      officialTribute: 'Official Tribute by',
      platformName: 'ARTDOM Creative Platform',
    };
  }

  return {
    ariaLabel: 'شهادة شكر وتقدير من إدارة ARTDOM',
    logoAlt: 'شعار ARTDOM',
    title: 'شهادة شكر وتقدير',
    leadAll: 'تتقدم إدارة ARTDOM بأسمى آيات الشكر والعرفان والتقدير إلى أساتذتنا الأفاضل',
    leadSingle: 'تتقدم إدارة ARTDOM بأسمى آيات الشكر والعرفان والتقدير إلى سعادة',
    leadAllCanvas: 'تتقدم إدارة ARTDOM بخالص الشكر والعرفان والتقدير إلى أساتذتنا الأفاضل',
    leadSingleCanvas: 'تتقدم إدارة ARTDOM بخالص الشكر والعرفان والتقدير إلى سعادة',
    citation: APPRECIATION_CITATION,
    openQuote: '«',
    closeQuote: '»',
    signedApproved: 'توقيع واعتماد',
    signerTitle: APPRECIATION_SIGNER_TITLE,
    signatureAriaLabel: 'توقيع إدارة ARTDOM',
    sealSubtitle: 'شكر وتقدير',
    sealCanvasSubtitle: 'تقدير وامتنان',
    officialTribute: 'إهداء رسمي من',
    platformName: 'منصة ARTDOM الإبداعية',
  };
}

export function getProfessorName(prof: HonoredProfessor, lang: Language): string {
  return lang === 'en' ? prof.nameEn : prof.name;
}

export function getProfessorCourseTitle(prof: HonoredProfessor, lang: Language): string {
  return lang === 'en' ? prof.courseTitleEn : prof.courseTitle;
}

export function buildAppreciationShareText(
  selection: CertificateRecipientSelection,
  lang: Language = 'ar',
): string {
  if (lang === 'en') {
    if (selection === 'all') {
      const namesBlock = HONORED_PROFESSORS.map(
        (p) => `• ${p.nameEn} — ${p.courseTitleEn}`,
      ).join('\n');
      return [
        'Certificate of Appreciation — Tribute from ARTDOM',
        '',
        'ARTDOM Management extends its sincere gratitude and appreciation to our esteemed professors:',
        namesBlock,
        '',
        APPRECIATION_CITATION_EN,
        '',
        `Signed by: ${APPRECIATION_SIGNER_TITLE_EN}`,
      ].join('\n');
    }

    const prof = HONORED_PROFESSORS.find((p) => p.id === selection) ?? HONORED_PROFESSORS[0];
    return [
      'Certificate of Appreciation — Tribute from ARTDOM',
      '',
      `ARTDOM Management extends its sincere gratitude and appreciation to: ${prof.nameEn}`,
      `Course: ${prof.courseTitleEn}`,
      '',
      APPRECIATION_CITATION_EN,
      '',
      `Signed by: ${APPRECIATION_SIGNER_TITLE_EN}`,
    ].join('\n');
  }

  if (selection === 'all') {
    const namesBlock = HONORED_PROFESSORS.map((p) => `• ${p.name} — ${p.courseTitle}`).join('\n');
    return [
      'شهادة شكر وتقدير — إهداء من ARTDOM',
      '',
      'تتقدم إدارة ARTDOM بخالص الشكر والتقدير إلى أساتذتنا الأفاضل:',
      namesBlock,
      '',
      APPRECIATION_CITATION,
      '',
      `توقيع: ${APPRECIATION_SIGNER_TITLE}`,
    ].join('\n');
  }

  const prof = HONORED_PROFESSORS.find((p) => p.id === selection) ?? HONORED_PROFESSORS[0];
  return [
    'شهادة شكر وتقدير — إهداء من ARTDOM',
    '',
    `تتقدم إدارة ARTDOM بخالص الشكر والتقدير إلى: ${prof.name}`,
    `مقرر: ${prof.courseTitle}`,
    '',
    APPRECIATION_CITATION,
    '',
    `توقيع: ${APPRECIATION_SIGNER_TITLE}`,
  ].join('\n');
}

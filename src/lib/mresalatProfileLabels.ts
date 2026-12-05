const EDUCATION_FA: Record<string, string> = {
  POSTDOCTORAL: 'فوق‌دکتری',
  DOCTORATE: 'دکتری',
  MASTER: 'کارشناسی ارشد',
  BACHELOR: 'کارشناسی',
  ASSOCIATE_DEGREE: 'کاردانی',
  DIPLOMA: 'دیپلم',
  MIDDLE_SCHOOL: 'راهنمایی',
  STUDENT: 'دانشجو',
  ILLITERATE: 'بی‌سواد',
};

const JOB_FA: Record<string, string> = {
  DOCTOR: 'پزشک',
  EMPLOYEE: 'کارمند',
  FARMER: 'کشاورز',
  MERCHANT: 'بازرگان',
  RETIRED: 'بازنشسته',
  PRODUCTIVE: 'تولیدی',
  SERVICE: 'خدماتی',
  BUILDING: 'ساختمان‌سازی',
  STUDENT: 'دانشجو',
  GOVERNMENT_EMPLOYEE: 'کارمند دولتی',
  HOUSEWIFE: 'خانه‌دار',
  ADVOCACY: 'وکیل',
};

export function formatMresalatProfileCaption(
  caption: string,
  value: string,
  kind: 'education' | 'job',
): string {
  const map = kind === 'education' ? EDUCATION_FA : JOB_FA;
  if (map[value]) return map[value];

  const tail = caption.includes('.') ? caption.split('.').pop() : caption;
  if (tail && map[tail]) return map[tail];

  return caption.includes('Enum') ? value : caption;
}
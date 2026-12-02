import { articles } from '@/content/articles';
import { doctors } from '@/content/doctors';
import { specialties } from '@/content/specialties';
import { services } from '@/content/services';
import type { LocalizedText } from '@/types';

function isNonEmptyLocalized(value: LocalizedText): boolean {
  return Boolean(value.hu?.trim() && value.en?.trim());
}

function collectLocalizedIssues(value: unknown, path: string, issues: string[]): void {
  if (!value || typeof value !== 'object') return;
  const record = value as Record<string, unknown>;
  if (typeof record.hu === 'string' || typeof record.en === 'string') {
    if (!isNonEmptyLocalized(record as LocalizedText)) {
      issues.push(`Hiányos fordítás: ${path}`);
    }
    return;
  }
  for (const [key, child] of Object.entries(record)) {
    if (Array.isArray(child)) {
      child.forEach((item, index) => {
        if (item && typeof item === 'object') collectLocalizedIssues(item, `${path}.${key}[${index}]`, issues);
      });
    } else if (child && typeof child === 'object') {
      collectLocalizedIssues(child, `${path}.${key}`, issues);
    }
  }
}

/**
 * Adatkonzisztencia-ellenőrzés. Unit tesztből és fejlesztői ellenőrzésből hívható.
 * Szándékosan nem fut minden kérésnél, hogy a build maradjon gyors.
 */
export function validateContent(): string[] {
  const issues: string[] = [];

  const specialtyIds = new Set(specialties.map((item) => item.id));
  const specialtySlugs = new Set(specialties.map((item) => item.slug));
  if (specialtyIds.size !== specialties.length) issues.push('Ismétlődő szakterület-id.');
  if (specialtySlugs.size !== specialties.length) issues.push('Ismétlődő szakterület-slug.');
  if (specialties.length < 8) issues.push('Legalább 8 szakterület szükséges.');

  const doctorIds = new Set(doctors.map((item) => item.id));
  const doctorSlugs = new Set(doctors.map((item) => item.slug));
  if (doctorIds.size !== doctors.length) issues.push('Ismétlődő orvos-id.');
  if (doctorSlugs.size !== doctors.length) issues.push('Ismétlődő orvos-slug.');
  if (doctors.length < 12) issues.push('Legalább 12 orvos szükséges.');

  const serviceIds = new Set(services.map((item) => item.id));
  const serviceSlugs = new Set(services.map((item) => item.slug));
  if (serviceIds.size !== services.length) issues.push('Ismétlődő szolgáltatás-id.');
  if (serviceSlugs.size !== services.length) issues.push('Ismétlődő szolgáltatás-slug.');
  if (services.length < 24) issues.push('Legalább 24 szolgáltatás szükséges.');
  if (articles.length < 6) issues.push('Legalább 6 cikk szükséges.');

  for (const specialty of specialties) {
    collectLocalizedIssues(specialty, `specialty:${specialty.id}`, issues);
    if (!specialty.faq.length) issues.push(`Hiányzó GYIK: ${specialty.id}`);
  }

  for (const doctor of doctors) {
    collectLocalizedIssues(doctor, `doctor:${doctor.id}`, issues);
    if (!doctor.specialtyIds.length) issues.push(`Nincs szakterület: ${doctor.id}`);
    for (const id of doctor.specialtyIds) {
      if (!specialtyIds.has(id)) issues.push(`Nem létező szakterület: ${doctor.id} -> ${id}`);
    }
    if (!doctor.languages.length) issues.push(`Nincs nyelv: ${doctor.id}`);
    if (!doctor.portrait.startsWith('/images/')) issues.push(`Érvénytelen portré: ${doctor.id}`);
    for (const block of doctor.schedule.blocks) {
      if (!/^\d{2}:\d{2}$/.test(block.start) || !/^\d{2}:\d{2}$/.test(block.end)) {
        issues.push(`Érvénytelen rendelési idő: ${doctor.id}`);
      }
      if (block.start >= block.end) issues.push(`Fordított rendelési idő: ${doctor.id}`);
    }
  }

  for (const service of services) {
    collectLocalizedIssues(service, `service:${service.id}`, issues);
    if (!specialtyIds.has(service.specialtyId)) {
      issues.push(`Nem létező szakterület: ${service.id} -> ${service.specialtyId}`);
    }
    if (!service.doctorIds.length) issues.push(`Nincs orvos: ${service.id}`);
    for (const id of service.doctorIds) {
      if (!doctorIds.has(id)) issues.push(`Nem létező orvos: ${service.id} -> ${id}`);
      const doctor = doctors.find((item) => item.id === id);
      if (doctor && !doctor.specialtyIds.includes(service.specialtyId)) {
        const serviceSpecialty = specialties.find((item) => item.id === service.specialtyId);
        const doctorSpecialties = doctor.specialtyIds
          .map((specialtyId) => specialties.find((item) => item.id === specialtyId)?.name.hu)
          .join(', ');
        issues.push(
          `Orvos-szakterület eltérés: ${service.id} (${serviceSpecialty?.name.hu}) -> ${id} (${doctorSpecialties})`,
        );
      }
    }
    if (!Number.isFinite(service.price) || service.price <= 0) issues.push(`Érvénytelen ár: ${service.id}`);
    if (!Number.isFinite(service.durationMinutes) || service.durationMinutes <= 0) {
      issues.push(`Érvénytelen időtartam: ${service.id}`);
    }
    if (!service.image.startsWith('/images/')) issues.push(`Érvénytelen kép: ${service.id}`);
  }

  for (const article of articles) {
    collectLocalizedIssues(article, `article:${article.id}`, issues);
    if (!article.sections.length) issues.push(`Üres cikk: ${article.id}`);
    if (!article.coverImage.startsWith('/images/')) issues.push(`Érvénytelen borítókép: ${article.id}`);
    for (const source of article.sources) {
      try {
        new URL(source.url);
      } catch {
        issues.push(`Érvénytelen forrás: ${article.id} -> ${source.url}`);
      }
    }
  }

  return issues;
}

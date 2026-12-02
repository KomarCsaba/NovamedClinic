import type { AvailabilityTag } from '@/content';
import type { Doctor } from '@/types';

/**
 * Elérhetőségi címkék a rendelési időből. Külön, tartalomfüggetlen modulban,
 * hogy a kliensoldali szűrők ne húzzák be a teljes tartalom gráfot.
 */
export function getAvailabilityTags(doctor: Doctor): AvailabilityTag[] {
  const tags = new Set<AvailabilityTag>();
  if (doctor.schedule.weekdays.some((day) => day >= 1 && day <= 5)) tags.add('weekday');
  if (doctor.schedule.weekdays.includes(6) || doctor.schedule.weekdays.includes(0)) tags.add('weekend');
  if (doctor.schedule.blocks.some((block) => block.end >= '18:00')) tags.add('evening');
  return [...tags];
}

export function getPrimaryScheduleLabel(doctor: Doctor, locale: 'hu' | 'en'): string {
  const names =
    locale === 'hu'
      ? ['vasárnap', 'hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat']
      : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const days = [...doctor.schedule.weekdays]
    .sort((a, b) => a - b)
    .map((day) => names[day])
    .join(locale === 'hu' ? ', ' : ', ');
  const blocks = doctor.schedule.blocks.map((block) => `${block.start}–${block.end}`).join(' · ');
  return `${days} · ${blocks}`;
}

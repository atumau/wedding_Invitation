import { WeddingEvent, formatEventVenue, wedding } from '@/data/weddingConfig';

const pad = (n: number) => String(n).padStart(2, '0');

function localStamp(date: string, time: string): string {
  const [y, m, d] = date.split('-').map(Number);
  const [hh, mm] = time.split(':').map(Number);
  return `${y}${pad(m)}${pad(d)}T${pad(hh || 0)}${pad(mm || 0)}00`;
}

function dateStamp(date: string, addDays = 0): string {
  const [y, m, d] = date.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + addDays));
  return `${dt.getUTCFullYear()}${pad(dt.getUTCMonth() + 1)}${pad(dt.getUTCDate())}`;
}

function addTwoHours(date: string, time: string): string {
  const [y, m, d] = date.split('-').map(Number);
  const [hh, mm] = time.split(':').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, (hh || 0) + 2, mm || 0));
  return `${dt.getUTCFullYear()}${pad(dt.getUTCMonth() + 1)}${pad(dt.getUTCDate())}T${pad(
    dt.getUTCHours()
  )}${pad(dt.getUTCMinutes())}00`;
}

export function googleCalendarUrl(event: WeddingEvent): string {
  const start: string = event.start;
  const end: string = event.end;
  const dates =
    start === 'TODO_TIME'
      ? `${dateStamp(event.date)}/${dateStamp(event.date, 1)}`
      : `${localStamp(event.date, start)}/${
          end === 'TODO_TIME'
            ? addTwoHours(event.date, start)
            : localStamp(event.date, end)
        }`;

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${event.name} · ${wedding.couple.headline}`,
    dates,
    ctz: wedding.timezone,
    details: `${event.description}\n\n${wedding.couple.headline}`,
    location: formatEventVenue(event),
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function makeIcs(events: WeddingEvent[]): string {
  const escape = (s: string) =>
    s
      .replace(/\\/g, '\\\\')
      .replace(/\n/g, '\\n')
      .replace(/,/g, '\\,')
      .replace(/;/g, '\\;');

  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const rows = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding Invitation//Ashutosh and Khushi//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
  ];

  for (const event of events) {
    const start: string = event.start;
    const end: string = event.end;
    const allDay = start === 'TODO_TIME';
    const dtStart = allDay
      ? `DTSTART;VALUE=DATE:${dateStamp(event.date)}`
      : `DTSTART;TZID=${wedding.timezone}:${localStamp(event.date, start)}`;
    const dtEnd = allDay
      ? `DTEND;VALUE=DATE:${dateStamp(event.date, 1)}`
      : `DTEND;TZID=${wedding.timezone}:${
          end === 'TODO_TIME'
            ? addTwoHours(event.date, start)
            : localStamp(event.date, end)
        }`;

    rows.push(
      'BEGIN:VEVENT',
      `UID:${event.id}-${event.date}@ashutosh-khushi-wedding`,
      `DTSTAMP:${stamp}`,
      dtStart,
      dtEnd,
      `SUMMARY:${escape(event.name)} - ${escape(wedding.couple.headline)}`,
      `DESCRIPTION:${escape(event.description)}\\n${escape(wedding.invitation)}`,
      `LOCATION:${escape(formatEventVenue(event))}`,
      `GEO:${wedding.venue.latitude};${wedding.venue.longitude}`,
      'BEGIN:VALARM',
      'TRIGGER:-P1D',
      'ACTION:DISPLAY',
      'DESCRIPTION:Wedding ceremony tomorrow',
      'END:VALARM',
      'BEGIN:VALARM',
      'TRIGGER:-PT2H',
      'ACTION:DISPLAY',
      'DESCRIPTION:Wedding ceremony in two hours',
      'END:VALARM',
      'END:VEVENT'
    );
  }

  rows.push('END:VCALENDAR');
  return rows.join('\r\n');
}

export function downloadIcs(events: WeddingEvent[]): void {
  const blob = new Blob([makeIcs(events)], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download =
    events.length === 1 ? `${events[0].id}.ics` : 'ashutosh-khushi-wedding.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

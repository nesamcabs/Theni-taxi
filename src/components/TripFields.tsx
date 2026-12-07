import type { MouseEvent } from 'react';
import { LocationField } from '@/components/LocationField';
import { defaultScheduledAt, type BookingDraft } from '@/lib/bookingDraft';

const pad = (n: number) => String(n).padStart(2, '0');
const dayKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

function openPicker(e: MouseEvent<HTMLInputElement>) {
  try {
    e.currentTarget.showPicker();
  } catch {
    /* older browsers open their own picker on tap */
  }
}

/** Pickup, drop, date and time, laid out as on People Taxi. Used by the home card and the booking page. */
export function TripFields({ idPrefix, draft, onChange }: { idPrefix: string; draft: BookingDraft; onChange: (patch: Partial<BookingDraft>) => void }) {
  const [day = '', time = ''] = draft.scheduledAt.split('T');
  const when = new Date(draft.scheduledAt);
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dayTag = day === dayKey(new Date()) ? 'Today' : day === dayKey(tomorrow) ? 'Tomorrow' : '';

  return (
    <div className="ride-fields">
      <div className="ride-places">
        <div className="ride-place ride-place--from">
          <LocationField id={`${idPrefix}-pickup`} label="Pickup location" placeholder="City, area or landmark" value={draft.pickup} onChange={(p) => onChange({ pickup: p })} allowCurrentLocation locate />
        </div>
        <div className="ride-place ride-place--to">
          <LocationField id={`${idPrefix}-drop`} label="Drop location" placeholder="City, area or landmark" value={draft.drop} onChange={(p) => onChange({ drop: p })} allowCurrentLocation locate />
        </div>
        <button type="button" className="ride-swap" aria-label="Swap pickup and drop" onClick={() => onChange({ pickup: draft.drop, drop: draft.pickup })}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 4v16M4 16l4 4 4-4M16 20V4M12 8l4-4 4 4" />
          </svg>
        </button>
      </div>

      <div className="ride-when">
        <label className="ride-cell">
          {dayTag ? <em>{dayTag}</em> : null}
          <span>Pickup date</span>
          <strong>{`${pad(when.getDate())}-${pad(when.getMonth() + 1)}-${when.getFullYear()}`}</strong>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM4 10h16M8 3v4M16 3v4" />
          </svg>
          <input type="date" aria-label="Pickup date" value={day} min={defaultScheduledAt().slice(0, 10)} onClick={openPicker} onChange={(e) => e.target.value && onChange({ scheduledAt: `${e.target.value}T${time}` })} />
        </label>
        <label className="ride-cell">
          <span>Pickup time</span>
          <strong>{when.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</strong>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2" />
          </svg>
          <input type="time" aria-label="Pickup time" value={time} onClick={openPicker} onChange={(e) => e.target.value && onChange({ scheduledAt: `${day}T${e.target.value}` })} />
        </label>
      </div>
    </div>
  );
}

/** Round trip's return, drawn like the pickup date and time cells. */
export function ReturnCell({ value, min, onChange }: { value: string; min: string; onChange: (value: string) => void }) {
  const when = value ? new Date(value) : null;
  return (
    <label className="ride-cell ride-cell--center">
      <span>Return date &amp; time</span>
      <strong className={when ? undefined : 'is-empty'}>
        {when ? `${pad(when.getDate())}-${pad(when.getMonth() + 1)}-${when.getFullYear()}, ${when.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}` : 'Select date and time'}
      </strong>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <path d="M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM4 10h16M8 3v4M16 3v4" />
      </svg>
      <input type="datetime-local" aria-label="Return date and time" value={value} min={min} onClick={openPicker} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

/** The one extra field some trip types need: return time, rental package or flight number. */
export function TripExtras({ idPrefix, draft, onChange }: { idPrefix: string; draft: BookingDraft; onChange: (patch: Partial<BookingDraft>) => void }) {
  if (draft.tripType === 'Round Trip') {
    return <ReturnCell value={draft.tripEndAt ?? ''} min={draft.scheduledAt} onChange={(v) => onChange({ tripEndAt: v })} />;
  }
  if (draft.tripType === 'Local Rental') {
    return (
      <div className="field">
        <label htmlFor={`${idPrefix}-rental-hours`}>Package</label>
        <select id={`${idPrefix}-rental-hours`} value={draft.rentalHours ?? ''} onChange={(e) => onChange({ rentalHours: e.target.value ? Number(e.target.value) : null })}>
          <option value="">Shortest available</option>
          <option value="4">4 hours / 40 km</option>
          <option value="8">8 hours / 80 km</option>
          <option value="12">12 hours / 120 km</option>
        </select>
      </div>
    );
  }
  if (draft.tripType === 'Airport Taxi') {
    return (
      <div className="field">
        <label htmlFor={`${idPrefix}-flight`}>Flight number (optional)</label>
        <input id={`${idPrefix}-flight`} type="text" placeholder="e.g. 6E 234" value={draft.flight} onChange={(e) => onChange({ flight: e.target.value })} />
      </div>
    );
  }
  return null;
}

export function FindCabIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 13l1.5-4.5A2 2 0 0 1 8.4 7h7.2a2 2 0 0 1 1.9 1.5L19 13m-14 0v5h2v-2h10v2h2v-5m-14 0h14M10 7V4h4v3M7.5 14.5h.01M16.5 14.5h.01" />
    </svg>
  );
}

import type { GeoPlace, TripType } from '@core/types';
import { scheduleProblem } from '@core/utils/bookingRules';

export interface BookingDraft {
  tripType: TripType;
  pickup: GeoPlace | null;
  drop: GeoPlace | null;
  scheduledAt: string;
  tripEndAt: string | null;
  rentalHours: number | null;
  flight: string;
}

const KEY = 'theni_taxi_booking_draft_v1';

export function defaultScheduledAt(): string {
  const d = new Date(Date.now() + 45 * 60000);
  d.setMinutes(Math.ceil(d.getMinutes() / 15) * 15, 0, 0);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function emptyDraft(): BookingDraft {
  return { tripType: 'One Way', pickup: null, drop: null, scheduledAt: defaultScheduledAt(), tripEndAt: null, rentalHours: null, flight: '' };
}

/** What stops this trip from being searched, or '' when it is ready. */
export function tripProblem(draft: BookingDraft): string {
  if (!draft.pickup || !draft.drop) return 'Choose both pickup and drop locations.';
  if (draft.pickup.id === draft.drop.id && draft.pickup.lat === draft.drop.lat) return 'Pickup and drop can’t be the same place.';
  const pickupTime = new Date(draft.scheduledAt);
  const problem = scheduleProblem(pickupTime);
  if (problem) return problem;
  if (draft.tripType === 'Round Trip' && (!draft.tripEndAt || new Date(draft.tripEndAt) <= pickupTime)) return 'Choose when your round trip ends.';
  return '';
}

export function readDraft(): BookingDraft {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return emptyDraft();
    const parsed = JSON.parse(raw) as Partial<BookingDraft>;
    return { ...emptyDraft(), ...parsed };
  } catch {
    return emptyDraft();
  }
}

export function writeDraft(draft: BookingDraft): void {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(draft));
  } catch {
    /* storage blocked — the draft simply isn't remembered across a refresh */
  }
}

export function clearDraft(): void {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}

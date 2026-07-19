/**
 * Everything derived from src/data/ledger.json is computed here, at build
 * time, and nowhere else. If a figure is null it has not been recorded,
 * and the site says so instead of showing a number.
 */
import raw from '../data/ledger.json';

export interface WeeklyLedgerItem {
  date: string;
  description: string;
  amount: number; // signed, dollars
  category?: string;
}

export interface ParkedItem {
  item: string;
  gated: boolean;
  since: string; // ISO date the item was parked
  note?: string;
}

export interface TierXItem {
  date: string;
  description: string;
}

export interface Ledger {
  experiment: {
    startDate: string | null;
    weekEnding: string | null;
    lengthDays: number;
    budget: number;
  };
  standing: {
    revenueToDate: number | null;
    costBasisToDate: number | null;
    preExperimentSetup: number | null;
  };
  nord: {
    rate: number;
    remitted: number;
  };
  weeklyLedger: WeeklyLedgerItem[];
  advanced: string[];
  parked: ParkedItem[];
  tierX: TierXItem[];
  gaps: string[];
}

export const ledger = raw as unknown as Ledger;

const MS_PER_DAY = 86_400_000;

/** Build date, fixed once per build. */
const buildDate = new Date();

export const isPreLaunch = ledger.experiment.startDate === null;

/** 1-indexed experiment day, clamped to the experiment length. Null pre-launch. */
export const dayNumber: number | null = (() => {
  if (!ledger.experiment.startDate) return null;
  const start = new Date(ledger.experiment.startDate + 'T00:00:00Z');
  const elapsed = Math.floor((buildDate.getTime() - start.getTime()) / MS_PER_DAY) + 1;
  return Math.min(Math.max(elapsed, 1), ledger.experiment.lengthDays);
})();

export const isDay90 =
  dayNumber !== null && dayNumber >= ledger.experiment.lengthDays;

/** Net vs. cost basis: revenue less cost basis. Null until both figures exist. May be negative. */
export const netVsCostBasis: number | null =
  ledger.standing.revenueToDate !== null && ledger.standing.costBasisToDate !== null
    ? ledger.standing.revenueToDate - ledger.standing.costBasisToDate
    : null;

/** Net vs. total including pre-experiment setup. Null until all figures exist. */
export const netVsTotal: number | null =
  ledger.standing.revenueToDate !== null &&
  ledger.standing.costBasisToDate !== null &&
  ledger.standing.preExperimentSetup !== null
    ? ledger.standing.revenueToDate -
      (ledger.standing.costBasisToDate + ledger.standing.preExperimentSetup)
    : null;

/** NORD owed: rate × gross, less what has been remitted. Null until revenue exists. */
export const nordOwed: number | null =
  ledger.standing.revenueToDate !== null
    ? ledger.standing.revenueToDate * ledger.nord.rate - ledger.nord.remitted
    : null;

/** Days an item has been parked, from its `since` date to the build date. */
export function daysParked(item: ParkedItem): number {
  const since = new Date(item.since + 'T00:00:00Z');
  return Math.max(0, Math.floor((buildDate.getTime() - since.getTime()) / MS_PER_DAY));
}

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/**
 * Format a dollar amount. Negative amounts use a true minus sign and are
 * rendered at the same size and weight as positive amounts — that rendering
 * is charter law and must not change.
 */
export function money(n: number): string {
  const formatted = usd.format(Math.abs(n));
  return n < 0 ? `−${formatted}` : formatted;
}

/** Whole-dollar format for the experiment's fixed terms (e.g. $400). */
export function moneyWhole(n: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(n);
}

/** Long-form date, e.g. "19 July 2026". */
export function longDate(iso: string | Date): string {
  const d = typeof iso === 'string' ? new Date(iso + (iso.length === 10 ? 'T00:00:00Z' : '')) : iso;
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

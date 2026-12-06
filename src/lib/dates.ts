const SAO_PAULO_TZ = 'America/Sao_Paulo';

/**
 * Returns today's date in America/Sao_Paulo as YYYY-MM-DD so date inputs
 * never default to past dates across client timezones.
 */
export function getTodayIsoSaoPaulo(): string {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: SAO_PAULO_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return formatter.format(new Date());
}

/**
 * Formats YYYY-MM-DD cleanly into Brazilian Portuguese display date (DD/MM/YYYY).
 */
export function formatIsoToBrDate(isoDate: string): string {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return '';
  }
  const [year, month, day] = isoDate.split('-');
  return `${day}/${month}/${year}`;
}

export function isDateBeforeTodaySaoPaulo(isoDate: string): boolean {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return false;
  }
  return isoDate < getTodayIsoSaoPaulo();
}

import { APP_CONFIG } from './config';
import { formatIsoToBrDate } from './dates';

export type PreferredPeriod = 'Manhã' | 'Tarde' | 'Indiferente';

export interface BookingMessagePayload {
  procedureName: string;
  datePreferenceType: 'specific' | 'flexible';
  specificDateIso: string;
  preferredPeriod: PreferredPeriod;
  clientName?: string;
}

export function buildWhatsappBookingMessage(payload: BookingMessagePayload): string {
  const procedure = payload.procedureName.trim() || 'Avaliação estética individual';
  const dateText =
    payload.datePreferenceType === 'flexible' || !payload.specificDateIso
      ? 'A combinar'
      : formatIsoToBrDate(payload.specificDateIso);

  const lines = [
    'Olá, equipe Faine! Gostaria de solicitar um agendamento.',
    '',
    `Procedimento: ${procedure}`,
    `Data de preferência: ${dateText}`,
    `Período: ${payload.preferredPeriod}`,
  ];

  const cleanName = payload.clientName?.trim();
  if (cleanName) {
    lines.push(`Nome: ${cleanName}`);
  }

  lines.push('');
  lines.push('Aguardo confirmação de disponibilidade. Obrigada!');

  return lines.join('\n');
}

export function buildWhatsappUrl(message: string): string {
  return `https://wa.me/${APP_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

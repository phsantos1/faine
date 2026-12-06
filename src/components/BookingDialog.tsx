import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, ExternalLink, ShieldAlert, X } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '../content/services';
import { APP_CONFIG } from '../lib/config';
import {
  getTodayIsoSaoPaulo,
  isDateBeforeTodaySaoPaulo,
} from '../lib/dates';
import {
  buildWhatsappBookingMessage,
  buildWhatsappUrl,
  type PreferredPeriod,
} from '../lib/whatsapp';

interface BookingDialogProps {
  isOpen: boolean;
  initialProcedure?: string;
  onClose: () => void;
}

const PERIOD_OPTIONS: PreferredPeriod[] = ['Manhã', 'Tarde', 'Indiferente'];

export function BookingDialog({
  isOpen,
  initialProcedure,
  onClose,
}: BookingDialogProps) {
  const todayIso = useMemo(() => getTodayIsoSaoPaulo(), []);
  const [procedureName, setProcedureName] = useState<string>(
    initialProcedure || 'Avaliação estética individual'
  );
  const [datePreferenceType, setDatePreferenceType] = useState<
    'specific' | 'flexible'
  >('specific');
  const [specificDateIso, setSpecificDateIso] = useState<string>(todayIso);
  const [preferredPeriod, setPreferredPeriod] =
    useState<PreferredPeriod>('Manhã');
  const [clientName, setClientName] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const firstInputRef = useRef<HTMLSelectElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setProcedureName(initialProcedure || 'Avaliação estética individual');
    setCopied(false);
  }, [initialProcedure, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      firstInputRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, onClose]);

  const dateInvalid =
    datePreferenceType === 'specific' &&
    (!specificDateIso || isDateBeforeTodaySaoPaulo(specificDateIso));

  const formattedMessage = useMemo(
    () =>
      buildWhatsappBookingMessage({
        procedureName,
        datePreferenceType,
        specificDateIso: dateInvalid ? '' : specificDateIso,
        preferredPeriod,
        clientName,
      }),
    [procedureName, datePreferenceType, dateInvalid, specificDateIso, preferredPeriod, clientName]
  );

  const whatsappUrl = useMemo(
    () => buildWhatsappUrl(formattedMessage),
    [formattedMessage]
  );

  if (!isOpen) {
    return null;
  }

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#292522]/70 p-4 backdrop-blur-sm sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-dialog-title"
        className="relative max-h-[92svh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#292522]/15 bg-[#FAF8F5] p-6 text-[#292522] shadow-2xl sm:p-9"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#292522]/12 pb-5">
          <div>
            <p className="eyebrow-editorial text-[#856363]">
              Agendamento guiado
            </p>
            <h2
              id="booking-dialog-title"
              className="mt-2 font-display text-3xl font-normal text-[#292522]"
            >
              Solicitar horário na Faine
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de agendamento"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#292522]/15 text-[#59483D] transition-colors hover:bg-[#EEE4DD] hover:text-[#292522]"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        {/* Form fields */}
        <div className="mt-6 space-y-6">
          {/* Step 1: Procedure */}
          <div>
            <label
              htmlFor="booking-procedure"
              className="block text-xs font-medium uppercase tracking-[0.16em] text-[#59483D]"
            >
              01 · Procedimento ou ritual desejado
            </label>
            <select
              ref={firstInputRef}
              id="booking-procedure"
              value={procedureName}
              onChange={(e) => setProcedureName(e.target.value)}
              className="mt-2 w-full border border-[#292522]/25 bg-white px-4 py-3 text-base text-[#292522] sm:text-sm"
            >
              <option value="Avaliação estética individual">
                Avaliação estética individual (indicação personalizada)
              </option>
              {SERVICE_CATEGORIES.map((category) => (
                <optgroup
                  key={category.id}
                  label={`${category.index} — ${category.title}`}
                >
                  {SERVICES.filter((s) => s.category === category.id).map(
                    (service) => (
                      <option key={service.id} value={service.name}>
                        {service.name} ({service.price}
                        {service.duration ? ` · ${service.duration}` : ''})
                      </option>
                    )
                  )}
                </optgroup>
              ))}
            </select>
          </div>

          {/* Step 2: Date preference */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <span className="block text-xs font-medium uppercase tracking-[0.16em] text-[#59483D]">
                02 · Data de preferência
              </span>
              <div className="mt-2 flex border border-[#292522]/20">
                <button
                  type="button"
                  onClick={() => setDatePreferenceType('specific')}
                  className={`flex-1 cursor-pointer py-2.5 text-xs uppercase tracking-[0.12em] transition-colors ${
                    datePreferenceType === 'specific'
                      ? 'bg-[#292522] text-[#FAF8F5]'
                      : 'bg-transparent text-[#59483D] hover:bg-[#EEE4DD]'
                  }`}
                >
                  Escolher data
                </button>
                <button
                  type="button"
                  onClick={() => setDatePreferenceType('flexible')}
                  className={`flex-1 cursor-pointer border-l border-[#292522]/20 py-2.5 text-xs uppercase tracking-[0.12em] transition-colors ${
                    datePreferenceType === 'flexible'
                      ? 'bg-[#292522] text-[#FAF8F5]'
                      : 'bg-transparent text-[#59483D] hover:bg-[#EEE4DD]'
                  }`}
                >
                  A combinar
                </button>
              </div>

              {datePreferenceType === 'specific' ? (
                <div className="mt-2.5">
                  <input
                    type="date"
                    aria-label="Data desejada em Formiga, MG"
                    min={todayIso}
                    value={specificDateIso}
                    onChange={(e) => setSpecificDateIso(e.target.value)}
                    className="w-full border border-[#292522]/25 bg-white px-3.5 py-2.5 text-base text-[#292522] tabular-nums sm:text-sm"
                  />
                  {dateInvalid ? (
                    <p className="mt-1.5 text-xs text-[#856363]">
                      Selecione uma data a partir de hoje (horário de Brasília).
                    </p>
                  ) : null}
                </div>
              ) : null}
            </div>

            {/* Step 3: Period */}
            <div>
              <span className="block text-xs font-medium uppercase tracking-[0.16em] text-[#59483D]">
                03 · Período preferido
              </span>
              <div className="mt-2 grid grid-cols-3 border border-[#292522]/20">
                {PERIOD_OPTIONS.map((period, idx) => (
                  <button
                    key={period}
                    type="button"
                    onClick={() => setPreferredPeriod(period)}
                    className={`cursor-pointer py-2.5 text-xs uppercase tracking-[0.1em] transition-colors ${
                      idx > 0 ? 'border-l border-[#292522]/20' : ''
                    } ${
                      preferredPeriod === period
                        ? 'bg-[#292522] text-[#FAF8F5]'
                        : 'bg-transparent text-[#59483D] hover:bg-[#EEE4DD]'
                    }`}
                  >
                    {period}
                  </button>
                ))}
              </div>

              {/* Optional Name */}
              <div className="mt-3">
                <label
                  htmlFor="booking-client-name"
                  className="sr-only"
                >
                  Seu nome (opcional)
                </label>
                <input
                  id="booking-client-name"
                  type="text"
                  placeholder="Seu primeiro nome (opcional)"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  maxLength={60}
                  className="w-full border border-[#292522]/25 bg-white px-3.5 py-2.5 text-base text-[#292522] placeholder:text-[#7B6C66] sm:text-sm"
                />
              </div>
            </div>
          </div>

          {/* Step 4: Message preview */}
          <div className="rounded-2xl border border-[#292522]/15 bg-[#EEE4DD]/55 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="eyebrow-editorial text-[#856363]">
                Prévia da mensagem para WhatsApp
              </p>
              <span className="text-[11px] text-[#7B6C66] tabular-nums">
                {APP_CONFIG.whatsappDisplay}
              </span>
            </div>
            <pre className="mt-3 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#292522] sm:text-sm">
              {formattedMessage}
            </pre>
          </div>

          {/* Demo mode safeguard */}
          {APP_CONFIG.demoMode ? (
            <div className="flex items-start gap-3 rounded-2xl border border-[#856363]/35 bg-[#EEE4DD] px-4 py-3.5 text-xs leading-relaxed text-[#59483D]">
              <ShieldAlert
                className="mt-0.5 h-4 w-4 shrink-0 text-[#856363]"
                strokeWidth={1.6}
              />
              <div>
                <p className="font-medium text-[#292522]">
                  Modo demonstração ativo
                </p>
                <p className="mt-0.5">
                  O disparo direto para o WhatsApp da clínica fica bloqueado
                  nesta pré-visualização para evitar envios acidentais. Você
                  pode copiar a mensagem formatada abaixo.
                </p>
              </div>
            </div>
          ) : null}

          {/* Actions */}
          <div className="flex flex-col-reverse gap-3 border-t border-[#292522]/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={handleCopyMessage}
              className="btn-editorial cursor-pointer rounded-full border border-[#292522] px-6 py-3.5 text-[#292522] hover:bg-[#EEE4DD]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#856363]" />
                  <span>Mensagem copiada</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
                  <span>Copiar mensagem</span>
                </>
              )}
            </button>

            {APP_CONFIG.demoMode ? (
              <button
                type="button"
                disabled
                aria-disabled="true"
                title="Desative APP_CONFIG.demoMode para liberar envio real ao WhatsApp"
                className="btn-editorial cursor-not-allowed rounded-full border border-[#292522]/20 bg-[#292522]/15 px-6 py-3.5 text-[#59483D]"
              >
                <span>Envio direto bloqueado (Demo)</span>
              </button>
            ) : (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial rounded-full bg-[#856363] px-6 py-3.5 text-[#FAF8F5] hover:bg-[#59483D]"
              >
                <span>Enviar no WhatsApp</span>
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenBooking: (preselectedService?: string) => void;
}

const NAV_ITEMS = [
  { label: 'Procedimentos', href: '#procedimentos' },
  { label: 'A clínica', href: '#manifesto' },
  { label: 'Especialistas', href: '#profissionais' },
  { label: 'Bem-estar', href: '#bem-estar' },
  { label: 'Galeria', href: '#galeria-instagram' },
  { label: 'Contato', href: '#localizacao' },
] as const;

export function FaineWordmark({ light = false }: { light?: boolean }) {
  const strokeColor = light ? '#FAF8F5' : '#292522';
  return (
    <span className="inline-flex items-center select-none">
      <svg
        width="96"
        height="22"
        viewBox="0 0 132 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-[19px] w-auto"
      >
        <path
          d="M2 27V3H18M2 14.5H14.5"
          stroke={strokeColor}
          strokeWidth="1.6"
          strokeLinecap="square"
        />
        <path
          d="M28 27L38.5 3L49 27"
          stroke={strokeColor}
          strokeWidth="1.6"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M62 3V27"
          stroke={strokeColor}
          strokeWidth="1.6"
          strokeLinecap="square"
        />
        <path
          d="M77 27V3L95 27V3"
          stroke={strokeColor}
          strokeWidth="1.6"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M126 3H110V27H126M110 14.5H123"
          stroke={strokeColor}
          strokeWidth="1.6"
          strokeLinecap="square"
        />
      </svg>
      <span className="sr-only">Faine Clínica de Estética</span>
    </span>
  );
}

export function Header({ onOpenBooking }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const headerOffset = 78;
      const top =
        target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'border-b border-[#292522]/10 bg-[#FAF8F5]/95 py-3.5 backdrop-blur-md shadow-[0_4px_24px_rgba(41,37,34,0.04)]'
            : 'border-b border-[#292522]/8 bg-[#FAF8F5] py-4'
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#hero');
            }}
            className="shrink-0 whitespace-nowrap py-1"
            aria-label="Ir para o início — Faine Clínica de Estética"
          >
            <FaineWordmark />
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-6 lg:flex xl:gap-8"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="whitespace-nowrap shrink-0 text-[13px] font-medium text-[#59483D] transition-colors hover:text-[#292522]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="btn-editorial shrink-0 cursor-pointer rounded-full bg-[#856363] px-6 py-2.5 text-[#FAF8F5] hover:bg-[#59483D]"
            >
              Agendar
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#292522]/15 text-[#292522] transition-colors hover:bg-[#EEE4DD] lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#FAF8F5] px-6 py-6 text-[#292522] lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-[#292522]/12 pb-4">
            <FaineWordmark />
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => {
                setMobileOpen(false);
                menuButtonRef.current?.focus();
              }}
              aria-label="Fechar menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#292522]/20 text-[#292522]"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          <nav aria-label="Menu móvel" className="my-auto flex flex-col gap-4 py-8">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="group flex items-baseline justify-between border-b border-[#292522]/10 pb-3.5"
              >
                <span className="font-display text-[2.2rem] font-normal leading-none tracking-tight text-[#292522] group-hover:italic group-hover:text-[#856363]">
                  {item.label}
                </span>
                <span className="text-[11px] tracking-[0.2em] text-[#856363] tabular-nums">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-4 border-t border-[#292522]/12 pt-5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="btn-editorial w-full rounded-full bg-[#856363] py-4 text-[#FAF8F5]"
            >
              Agendar avaliação
            </button>
            <p className="text-center text-[10px] uppercase tracking-[0.22em] text-[#7B6C66]">
              Central Shopping · Formiga — MG
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}

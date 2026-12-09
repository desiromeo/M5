import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { AppHomeStep } from './components/AppHomeStep';
import { EditorialShowcase } from './components/EditorialShowcase';
import { RsvpSteps } from './components/RsvpSteps';
import { TopBar } from './components/TopBar';
import {
  INITIAL_RSVP,
  RsvpData,
  StepId,
  STEP_LABELS,
  STEP_ORDER,
  WEDDING_INFO,
} from './types/wedding';
import { generateTicketCode } from './utils/ticket';

const STORAGE_KEY = 'gd_wedding_rsvp_v1';

function loadSavedRsvp(): { rsvp: RsvpData; hasTicket: boolean } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { rsvp: INITIAL_RSVP, hasTicket: false };
    const parsed = JSON.parse(raw) as RsvpData;
    if (parsed && parsed.ticketCode && parsed.fullName) {
      return { rsvp: parsed, hasTicket: true };
    }
  } catch {
    // Ignore storage read errors
  }
  return { rsvp: INITIAL_RSVP, hasTicket: false };
}

export default function App() {
  const [{ rsvp: initialRsvp, hasTicket: initialHasTicket }] = useState(() =>
    loadSavedRsvp(),
  );

  const [rsvp, setRsvp] = useState<RsvpData>(initialRsvp);
  const [hasSavedTicket, setHasSavedTicket] = useState<boolean>(initialHasTicket);
  const [step, setStep] = useState<StepId>('home');
  const [showcaseTab, setShowcaseTab] = useState<'couple' | 'venue' | 'schedule'>(
    'couple',
  );
  const [infoModal, setInfoModal] = useState<'venue' | 'schedule' | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  const handleUpdateRsvp = (patch: Partial<RsvpData>) => {
    setRsvp((prev) => ({ ...prev, ...patch }));
  };

  const handleNext = () => {
    const idx = STEP_ORDER.indexOf(step);
    if (idx === -1 || idx >= STEP_ORDER.length - 1) return;
    const nextStep = STEP_ORDER[idx + 1];

    if (nextStep === 'ticket') {
      const code = generateTicketCode(
        rsvp.fullName,
        rsvp.phoneDigits,
        rsvp.family,
      );
      const completed: RsvpData = {
        ...rsvp,
        ticketCode: code,
        createdAt: new Date().toISOString(),
      };
      setRsvp(completed);
      setHasSavedTicket(true);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
      } catch {
        // Ignore storage write errors
      }
    }

    setStep(nextStep);
  };

  const handleBack = () => {
    const idx = STEP_ORDER.indexOf(step);
    if (idx > 0) {
      setStep(STEP_ORDER[idx - 1]);
    }
  };

  const handleResetRsvp = () => {
    setRsvp(INITIAL_RSVP);
    setHasSavedTicket(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setStep('identity');
  };

  const handleTopBarDrawer = (drawer: 'venue' | 'schedule' | null) => {
    if (drawer) {
      setShowcaseTab(drawer);
      setInfoModal(drawer);
    } else {
      setShowcaseTab('couple');
      setInfoModal(null);
    }
  };

  const wizardSteps = STEP_ORDER.slice(1); // identity..ticket
  const currentWizardIdx = wizardSteps.indexOf(step);

  return (
    <div className="min-h-screen flex flex-col bg-[#160D09] text-[#FAF5EF] relative">
      {/* Visible Flowing Chocolate Silk Image + Fine-Grain Espresso Paper Texture */}
      <div
        aria-hidden="true"
        className="no-print fixed inset-0 pointer-events-none"
      >
        <img
          src={WEDDING_INFO.images.chocolateSilk}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 22% 14%, rgba(154, 67, 41, 0.22), transparent 48%), linear-gradient(to bottom, rgba(20, 14, 11, 0.56), rgba(20, 14, 11, 0.86))',
          }}
        />
        <svg className="absolute inset-0 w-full h-full opacity-[0.06] mix-blend-overlay">
          <filter id="espresso-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#espresso-grain)" />
        </svg>
      </div>

      <TopBar
        currentStep={step}
        hasTicket={hasSavedTicket}
        activeDrawer={infoModal}
        onSelectStep={setStep}
        onBack={handleBack}
        onToggleDrawer={handleTopBarDrawer}
      />

      {/* Info Modal for Venue & Schedule */}
      {infoModal && (
        <div
          className={`no-print fixed inset-0 z-40 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-4 ${
            step !== 'home' ? 'lg:hidden' : ''
          }`}
          onClick={() => setInfoModal(null)}
        >
          <div
            className="w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-3xl bg-[#1C100B] border border-[#FFD3B6]/22 p-5 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setInfoModal(null)}
              aria-label="Fermer"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#2B1A12] text-[#FAF5EF] flex items-center justify-center hover:bg-[#FFD3B6] hover:text-[#1B100B] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <EditorialShowcase
              activeTab={showcaseTab}
              onTabChange={(t) => setShowcaseTab(t)}
            />
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-10 lg:py-12">
        {step === 'home' ? (
          <AppHomeStep
            hasSavedTicket={hasSavedTicket}
            onStartRsvp={() => setStep('identity')}
            onViewTicket={() => setStep('ticket')}
            onOpenInfo={(tab) => {
              setShowcaseTab(tab);
              setInfoModal(tab);
            }}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Desktop Left Column: Borderless Portrait & Event Details */}
            <div className="hidden lg:block lg:col-span-5">
              <EditorialShowcase
                activeTab={showcaseTab}
                onTabChange={(t) => {
                  setShowcaseTab(t);
                  setInfoModal(t === 'couple' ? null : t);
                }}
              />
            </div>

            {/* Right / Mobile Wizard Steps */}
            <div className="lg:col-span-7 max-w-2xl w-full mx-auto lg:mx-0">
              <nav
                aria-label="Étapes de création du billet"
                className="no-print hidden lg:flex items-center justify-between gap-2 pb-6 mb-7 border-b border-[#FFD3B6]/14"
              >
                {wizardSteps.map((s, idx) => {
                  const isActive = s === step;
                  const isAccessible =
                    idx <= currentWizardIdx || (s === 'ticket' && hasSavedTicket);
                  return (
                    <button
                      key={s}
                      type="button"
                      disabled={!isAccessible}
                      onClick={() => isAccessible && setStep(s)}
                      className={`text-xs font-medium whitespace-nowrap transition-colors pb-1 border-b ${
                        isActive
                          ? 'text-[#FAF5EF] border-[#FFD3B6]'
                          : isAccessible
                            ? 'text-[#D7C3B3] border-transparent hover:text-[#FAF5EF]'
                            : 'text-[#D7C3B3]/35 border-transparent cursor-not-allowed'
                      }`}
                    >
                      <span className="font-mono text-[11px] mr-1.5 text-[#FFD3B6]/80 tabular-nums">
                        0{idx + 1}
                      </span>
                      {STEP_LABELS[s]}
                    </button>
                  );
                })}
              </nav>

              <RsvpSteps
                step={step}
                rsvp={rsvp}
                onUpdateRsvp={handleUpdateRsvp}
                onNext={handleNext}
                onBack={handleBack}
                onGoToStep={setStep}
                onResetRsvp={handleResetRsvp}
              />
            </div>
          </div>
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="no-print relative z-10 border-t border-[#FFD3B6]/12 py-5 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#D7C3B3]">
          <span>
            Grâce &amp; David · Samedi 13 mars 2027 · Salle Les Jardins, Gombe
          </span>
          <span className="text-[#D7C3B3]/75">Par Joe Desiromeo &amp; Kandolo</span>
        </div>
      </footer>
    </div>
  );
}

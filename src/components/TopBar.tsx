import { ChevronLeft } from 'lucide-react';
import { StepId, STEP_ORDER } from '../types/wedding';

interface TopBarProps {
  currentStep: StepId;
  hasTicket: boolean;
  activeDrawer: 'venue' | 'schedule' | null;
  onSelectStep: (step: StepId) => void;
  onBack: () => void;
  onToggleDrawer: (drawer: 'venue' | 'schedule' | null) => void;
}

export function TopBar({
  currentStep,
  hasTicket,
  activeDrawer,
  onSelectStep,
  onBack,
  onToggleDrawer,
}: TopBarProps) {
  const stepIndex = STEP_ORDER.indexOf(currentStep);
  const progressSteps = STEP_ORDER.slice(1);

  return (
    <header className="no-print sticky top-0 z-30 h-14 lg:h-16 border-b border-[#FFD3B6]/12 bg-[#160D09]/82 backdrop-blur-md">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark + Mobile Back */}
        <div className="flex items-center gap-1.5 shrink-0">
          {currentStep !== 'home' && (
            <button
              type="button"
              onClick={onBack}
              aria-label="Retour à l'étape précédente"
              className="lg:hidden min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center rounded-full text-[#FAF5EF] hover:bg-[#FFD3B6]/12 transition-colors focus-visible:outline-2 focus-visible:outline-[#FFD3B6]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              onToggleDrawer(null);
              onSelectStep('home');
            }}
            className="font-display text-xl lg:text-2xl font-semibold tracking-tight text-[#FAF5EF] whitespace-nowrap shrink-0 hover:text-[#FFD3B6] transition-colors focus-visible:outline-2 focus-visible:outline-[#FFD3B6] rounded-sm"
          >
            Grâce &amp; <em className="italic font-normal text-[#FFD3B6]">David</em>
          </button>
        </div>

        {/* Mobile compact progress indicator when inside wizard */}
        {currentStep !== 'home' && (
          <div
            className="flex lg:hidden items-center gap-1.5"
            aria-label={`Étape ${stepIndex} sur ${progressSteps.length}`}
          >
            {progressSteps.map((step, idx) => {
              const active = idx + 1 === stepIndex;
              const completed = idx + 1 < stepIndex;
              return (
                <span
                  key={step}
                  className={`h-1 rounded-full transition-all duration-200 ${
                    active
                      ? 'w-6 bg-[#FFD3B6]'
                      : completed
                        ? 'w-2.5 bg-[#FFD3B6]/55'
                        : 'w-2 bg-[#FFD3B6]/20'
                  }`}
                />
              );
            })}
          </div>
        )}

        {/* Zone 2: Desktop single-line text navigation links */}
        <nav className="hidden lg:flex items-center gap-7 text-xs uppercase tracking-[0.18em] font-medium text-[#D7C3B3]">
          <button
            type="button"
            onClick={() => {
              onToggleDrawer(null);
              onSelectStep('home');
            }}
            className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors focus-visible:outline-2 focus-visible:outline-[#FFD3B6] ${
              currentStep === 'home' && !activeDrawer
                ? 'text-[#FAF5EF] border-[#FFD3B6]'
                : 'border-transparent hover:text-[#FAF5EF]'
            }`}
          >
            Invitation
          </button>
          <button
            type="button"
            onClick={() =>
              onToggleDrawer(activeDrawer === 'venue' ? null : 'venue')
            }
            className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors focus-visible:outline-2 focus-visible:outline-[#FFD3B6] ${
              activeDrawer === 'venue'
                ? 'text-[#FAF5EF] border-[#FFD3B6]'
                : 'border-transparent hover:text-[#FAF5EF]'
            }`}
          >
            Lieu
          </button>
          <button
            type="button"
            onClick={() =>
              onToggleDrawer(activeDrawer === 'schedule' ? null : 'schedule')
            }
            className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors focus-visible:outline-2 focus-visible:outline-[#FFD3B6] ${
              activeDrawer === 'schedule'
                ? 'text-[#FAF5EF] border-[#FFD3B6]'
                : 'border-transparent hover:text-[#FAF5EF]'
            }`}
          >
            Programme
          </button>
          <button
            type="button"
            onClick={() => {
              onToggleDrawer(null);
              onSelectStep(hasTicket ? 'ticket' : 'identity');
            }}
            className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors focus-visible:outline-2 focus-visible:outline-[#FFD3B6] ${
              currentStep === 'ticket' && !activeDrawer
                ? 'text-[#FAF5EF] border-[#FFD3B6]'
                : 'border-transparent hover:text-[#FAF5EF]'
            }`}
          >
            Mon billet
          </button>
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center shrink-0">
          {hasTicket ? (
            <button
              type="button"
              onClick={() => {
                onToggleDrawer(null);
                onSelectStep(currentStep === 'ticket' ? 'identity' : 'ticket');
              }}
              className="px-4 py-2 min-h-[40px] rounded-full bg-[#FFD3B6] text-[#1B100B] text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 hover:bg-[#FFF4EA] active:scale-[0.98] transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-[#FAF5EF]"
            >
              {currentStep === 'ticket' ? 'Modifier' : 'Mon billet'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onToggleDrawer(null);
                onSelectStep(currentStep === 'home' ? 'identity' : 'home');
              }}
              className="px-4 py-2 min-h-[40px] rounded-full bg-[#FFD3B6] text-[#1B100B] text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 hover:bg-[#FFF4EA] active:scale-[0.98] transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-[#FAF5EF]"
            >
              {currentStep === 'home' ? 'Créer mon ticket' : 'Accueil'}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

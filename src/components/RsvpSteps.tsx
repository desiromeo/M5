import {
  ArrowRight,
  Baby,
  Beer,
  Check,
  ChefHat,
  ChevronDown,
  Citrus,
  Coffee,
  CupSoda,
  Droplets,
  Flame,
  Heart,
  Lock,
  RotateCcw,
  Sparkles,
  User,
  Users,
  UtensilsCrossed,
  Wine,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  DRINKS,
  FAMILIES,
  FamilyMode,
  MEALS,
  PartyType,
  RsvpData,
  StepId,
  WEDDING_INFO,
} from '../types/wedding';
import {
  cleanPhoneDigits,
  formatCongoPhone,
  getPartySummary,
} from '../utils/ticket';
import { TicketCard } from './TicketCard';

interface RsvpStepsProps {
  step: Exclude<StepId, 'home'>;
  rsvp: RsvpData;
  onUpdateRsvp: (patch: Partial<RsvpData>) => void;
  onNext: () => void;
  onBack: () => void;
  onGoToStep: (step: StepId) => void;
  onResetRsvp: () => void;
}

function getDrinkIcon(id: string) {
  switch (id) {
    case 'cola':
    case 'malta':
      return CupSoda;
    case 'fanta':
    case 'sprite':
    case 'jus':
      return Citrus;
    case 'eau':
      return Droplets;
    case 'biere':
      return Beer;
    case 'vin':
      return Wine;
    case 'bulles':
      return Sparkles;
    case 'cafe':
      return Coffee;
    default:
      return CupSoda;
  }
}

function getMealIcon(id: string) {
  switch (id) {
    case 'traditionnel':
      return UtensilsCrossed;
    case 'exterieur':
      return Flame;
    case 'mix':
      return ChefHat;
    case 'surprise':
    default:
      return Sparkles;
  }
}

function getMealBackground(id: string) {
  switch (id) {
    case 'traditionnel':
      return WEDDING_INFO.images.floral;
    case 'exterieur':
      return WEDDING_INFO.images.venue;
    case 'mix':
      return WEDDING_INFO.images.goldSilk;
    case 'surprise':
    default:
      return WEDDING_INFO.images.chocolateSilk;
  }
}

export function RsvpSteps({
  step,
  rsvp,
  onUpdateRsvp,
  onNext,
  onBack,
  onGoToStep,
  onResetRsvp,
}: RsvpStepsProps) {
  const isNameValid = rsvp.fullName.trim().length >= 2;
  const isPhoneValid = rsvp.phoneDigits.length === 9;
  const isFamilyValid = rsvp.family.trim().length > 0;
  const canProceedIdentity = isNameValid && isPhoneValid && isFamilyValid;

  const canProceedParty =
    rsvp.partyType === 'Seul(e)' ||
    rsvp.partyType === 'Couple' ||
    (rsvp.partyType === 'Famille' &&
      rsvp.familyMode !== null &&
      rsvp.adultsCount >= 1);

  const canProceedDrinks = rsvp.drinks.length === 3;
  const canProceedMeal = Boolean(rsvp.meal);

  const handleSelectPartyType = (type: PartyType) => {
    if (type === 'Seul(e)') {
      onUpdateRsvp({
        partyType: type,
        familyMode: null,
        adultsCount: 1,
        childrenCount: 0,
      });
    } else if (type === 'Couple') {
      onUpdateRsvp({
        partyType: type,
        familyMode: null,
        adultsCount: 2,
        childrenCount: 0,
      });
    } else {
      onUpdateRsvp({
        partyType: type,
        familyMode: rsvp.familyMode ?? 'Adultes',
        adultsCount: Math.max(1, rsvp.adultsCount),
        childrenCount: 0,
      });
    }
  };

  const handleSelectFamilyMode = (mode: FamilyMode) => {
    onUpdateRsvp({
      familyMode: mode,
      childrenCount: 0,
    });
  };

  const handleToggleDrink = (label: string) => {
    const exists = rsvp.drinks.includes(label);
    if (exists) {
      onUpdateRsvp({ drinks: rsvp.drinks.filter((d) => d !== label) });
    } else if (rsvp.drinks.length < 3) {
      onUpdateRsvp({ drinks: [...rsvp.drinks, label] });
    }
  };

  const handleSurpriseDrinks = () => {
    const pool = [...DRINKS].map((d) => d.label);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    onUpdateRsvp({ drinks: pool.slice(0, 3) });
  };

  const renderSilkNextButton = (
    label: string,
    disabled: boolean,
    isSubmit = false,
  ) => (
    <button
      type={isSubmit ? 'submit' : 'button'}
      disabled={disabled}
      onClick={isSubmit ? undefined : onNext}
      className="relative overflow-hidden min-h-[50px] px-7 py-3 rounded-full border border-[#FFD3B6]/35 text-[#FAF5EF] font-medium text-sm flex items-center justify-center gap-2.5 transition-all duration-300 ease-out hover:border-[#FFD3B6]/65 hover:opacity-92 active:scale-[0.99] disabled:opacity-35 disabled:pointer-events-none whitespace-nowrap shadow-lg shadow-black/40"
    >
      <img
        src={WEDDING_INFO.images.chocolateSilk}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#2A170E]/65 via-[#432416]/45 to-[#2A170E]/65 transition-colors duration-300 hover:bg-[#3A2014]/55"
      />
      <span className="relative z-10">{label}</span>
      <ArrowRight className="relative z-10 w-4 h-4 text-[#FFD3B6]" />
    </button>
  );

  if (step === 'identity') {
    return (
      <motion.div
        key="identity"
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-6"
      >
        <div>
          <p className="text-xs tracking-[0.22em] uppercase text-[#FFD3B6]">
            01 · Identification
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF5EF] mt-1 text-balance">
            Qui êtes-<em className="italic font-normal text-[#FFD3B6]">vous</em> ?
          </h1>
          <p className="text-sm sm:text-base text-[#D7C3B3] mt-1.5">
            Chaque invité est un cadeau pour nous.
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (canProceedIdentity) onNext();
          }}
          className="rounded-3xl border border-[#FFD3B6]/16 bg-[#21130D]/85 backdrop-blur-sm p-5 sm:p-7 space-y-5"
        >
          <div>
            <label
              htmlFor="guest-name"
              className="block text-xs uppercase tracking-[0.14em] text-[#D7C3B3] mb-2"
            >
              Nom complet
            </label>
            <input
              id="guest-name"
              type="text"
              autoComplete="name"
              placeholder="Ex. Marie-Claire Mukuna"
              value={rsvp.fullName}
              onChange={(e) => onUpdateRsvp({ fullName: e.target.value })}
              className="w-full min-h-[48px] px-4 rounded-2xl bg-[#150C08]/90 border border-[#FFD3B6]/20 text-[#FAF5EF] placeholder:text-[#D7C3B3]/45 text-base focus:outline-none focus:border-[#FFD3B6] transition-colors duration-300"
            />
          </div>

          <div>
            <label
              htmlFor="guest-phone"
              className="block text-xs uppercase tracking-[0.14em] text-[#D7C3B3] mb-2"
            >
              Numéro de téléphone
            </label>
            <div className="flex items-center min-h-[48px] rounded-2xl bg-[#150C08]/90 border border-[#FFD3B6]/20 focus-within:border-[#FFD3B6] transition-colors duration-300 overflow-hidden">
              <span className="px-4 py-3 text-sm font-mono text-[#FFD3B6] border-r border-[#FFD3B6]/15 select-none">
                +243
              </span>
              <input
                id="guest-phone"
                type="tel"
                inputMode="numeric"
                placeholder="812 345 678"
                value={formatCongoPhone(rsvp.phoneDigits)}
                onChange={(e) =>
                  onUpdateRsvp({ phoneDigits: cleanPhoneDigits(e.target.value) })
                }
                className="flex-1 min-w-0 px-4 py-3 bg-transparent text-[#FAF5EF] placeholder:text-[#D7C3B3]/45 font-mono text-base focus:outline-none tabular-nums"
              />
            </div>
            {rsvp.phoneDigits.length > 0 && !isPhoneValid && (
              <p className="mt-1.5 text-xs text-[#FFD3B6]/90">
                Veuillez saisir les 9 chiffres après +243.
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="guest-family"
              className="block text-xs uppercase tracking-[0.14em] text-[#D7C3B3] mb-2"
            >
              Famille
            </label>
            <div className="relative">
              <select
                id="guest-family"
                value={rsvp.family}
                onChange={(e) => onUpdateRsvp({ family: e.target.value })}
                className="w-full min-h-[48px] px-4 pr-10 rounded-2xl bg-[#150C08]/90 border border-[#FFD3B6]/20 text-[#FAF5EF] text-base appearance-none focus:outline-none focus:border-[#FFD3B6] transition-colors duration-300"
              >
                <option value="" disabled>
                  Choisir votre famille
                </option>
                {FAMILIES.map((family) => (
                  <option
                    key={family}
                    value={family}
                    className="bg-[#1B100B] text-[#FAF5EF]"
                  >
                    {family}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-[#FFD3B6] pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBack}
              className="min-h-[50px] px-5 py-3 rounded-full border border-[#FFD3B6]/22 text-sm text-[#D7C3B3] transition-colors duration-300 ease-out hover:text-[#FAF5EF] hover:bg-[#FFD3B6]/8 hover:border-[#FFD3B6]/45 whitespace-nowrap"
            >
              Retour
            </button>
            {renderSilkNextButton('Suivant', !canProceedIdentity, true)}
          </div>
        </form>
      </motion.div>
    );
  }

  if (step === 'party') {
    const partyCards: {
      value: PartyType;
      title: string;
      subtitle: string;
      icon: typeof User;
    }[] = [
      {
        value: 'Seul(e)',
        title: 'Seul(e)',
        subtitle: 'Invitation individuelle · 1 place',
        icon: User,
      },
      {
        value: 'Couple',
        title: 'Couple',
        subtitle: 'Vous et votre partenaire · 2 places',
        icon: Heart,
      },
      {
        value: 'Famille',
        title: 'Famille',
        subtitle: 'Précisez votre groupe familial',
        icon: Users,
      },
    ];

    return (
      <motion.div
        key="party"
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-6"
      >
        <div>
          <p className="text-xs tracking-[0.22em] uppercase text-[#FFD3B6]">
            02 · Détail de présence
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF5EF] mt-1 text-balance">
            Vous venez <em className="italic font-normal text-[#FFD3B6]">comment</em> ?
          </h1>
          <p className="text-sm sm:text-base text-[#D7C3B3] mt-1.5">
            Plus il y a de cœurs, plus la fête est belle.
          </p>
        </div>

        <div className="space-y-3">
          {partyCards.map((card) => {
            const Icon = card.icon;
            const selected = rsvp.partyType === card.value;
            return (
              <button
                key={card.value}
                type="button"
                onClick={() => handleSelectPartyType(card.value)}
                className={`w-full min-h-[68px] p-4 rounded-2xl border text-left flex items-center gap-4 transition-colors duration-300 ease-out active:scale-[0.99] ${
                  selected
                    ? 'bg-[#FFD3B6] border-[#FFD3B6] text-[#1B100B]'
                    : 'bg-[#21130D]/85 border-[#FFD3B6]/15 text-[#FAF5EF] hover:bg-[#2B1911] hover:border-[#FFD3B6]/35'
                }`}
              >
                <span
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                    selected
                      ? 'bg-[#1B100B]/12 text-[#1B100B]'
                      : 'bg-[#2E1B12] text-[#FFD3B6]'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-base leading-snug">
                    {card.title}
                  </p>
                  <p
                    className={`text-xs sm:text-sm mt-0.5 ${
                      selected ? 'text-[#4A2C1E]' : 'text-[#D7C3B3]'
                    }`}
                  >
                    {card.subtitle}
                  </p>
                </div>
                {selected && <Check className="w-5 h-5 shrink-0" />}
              </button>
            );
          })}
        </div>

        {rsvp.partyType === 'Famille' && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="rounded-3xl border border-[#FFD3B6]/16 bg-[#21130D]/85 p-5 space-y-5"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#D7C3B3] mb-3">
                Composition du groupe
              </p>
              <div className="grid grid-cols-2 gap-3">
                {(
                  [
                    { mode: 'Adultes' as FamilyMode, label: 'Adultes', icon: Users },
                    {
                      mode: 'Avec enfants' as FamilyMode,
                      label: 'Avec enfants',
                      icon: Baby,
                    },
                  ]
                ).map((opt) => {
                  const Icon = opt.icon;
                  const active = rsvp.familyMode === opt.mode;
                  return (
                    <button
                      key={opt.mode}
                      type="button"
                      onClick={() => handleSelectFamilyMode(opt.mode)}
                      className={`min-h-[48px] px-4 py-3 rounded-2xl border flex items-center gap-2.5 text-sm font-medium transition-colors duration-300 ease-out ${
                        active
                          ? 'bg-[#FFD3B6] border-[#FFD3B6] text-[#1B100B]'
                          : 'bg-[#150C08]/90 border-[#FFD3B6]/18 text-[#FAF5EF] hover:bg-[#2B1911] hover:border-[#FFD3B6]/38'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#D7C3B3] mb-3">
                Nombre d’adultes
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {[1, 2].map((count) => {
                  const active = rsvp.adultsCount === count;
                  return (
                    <button
                      key={count}
                      type="button"
                      onClick={() => onUpdateRsvp({ adultsCount: count })}
                      className={`min-h-[48px] px-3 py-2.5 rounded-xl border text-sm font-medium tabular-nums transition-colors duration-300 ease-out ${
                        active
                          ? 'bg-[#FFD3B6] border-[#FFD3B6] text-[#1B100B]'
                          : 'bg-[#150C08]/90 border-[#FFD3B6]/18 text-[#FAF5EF] hover:bg-[#2B1911] hover:border-[#FFD3B6]/38'
                      }`}
                    >
                      {count} {count > 1 ? 'adultes' : 'adulte'}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        <div className="pt-2 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[50px] px-5 py-3 rounded-full border border-[#FFD3B6]/22 text-sm text-[#D7C3B3] transition-colors duration-300 ease-out hover:text-[#FAF5EF] hover:bg-[#FFD3B6]/8 hover:border-[#FFD3B6]/45 whitespace-nowrap"
          >
            Retour
          </button>
          {renderSilkNextButton('Suivant', !canProceedParty)}
        </div>
      </motion.div>
    );
  }

  if (step === 'drinks') {
    return (
      <motion.div
        key="drinks"
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-6"
      >
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#FFD3B6]">
              03 · Boissons
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF5EF] mt-1 text-balance">
              Vos <em className="italic font-normal text-[#FFD3B6]">boissons</em>
            </h1>
            <p className="text-sm sm:text-base text-[#D7C3B3] mt-1.5">
              Trinquons à l’amour qui commence. Choisissez 3 préférences.
            </p>
          </div>
          <span className="font-mono text-sm sm:text-base font-medium tabular-nums text-[#FFD3B6] whitespace-nowrap">
            {rsvp.drinks.length}/3
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {DRINKS.map((drink) => {
            const Icon = getDrinkIcon(drink.id);
            const selected = rsvp.drinks.includes(drink.label);
            const limitReached = rsvp.drinks.length >= 3 && !selected;
            return (
              <button
                key={drink.id}
                type="button"
                disabled={limitReached}
                onClick={() => handleToggleDrink(drink.label)}
                className={`min-h-[60px] p-3.5 rounded-2xl border text-left flex items-center gap-3 transition-colors duration-300 ease-out active:scale-[0.99] ${
                  selected
                    ? 'bg-[#FFD3B6] border-[#FFD3B6] text-[#1B100B]'
                    : limitReached
                      ? 'bg-[#21130D]/50 border-[#FFD3B6]/10 text-[#D7C3B3]/45 cursor-not-allowed'
                      : 'bg-[#21130D]/85 border-[#FFD3B6]/15 text-[#FAF5EF] hover:bg-[#2B1911] hover:border-[#FFD3B6]/35'
                }`}
              >
                <span
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                    selected
                      ? 'bg-[#1B100B]/12 text-[#1B100B]'
                      : 'bg-[#2E1B12] text-[#FFD3B6]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium truncate">{drink.label}</p>
                  <p
                    className={`text-xs truncate ${
                      selected ? 'text-[#4A2C1E]' : 'text-[#D7C3B3]'
                    }`}
                  >
                    {drink.category}
                  </p>
                </div>
                {selected && <Check className="w-4 h-4 shrink-0" />}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-4 pt-1">
          <button
            type="button"
            onClick={handleSurpriseDrinks}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#FFD3B6] border-b border-[#FFD3B6]/35 pb-0.5 transition-colors duration-300 ease-out hover:text-[#FAF5EF]"
          >
            <Sparkles className="w-4 h-4" />
            <span>Surprenez-moi (sélection aléatoire)</span>
          </button>
          {rsvp.drinks.length > 0 && (
            <button
              type="button"
              onClick={() => onUpdateRsvp({ drinks: [] })}
              className="text-xs text-[#D7C3B3] transition-colors duration-300 hover:text-[#FAF5EF]"
            >
              Effacer
            </button>
          )}
        </div>

        <div className="pt-2 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[50px] px-5 py-3 rounded-full border border-[#FFD3B6]/22 text-sm text-[#D7C3B3] transition-colors duration-300 ease-out hover:text-[#FAF5EF] hover:bg-[#FFD3B6]/8 hover:border-[#FFD3B6]/45 whitespace-nowrap"
          >
            Retour
          </button>
          {renderSilkNextButton('Suivant', !canProceedDrinks)}
        </div>
      </motion.div>
    );
  }

  /* Step 4: Meal Proposal Cards with subtle background images & Lucide icon font */
  if (step === 'meal') {
    return (
      <motion.div
        key="meal"
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-6"
      >
        <div>
          <p className="text-xs tracking-[0.22em] uppercase text-[#FFD3B6]">
            04 · Gastronomie
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF5EF] mt-1 text-balance">
            Votre <em className="italic font-normal text-[#FFD3B6]">repas</em>
          </h1>
          <p className="text-sm sm:text-base text-[#D7C3B3] mt-1.5">
            Un repas partagé est une joie doublée.
          </p>
        </div>

        <div className="space-y-3">
          {MEALS.map((meal) => {
            const Icon = getMealIcon(meal.id);
            const bgImg = getMealBackground(meal.id);
            const selected = rsvp.meal === meal.label;
            return (
              <button
                key={meal.id}
                type="button"
                onClick={() => onUpdateRsvp({ meal: meal.label })}
                className={`relative overflow-hidden w-full min-h-[78px] p-4 rounded-2xl border text-left flex items-center gap-4 transition-all duration-300 ease-out active:scale-[0.99] ${
                  selected
                    ? 'border-[#FFD3B6] text-[#1B100B] shadow-lg shadow-black/30'
                    : 'border-[#FFD3B6]/16 text-[#FAF5EF] hover:border-[#FFD3B6]/40'
                }`}
              >
                {/* Background image + soft readability scrim */}
                <img
                  src={bgImg}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 transition-colors duration-300 ${
                    selected
                      ? 'bg-[#FFD3B6]/88'
                      : 'bg-gradient-to-r from-[#1A0E09]/92 via-[#21130D]/82 to-[#1A0E09]/70 hover:via-[#2A1810]/78'
                  }`}
                />

                {/* Icon font badge */}
                <span
                  className={`relative z-10 w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                    selected
                      ? 'bg-[#1B100B]/12 text-[#1B100B]'
                      : 'bg-[#2E1B12]/90 border border-[#FFD3B6]/18 text-[#FFD3B6]'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </span>

                {/* Meal title & description */}
                <div className="relative z-10 min-w-0 flex-1">
                  <p className="font-medium text-base leading-snug">
                    {meal.label}
                  </p>
                  <p
                    className={`text-xs sm:text-sm mt-0.5 truncate ${
                      selected ? 'text-[#4A2C1E]' : 'text-[#E3D1C2]'
                    }`}
                  >
                    {meal.description}
                  </p>
                </div>

                {selected && (
                  <Check className="relative z-10 w-5 h-5 shrink-0 text-[#1B100B]" />
                )}
              </button>
            );
          })}
        </div>

        <div className="pt-2 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[50px] px-5 py-3 rounded-full border border-[#FFD3B6]/22 text-sm text-[#D7C3B3] transition-colors duration-300 ease-out hover:text-[#FAF5EF] hover:bg-[#FFD3B6]/8 hover:border-[#FFD3B6]/45 whitespace-nowrap"
          >
            Retour
          </button>
          {renderSilkNextButton('Suivant', !canProceedMeal)}
        </div>
      </motion.div>
    );
  }

  if (step === 'thanks') {
    return (
      <motion.div
        key="thanks"
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-6"
      >
        <div className="flex flex-col items-start">
          <div className="w-14 h-14 rounded-full bg-[#FFD3B6] text-[#1B100B] flex items-center justify-center mb-4">
            <Heart className="w-6 h-6" />
          </div>
          <p className="text-xs tracking-[0.22em] uppercase text-[#FFD3B6]">
            05 · Merci
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF5EF] mt-1 text-balance">
            Merci d’avoir <em className="italic font-normal text-[#FFD3B6]">accepté</em>
          </h1>
          <p className="text-sm sm:text-base text-[#D7C3B3] mt-1.5">
            Votre participation compte énormément pour Grâce &amp; David.
          </p>
        </div>

        {/* Summary recap */}
        <div className="rounded-3xl border border-[#FFD3B6]/16 bg-[#21130D]/85 p-5 sm:p-6 space-y-4">
          <p className="text-xs tracking-[0.18em] uppercase text-[#FFD3B6]">
            Récapitulatif de votre réponse
          </p>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm pt-2 border-t border-[#FFD3B6]/12">
            <div>
              <dt className="text-xs text-[#D7C3B3]">Invité(e)</dt>
              <dd className="text-[#FAF5EF] font-medium mt-0.5">{rsvp.fullName}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#D7C3B3]">Famille &amp; Contact</dt>
              <dd className="text-[#FAF5EF] font-medium mt-0.5 tabular-nums">
                {rsvp.family} · +243 {formatCongoPhone(rsvp.phoneDigits)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#D7C3B3]">Présence</dt>
              <dd className="text-[#FAF5EF] font-medium mt-0.5">
                {getPartySummary(rsvp)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#D7C3B3]">Repas</dt>
              <dd className="text-[#FAF5EF] font-medium mt-0.5">{rsvp.meal}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-[#D7C3B3]">Boissons</dt>
              <dd className="text-[#FFD3B6] font-medium mt-0.5">
                {rsvp.drinks.join(' · ')}
              </dd>
            </div>
          </dl>
        </div>

        {/* Personal notice */}
        <div className="rounded-2xl border border-[#FFD3B6]/14 bg-[#21130D]/85 p-5 space-y-3 text-sm text-[#E5D7CB]">
          <div className="flex items-start gap-3">
            <Sparkles className="w-4 h-4 text-[#FFD3B6] mt-0.5 shrink-0" />
            <span>Votre participation est importante pour nous.</span>
          </div>
          <div className="flex items-start gap-3">
            <Lock className="w-4 h-4 text-[#FFD3B6] mt-0.5 shrink-0" />
            <span>
              Votre ticket est personnel : ne le partagez avec personne, sauf les
              proches inclus dans votre groupe.
            </span>
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[50px] px-5 py-3 rounded-full border border-[#FFD3B6]/22 text-sm text-[#D7C3B3] transition-colors duration-300 ease-out hover:text-[#FAF5EF] hover:bg-[#FFD3B6]/8 hover:border-[#FFD3B6]/45 whitespace-nowrap"
          >
            Modifier
          </button>
          {renderSilkNextButton('Voir mon ticket', false)}
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      <TicketCard rsvp={rsvp} onEdit={() => onGoToStep('identity')} />

      <div className="no-print pt-2 flex justify-center">
        <button
          type="button"
          onClick={onResetRsvp}
          className="inline-flex items-center gap-2 text-xs text-[#D7C3B3] transition-colors duration-300 hover:text-[#FAF5EF] py-2"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Créer un billet pour un autre invité</span>
        </button>
      </div>
    </div>
  );
}

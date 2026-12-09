import { ArrowRight, ArrowUpRight, Calendar, MapPin, Ticket } from 'lucide-react';
import { motion } from 'motion/react';
import { WEDDING_INFO } from '../types/wedding';
import { getDaysUntilWedding } from '../utils/ticket';
import { DiamondDivider } from './DiamondDivider';

interface AppHomeStepProps {
  hasSavedTicket: boolean;
  onStartRsvp: () => void;
  onViewTicket: () => void;
  onOpenInfo: (tab: 'venue' | 'schedule') => void;
}

export function AppHomeStep({
  hasSavedTicket,
  onStartRsvp,
  onViewTicket,
  onOpenInfo,
}: AppHomeStepProps) {
  const daysLeft = getDaysUntilWedding();

  return (
    <motion.div
      key="home"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-8 sm:space-y-10"
    >
      {/* 1. HERO: LARGE BORDERLESS COUPLE PORTRAIT + SOOTHING SILK CTA */}
      <section className="relative pt-1 lg:pt-3">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Hero Typography & Silk Pill CTA (7 cols) */}
          <div className="lg:col-span-7 order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div
              aria-hidden="true"
              className="flex flex-col items-center mb-4"
            >
              <span className="w-px h-7 bg-[#FFD3B6]/45" />
              <span className="w-1.5 h-1.5 bg-[#FFD3B6] rotate-45 mt-1" />
            </div>

            <p className="text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#FFD3B6]">
              Le grand jour approche · J−{daysLeft}
            </p>

            <h1 className="font-display text-5xl sm:text-6xl xl:text-7xl font-semibold text-[#FAF5EF] leading-[0.98] mt-3 text-balance">
              Grâce &amp;{' '}
              <em className="italic font-normal text-[#FFD3B6]">David</em>
            </h1>

            <p className="font-display text-2xl sm:text-3xl text-[#F7E6D8] mt-2.5 italic">
              Vous êtes invité(e)
            </p>

            <p className="mt-3 text-sm sm:text-base text-[#D7C3B3] max-w-md leading-relaxed">
              {WEDDING_INFO.quote} Retrouvez le lieu, le programme et générez
              votre billet personnel en quelques instants.
            </p>

            {/* Calming Silk Pill CTA + Circular Arrow Button */}
            <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={hasSavedTicket ? onViewTicket : onStartRsvp}
                className="relative overflow-hidden min-h-[54px] px-8 py-3.5 rounded-full border border-[#FFD3B6]/35 shadow-xl shadow-black/40 inline-flex items-center justify-center gap-3 transition-all duration-300 ease-out hover:border-[#FFD3B6]/65 hover:opacity-92 active:scale-[0.99]"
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
                <span className="relative z-10 text-sm sm:text-base font-medium tracking-wide text-[#FAF5EF] whitespace-nowrap">
                  {hasSavedTicket ? 'Consulter mon billet' : 'Créer mon ticket'}
                </span>
                <ArrowRight className="relative z-10 w-4 h-4 text-[#FFD3B6]" />
              </button>

              <button
                type="button"
                onClick={hasSavedTicket ? onStartRsvp : () => onOpenInfo('venue')}
                aria-label={
                  hasSavedTicket
                    ? 'Créer un nouveau billet'
                    : 'Voir le lieu de réception'
                }
                title={
                  hasSavedTicket
                    ? 'Créer un nouveau billet'
                    : 'Voir le lieu de réception'
                }
                className="w-[54px] h-[54px] rounded-full border border-[#FFD3B6]/30 bg-[#24150E]/65 text-[#FAF5EF] flex items-center justify-center transition-colors duration-300 ease-out hover:bg-[#FFD3B6]/18 hover:border-[#FFD3B6]/60 shrink-0"
              >
                <ArrowUpRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right Large Borderless Couple Portrait */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
            <div className="relative w-full max-w-[380px] lg:max-w-none h-[380px] sm:h-[450px] lg:h-[540px] overflow-hidden">
              <img
                src={WEDDING_INFO.images.couple}
                alt="Grâce et David"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top portrait-borderless-fade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE COPPER DIAMOND DIVIDER */}
      <DiamondDivider />

      {/* 2. THREE-CELL BENTO SHOWCASE */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-4 md:items-start">
        {/* Cell 1: Dark Chocolate Silk Programme Card */}
        <div className="md:col-span-4 relative overflow-hidden rounded-3xl border border-[#FFD3B6]/15 min-h-[196px] p-5 flex flex-col justify-between bg-[#1D110C]/85">
          <img
            src={WEDDING_INFO.images.chocolateSilk}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#160D09]/95 via-[#1D110C]/65 to-transparent" />

          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[11px] tracking-[0.22em] uppercase text-[#FFD3B6]">
              Programme
            </span>
            <Calendar className="w-4 h-4 text-[#FFD3B6]" />
          </div>

          <div className="relative z-10 mt-4">
            <h2 className="font-display text-2xl sm:text-3xl text-[#FAF5EF] leading-tight">
              Samedi <em className="italic font-normal text-[#FFD3B6]">13 mars</em> 2027
            </h2>
            <p className="text-xs sm:text-sm text-[#D7C3B3] mt-1.5 leading-relaxed">
              Accueil dès {WEDDING_INFO.doorsOpen} · Cérémonie à{' '}
              {WEDDING_INFO.ceremonyTime}, suivie du dîner et du bal.
            </p>
            <button
              type="button"
              onClick={() => onOpenInfo('schedule')}
              className="mt-3 inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#FAF5EF] border-b border-[#FFD3B6]/35 pb-1 transition-colors duration-300 ease-out hover:text-[#FFD3B6]"
            >
              <span>Voir le programme</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Cell 2: Compact Terracotta Spotlight Venue Card */}
        <div className="md:col-span-4 relative overflow-hidden rounded-3xl border border-[#FFD3B6]/20 min-h-[164px] p-5 flex flex-col justify-between bg-[#9A4329]">
          <img
            src={WEDDING_INFO.images.venue}
            alt="Salle Les Jardins"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#682714]/95 via-[#9A4329]/70 to-[#9A4329]/55" />

          <div className="relative z-10 flex items-center justify-between">
            <a
              href={WEDDING_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ouvrir le lieu sur Google Maps"
              className="w-9 h-9 rounded-full bg-[#FAF5EF] text-[#1B100B] flex items-center justify-center transition-colors duration-300 ease-out hover:bg-[#FFD3B6]"
            >
              <MapPin className="w-4 h-4" />
            </a>
            <span className="text-[11px] tracking-[0.2em] uppercase text-[#FFE3D0]">
              Gombe, Kinshasa
            </span>
          </div>

          <div className="relative z-10 mt-3">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#FFD3B6]">
              Lieu de réception
            </p>
            <h2 className="font-display text-2xl text-[#FAF5EF] leading-tight mt-0.5">
              Salle <em className="italic font-normal text-[#FFD3B6]">Les Jardins</em>
            </h2>
            <a
              href={WEDDING_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#FAF5EF] border-b border-[#FAF5EF]/45 pb-0.5 transition-colors duration-300 ease-out hover:text-[#FFD3B6]"
            >
              <span>Voir le lieu</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Cell 3: Compact Dress Code Card with Champagne Silk Background */}
        <div className="md:col-span-4 relative overflow-hidden rounded-3xl border border-[#FFD3B6]/16 min-h-[164px] p-5 flex flex-col justify-between bg-[#1D110C]">
          <img
            src={WEDDING_INFO.images.silk}
            alt="Satin champagne"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#160D09]/92 via-[#1E120C]/72 to-[#160D09]/55" />

          <div className="relative z-10 flex items-center justify-between gap-3">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#FFD3B6]">
              Dress code
            </p>
            <button
              type="button"
              onClick={onStartRsvp}
              aria-label="Créer mon billet"
              className="w-9 h-9 rounded-full border border-[#FFD3B6]/35 bg-[#160D09]/45 text-[#FAF5EF] flex items-center justify-center transition-colors duration-300 ease-out hover:bg-[#FFD3B6]/20 hover:border-[#FFD3B6]/65 shrink-0"
            >
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="relative z-10 mt-3">
            <h2 className="font-display text-2xl text-[#FAF5EF] leading-tight">
              Chocolat &amp; <em className="italic font-normal text-[#FFD3B6]">champagne</em>
            </h2>
            <p className="text-xs text-[#E8D7C8] mt-1 leading-snug">
              Touches de blanc et bronze doré bienvenues.
            </p>
          </div>
        </div>
      </section>

      {/* 3. LOWER TERRACOTTA + IVORY TICKET PREVIEW SECTION */}
      <section className="relative overflow-hidden rounded-3xl border border-[#FFD3B6]/18 bg-[#9A4329]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#A64B2E] via-[#8E3C23] to-[#632412]"
        />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 p-6 sm:p-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#FFD3B6]">
              Invitation officielle
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#FAF5EF] leading-tight text-balance">
              Créez votre billet{' '}
              <em className="italic font-normal text-[#FFD3B6]">personnalisé</em>
            </h2>
            <p className="text-sm sm:text-base text-[#F8E7DA]/90 max-w-xl leading-relaxed">
              Renseignez votre famille, indiquez si vous venez seul(e), en couple
              ou en famille, et choisissez vos boissons et votre repas.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#D6C2AE] p-5 sm:p-6 text-[#1E120C] shadow-2xl shadow-black/35">
              <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.18em] uppercase text-[#6D3B26] pb-3 border-b border-[#1E120C]/15">
                <span>TICKET*</span>
                <span>13 · 03 · 2027</span>
              </div>
              <h3 className="font-display text-3xl font-bold mt-4">
                Grâce &amp;{' '}
                <em className="italic font-semibold text-[#9A4329]">David</em>
              </h3>
              <p className="text-xs text-[#5B3E30] mt-1">
                {WEDDING_INFO.venueName} · {WEDDING_INFO.venueAddress}
              </p>

              <button
                type="button"
                onClick={hasSavedTicket ? onViewTicket : onStartRsvp}
                className="mt-5 w-full min-h-[48px] px-5 py-3 rounded-full bg-[#1E120C] text-[#FAF5EF] text-sm font-medium flex items-center justify-center gap-2 transition-colors duration-300 ease-out hover:bg-[#3A2216]"
              >
                <Ticket className="w-4 h-4 text-[#FFD3B6]" />
                <span>
                  {hasSavedTicket ? 'Voir mon billet' : 'Créer mon ticket'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

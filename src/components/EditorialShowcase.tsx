import { ArrowUpRight, Calendar, Clock, MapPin, Shirt } from 'lucide-react';
import { WEDDING_INFO } from '../types/wedding';
import { getDaysUntilWedding } from '../utils/ticket';

interface EditorialShowcaseProps {
  activeTab: 'couple' | 'venue' | 'schedule';
  onTabChange: (tab: 'couple' | 'venue' | 'schedule') => void;
}

export function EditorialShowcase({
  activeTab,
  onTabChange,
}: EditorialShowcaseProps) {
  const daysLeft = getDaysUntilWedding();

  return (
    <aside className="no-print flex flex-col gap-5 lg:sticky lg:top-24">
      {/* Segmented switcher */}
      <div
        className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#24150E]/90 border border-[#FFD3B6]/14 self-start"
        role="tablist"
        aria-label="Aperçu du mariage"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'couple'}
          onClick={() => onTabChange('couple')}
          className={`px-3.5 py-2 min-h-[38px] text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors ${
            activeTab === 'couple'
              ? 'bg-[#FFD3B6] text-[#1B100B]'
              : 'text-[#D7C3B3] hover:text-[#FAF5EF]'
          }`}
        >
          Les mariés
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'venue'}
          onClick={() => onTabChange('venue')}
          className={`px-3.5 py-2 min-h-[38px] text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors ${
            activeTab === 'venue'
              ? 'bg-[#FFD3B6] text-[#1B100B]'
              : 'text-[#D7C3B3] hover:text-[#FAF5EF]'
          }`}
        >
          Salle Les Jardins
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'schedule'}
          onClick={() => onTabChange('schedule')}
          className={`px-3.5 py-2 min-h-[38px] text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors ${
            activeTab === 'schedule'
              ? 'bg-[#FFD3B6] text-[#1B100B]'
              : 'text-[#D7C3B3] hover:text-[#FAF5EF]'
          }`}
        >
          Programme
        </button>
      </div>

      {/* Main visual panel */}
      {activeTab === 'couple' && (
        <div className="relative overflow-hidden">
          {/* Large borderless couple portrait */}
          <div className="relative h-[460px] xl:h-[520px] w-full">
            <img
              src={WEDDING_INFO.images.couple}
              alt="Grâce et David"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top portrait-borderless-fade"
            />
          </div>
          <div className="relative z-10 -mt-20 px-2 pb-2">
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#FFD3B6]">
              {WEDDING_INFO.dateLabel} · {WEDDING_INFO.ceremonyTime} · J−{daysLeft}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#FAF5EF] leading-[1.02] mt-1">
              {WEDDING_INFO.bride} &amp;{' '}
              <em className="italic font-normal text-[#FFD3B6]">
                {WEDDING_INFO.groom}
              </em>
            </h2>
            <p className="mt-2 text-sm text-[#D7C3B3]">
              {WEDDING_INFO.venueName} · {WEDDING_INFO.venueAddress}
            </p>
          </div>
        </div>
      )}

      {activeTab === 'venue' && (
        <div className="rounded-3xl border border-[#FFD3B6]/16 bg-[#9A4329] overflow-hidden">
          <div className="relative aspect-[4/3] w-full bg-[#24150E]">
            <img
              src={WEDDING_INFO.images.venue}
              alt="Salle Les Jardins, Gombe, Kinshasa"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#9A4329] via-transparent to-transparent" />
          </div>
          <div className="p-6 space-y-4 text-[#FAF5EF]">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#FFD3B6]">
                Lieu de réception
              </p>
              <h3 className="font-display text-3xl mt-1">
                {WEDDING_INFO.venueName}
              </h3>
              <p className="text-sm text-[#FFE5D3] mt-1">
                {WEDDING_INFO.venueAddress}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#FFD3B6]/20 text-sm">
              <div className="flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-[#FFD3B6] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-[#FFE5D3]/80">Date</p>
                  <p className="font-medium">13 mars 2027</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#FFD3B6] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-[#FFE5D3]/80">Accueil</p>
                  <p className="font-medium">Dès {WEDDING_INFO.doorsOpen}</p>
                </div>
              </div>
            </div>
            <a
              href={WEDDING_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#1B100B]/35 border border-[#FFD3B6]/25 text-sm font-medium text-[#FAF5EF] hover:bg-[#1B100B]/55 transition-colors"
            >
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#FFD3B6]" />
                Ouvrir l’itinéraire sur Google Maps
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#FFD3B6]" />
            </a>
          </div>
        </div>
      )}

      {activeTab === 'schedule' && (
        <div className="rounded-3xl border border-[#FFD3B6]/16 bg-[#21130D]/90 overflow-hidden">
          <div className="relative h-40 w-full bg-[#1B100B]">
            <img
              src={WEDDING_INFO.images.floral}
              alt="Composition florale du mariage"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#21130D] via-[#21130D]/30 to-transparent" />
            <div className="absolute bottom-4 left-6 right-6">
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#FFD3B6]">
                Déroulé de la journée
              </p>
              <h3 className="font-display text-2xl text-[#FAF5EF]">
                Samedi 13 mars 2027
              </h3>
            </div>
          </div>
          <div className="p-6 space-y-4">
            <ul className="divide-y divide-[#FFD3B6]/12">
              {WEDDING_INFO.schedule.map((item) => (
                <li
                  key={item.time}
                  className="py-3 first:pt-0 last:pb-0 flex items-baseline gap-4"
                >
                  <span className="font-mono tabular-nums text-sm font-medium text-[#FFD3B6] shrink-0">
                    {item.time}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#FAF5EF]">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#D7C3B3] mt-0.5">{item.note}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-[#FFD3B6]/12 flex items-center gap-3 text-sm text-[#D7C3B3]">
              <Shirt className="w-4 h-4 text-[#FFD3B6] shrink-0" />
              <span>
                Dress code :{' '}
                <strong className="font-medium text-[#FAF5EF]">
                  {WEDDING_INFO.dressCode}
                </strong>
              </span>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

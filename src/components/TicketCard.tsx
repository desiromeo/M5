import { useCallback, useState } from 'react';
import {
  ArrowUpRight,
  Clock,
  Download,
  Info,
  Lock,
  MapPin,
  Pencil,
  Printer,
  Shirt,
} from 'lucide-react';
import { motion } from 'motion/react';
import { RsvpData, WEDDING_INFO } from '../types/wedding';
import {
  buildQrPayload,
  downloadTicketAsPng,
  formatCongoPhone,
  getAdmitLabel,
  getPartySummary,
} from '../utils/ticket';
import { QrCodeCanvas } from './QrCodeCanvas';

interface TicketCardProps {
  rsvp: RsvpData;
  onEdit: () => void;
}

export function TicketCard({ rsvp, onEdit }: TicketCardProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [downloading, setDownloading] = useState(false);

  const handleQrReady = useCallback((url: string) => {
    setQrDataUrl(url);
  }, []);

  const handleDownloadPng = async () => {
    setDownloading(true);
    try {
      await downloadTicketAsPng(rsvp, qrDataUrl);
    } finally {
      setDownloading(false);
    }
  };

  const handlePrintPdf = () => {
    window.print();
  };

  const qrPayload = buildQrPayload(rsvp);

  return (
    <div className="space-y-6">
      <div className="no-print text-center lg:text-left">
        <p className="text-xs tracking-[0.22em] uppercase text-[#FFD3B6]">
          Billet d’invitation
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF5EF] mt-1 text-balance">
          Votre billet est{' '}
          <em className="italic font-normal text-[#FFD3B6]">prêt</em>
        </h1>
        <p className="text-sm text-[#D7C3B3] mt-1.5">
          Un billet personnel pour une journée inoubliable aux côtés de Grâce &amp; David.
        </p>
      </div>

      {/* Reference Image 1 Tall Vertical Rectangular Ticket with Outer Margin + Background Images */}
      <div className="relative overflow-hidden p-3 sm:p-5 rounded-[34px] bg-[#140C08]/90 border border-[#FFD3B6]/15 max-w-[430px] mx-auto w-full print:p-0 print:bg-transparent print:border-0 print:rounded-none">
        <img
          src={WEDDING_INFO.images.chocolateSilk}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="no-print absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="print-only-ticket relative overflow-hidden rounded-[24px] bg-[#D6C2AE] text-[#1E120C] p-5 sm:p-6 shadow-2xl shadow-black/50"
        >
          {/* Subtle satin background image inside the ticket card */}
          <img
            src={WEDDING_INFO.images.silk}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-28 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#D6C2AE]/68 pointer-events-none"
          />

          <div className="relative z-10">
            {/* Top Photo of the Couple inside Ticket Card */}
            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#E5D7CB]">
              <img
                src={WEDDING_INFO.images.couple}
                alt="Grâce et David"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Number Bar ("13 ————— 03") */}
            <div className="mt-5 flex items-center gap-3 font-mono text-xl sm:text-2xl font-medium text-[#1E120C] tabular-nums">
              <span>13</span>
              <span className="flex-1 h-px bg-[#1E120C]/35" />
              <span>03</span>
            </div>

            {/* Main Display Couple Title & Guest Summary */}
            <div className="mt-4 text-center">
              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#1E120C] leading-none">
                Grâce &amp;{' '}
                <em className="italic font-semibold text-[#9A4329]">David</em>
              </h2>

              <p className="mt-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#9A4329]">
                {rsvp.fullName} · {rsvp.family}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#5B3E30]">
                {getPartySummary(rsvp)} · {rsvp.meal}
              </p>
              <p className="mt-0.5 text-xs text-[#5B3E30]">
                Boissons : {rsvp.drinks.join(' · ')}
              </p>
            </div>

            {/* Programme de la journée inside Ticket Card */}
            <div className="mt-5 py-3 border-y border-[#1E120C]/15">
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#9A4329] text-center mb-2.5">
                Programme
              </p>
              <div className="grid grid-cols-2 gap-x-3 gap-y-2 text-[11px] leading-tight">
                {WEDDING_INFO.schedule.map((item) => (
                  <div key={item.time} className="flex items-baseline gap-1.5 min-w-0">
                    <span className="font-mono font-semibold text-[#9A4329] tabular-nums shrink-0">
                      {item.time}
                    </span>
                    <span className="text-[#1E120C] font-medium truncate">
                      {item.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3-Column Date Bar ("13   Mars   2027") */}
            <div className="mt-5 flex items-center justify-between font-mono text-xs sm:text-sm text-[#1E120C] tabular-nums">
              <span>13</span>
              <span>Mars</span>
              <span>2027</span>
            </div>

            {/* Dashed Perforation Tear Line */}
            <div className="my-4 border-t-2 border-dashed border-[#1E120C]/32" />

            {/* Bottom Stub: Left ● TICKET* & Info + Right QR Code */}
            <div className="flex items-end justify-between gap-4">
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="w-3.5 h-3.5 rounded-full bg-[#1E120C] shrink-0"
                  />
                  <span className="font-mono text-xl sm:text-2xl font-semibold tracking-tight text-[#1E120C]">
                    TICKET*
                  </span>
                </div>

                <p className="font-mono text-xs sm:text-sm font-semibold text-[#9A4329] tracking-wider tabular-nums">
                  {rsvp.ticketCode}
                </p>

                <div className="text-[11px] leading-snug text-[#5B3E30] space-y-0.5">
                  <p className="font-medium text-[#1E120C]">
                    {WEDDING_INFO.venueName} · {WEDDING_INFO.venueAddress}
                  </p>
                  <p>
                    Accueil {WEDDING_INFO.doorsOpen} · Cérémonie{' '}
                    {WEDDING_INFO.ceremonyTime}
                  </p>
                  <p className="tabular-nums">
                    {getAdmitLabel(rsvp)} · +243 {formatCongoPhone(rsvp.phoneDigits)}
                  </p>
                </div>
              </div>

              <QrCodeCanvas value={qrPayload} onDataUrlReady={handleQrReady} />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Primary Download & Print Actions (Soothing, calm hover transitions) */}
      <div className="no-print max-w-[430px] mx-auto w-full grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={handleDownloadPng}
          disabled={downloading}
          className="relative overflow-hidden min-h-[50px] px-5 py-3 rounded-full border border-[#FFD3B6]/30 text-[#FAF5EF] font-medium text-sm flex items-center justify-center gap-2 transition-all duration-300 ease-out hover:border-[#FFD3B6]/60 hover:opacity-90 active:scale-[0.99] disabled:opacity-60 whitespace-nowrap shadow-md shadow-black/35"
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
            className="absolute inset-0 bg-[#2A170E]/65 transition-colors duration-300 hover:bg-[#3A2014]/55"
          />
          <Download className="relative z-10 w-4 h-4 text-[#FFD3B6]" />
          <span className="relative z-10">
            {downloading ? 'Préparation…' : 'Télécharger le billet'}
          </span>
        </button>

        <button
          type="button"
          onClick={handlePrintPdf}
          className="min-h-[50px] px-5 py-3 rounded-full bg-[#D6C2AE] text-[#1E120C] font-medium text-sm flex items-center justify-center gap-2 transition-colors duration-300 ease-out hover:bg-[#E2D0BE] active:scale-[0.99] whitespace-nowrap"
        >
          <Printer className="w-4 h-4 text-[#7C311B]" />
          <span>Imprimer le billet</span>
        </button>
      </div>

      {/* Bon à savoir panel */}
      <div className="no-print max-w-[430px] mx-auto w-full rounded-2xl border border-[#FFD3B6]/14 bg-[#21130D]/85 p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h3 className="flex items-center gap-2.5 text-base font-medium text-[#FAF5EF]">
            <Info className="w-4 h-4 text-[#FFD3B6]" />
            <span>Bon à savoir</span>
          </h3>
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FFD3B6] hover:text-[#FAF5EF] transition-colors duration-300 whitespace-nowrap"
          >
            <Pencil className="w-3.5 h-3.5" />
            <span>Modifier</span>
          </button>
        </div>

        <ul className="space-y-3 text-sm text-[#D7C3B3]">
          <li className="flex items-start gap-3">
            <Clock className="w-4 h-4 text-[#FFD3B6] mt-0.5 shrink-0" />
            <span>
              Ouverture des portes à{' '}
              <strong className="font-medium text-[#FAF5EF]">
                {WEDDING_INFO.doorsOpen}
              </strong>{' '}
              · Cérémonie à{' '}
              <strong className="font-medium text-[#FAF5EF]">
                {WEDDING_INFO.ceremonyTime}
              </strong>
              .
            </span>
          </li>
          <li className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#FFD3B6] mt-0.5 shrink-0" />
            <a
              href={WEDDING_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#FFD3B6] transition-colors duration-300"
            >
              <span>
                {WEDDING_INFO.venueName}, {WEDDING_INFO.venueAddress}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </li>
          <li className="flex items-start gap-3">
            <Shirt className="w-4 h-4 text-[#FFD3B6] mt-0.5 shrink-0" />
            <span>
              Dress code souhaité :{' '}
              <strong className="font-medium text-[#FAF5EF]">
                {WEDDING_INFO.dressCode}
              </strong>
              .
            </span>
          </li>
          <li className="flex items-start gap-3">
            <Lock className="w-4 h-4 text-[#FFD3B6] mt-0.5 shrink-0" />
            <span>
              Ce billet est personnel et nominatif : ne le partagez qu’avec les
              proches inclus dans votre groupe.
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}

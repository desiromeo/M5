import { RsvpData, WEDDING_INFO } from '../types/wedding';

export function cleanPhoneDigits(value: string): string {
  return value.replace(/\D/g, '').slice(0, 9);
}

export function formatCongoPhone(digits: string): string {
  const clean = cleanPhoneDigits(digits);
  if (clean.length <= 3) return clean;
  if (clean.length <= 6) return `${clean.slice(0, 3)} ${clean.slice(3)}`;
  return `${clean.slice(0, 3)} ${clean.slice(3, 6)} ${clean.slice(6)}`;
}

export function generateTicketCode(name: string, phone: string, family: string): string {
  const seed = `${name.trim().toUpperCase()}|${phone}|${family}`;
  let hash = 5381;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 33) ^ seed.charCodeAt(i);
  }
  const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let suffix = '';
  let val = Math.abs(hash);
  for (let i = 0; i < 4; i++) {
    suffix += alphabet[val % alphabet.length];
    val = Math.floor(val / alphabet.length) + i * 7 + 13;
  }
  return `GD-27-${suffix}`;
}

export function getTotalGuests(rsvp: RsvpData): number {
  if (rsvp.partyType === 'Seul(e)') return 1;
  if (rsvp.partyType === 'Couple') return 2;
  if (rsvp.partyType === 'Famille') {
    return Math.max(1, rsvp.adultsCount);
  }
  return 1;
}

export function getPartySummary(rsvp: RsvpData): string {
  if (rsvp.partyType === 'Seul(e)') return 'Seul(e) · 1 personne';
  if (rsvp.partyType === 'Couple') return 'Couple · 2 personnes';
  if (rsvp.partyType === 'Famille') {
    const adultsLabel = `${rsvp.adultsCount} ${rsvp.adultsCount > 1 ? 'adultes' : 'adulte'}`;
    if (rsvp.familyMode === 'Avec enfants') {
      return `Famille · ${adultsLabel} & enfants`;
    }
    return `Famille · ${adultsLabel}`;
  }
  return 'À préciser';
}

export function getAdmitLabel(rsvp: RsvpData): string {
  if (rsvp.partyType === 'Famille' && rsvp.familyMode === 'Avec enfants') {
    return 'Admit family';
  }
  const total = getTotalGuests(rsvp);
  if (total === 1) return 'Admit one';
  if (total === 2) return 'Admit two';
  return `Admit ${total} guests`;
}

export function buildQrPayload(rsvp: RsvpData): string {
  return [
    'MARIAGE GRACE & DAVID',
    `CODE:${rsvp.ticketCode}`,
    `INVITE:${rsvp.fullName.trim()}`,
    `FAMILLE:${rsvp.family}`,
    `TEL:+243${rsvp.phoneDigits}`,
    `GROUPE:${getPartySummary(rsvp)}`,
    `REPAS:${rsvp.meal ?? ''}`,
    `BOISSONS:${rsvp.drinks.join(',')}`,
    'LIEU:Salle Les Jardins, Gombe, Kinshasa · 13/03/2027 16:00',
  ].join('\n');
}

export function getDaysUntilWedding(): number {
  const target = new Date(WEDDING_INFO.targetIsoDate).getTime();
  const now = Date.now();
  const diff = target - now;
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export async function downloadTicketAsPng(
  rsvp: RsvpData,
  qrDataUrl: string,
): Promise<void> {
  // Tall vertical rectangular card layout matching Reference Image 1 with comfortable outer margin
  const width = 920;
  const height = 1540;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Outer dark espresso frame margin with subtle chocolate silk texture
  ctx.fillStyle = '#1B110C';
  ctx.fillRect(0, 0, width, height);

  await new Promise<void>((resolve) => {
    const outerImg = new Image();
    outerImg.crossOrigin = 'anonymous';
    outerImg.onload = () => {
      ctx.save();
      ctx.globalAlpha = 0.25;
      const scale = Math.max(width / outerImg.width, height / outerImg.height);
      const drawW = outerImg.width * scale;
      const drawH = outerImg.height * scale;
      ctx.drawImage(outerImg, (width - drawW) / 2, (height - drawH) / 2, drawW, drawH);
      ctx.restore();
      resolve();
    };
    outerImg.onerror = () => resolve();
    outerImg.src = WEDDING_INFO.images.chocolateSilk;
  });

  // Inner tall rounded ivory ticket card (margin = 70px horizontal, 64px vertical)
  const cardX = 70;
  const cardY = 64;
  const cardW = width - 140;
  const cardH = height - 128;

  ctx.fillStyle = '#D6C2AE';
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 36);
  ctx.fill();

  // Subtle champagne satin background image inside the ticket card
  await new Promise<void>((resolve) => {
    const silkImg = new Image();
    silkImg.crossOrigin = 'anonymous';
    silkImg.onload = () => {
      ctx.save();
      drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 36);
      ctx.clip();
      ctx.globalAlpha = 0.24;
      const scale = Math.max(cardW / silkImg.width, cardH / silkImg.height);
      const drawW = silkImg.width * scale;
      const drawH = silkImg.height * scale;
      ctx.drawImage(
        silkImg,
        cardX + (cardW - drawW) / 2,
        cardY + (cardH - drawH) / 2,
        drawW,
        drawH,
      );
      ctx.globalAlpha = 1;
      ctx.fillStyle = 'rgba(214, 194, 174, 0.62)';
      ctx.fillRect(cardX, cardY, cardW, cardH);
      ctx.restore();
      resolve();
    };
    silkImg.onerror = () => resolve();
    silkImg.src = WEDDING_INFO.images.silk;
  });

  // Top Couple Photo inside card
  const photoPad = 36;
  const photoX = cardX + photoPad;
  const photoY = cardY + photoPad;
  const photoW = cardW - photoPad * 2;
  const photoH = 440;

  await new Promise<void>((resolve) => {
    const coupleImg = new Image();
    coupleImg.crossOrigin = 'anonymous';
    coupleImg.onload = () => {
      ctx.save();
      drawRoundedRect(ctx, photoX, photoY, photoW, photoH, 20);
      ctx.clip();
      // Object-cover top-aligned crop
      const scale = Math.max(photoW / coupleImg.width, photoH / coupleImg.height);
      const drawW = coupleImg.width * scale;
      const drawH = coupleImg.height * scale;
      const drawX = photoX + (photoW - drawW) / 2;
      const drawY = photoY;
      ctx.drawImage(coupleImg, drawX, drawY, drawW, drawH);
      ctx.restore();
      resolve();
    };
    coupleImg.onerror = () => resolve();
    coupleImg.src = WEDDING_INFO.images.couple;
  });

  // Top number bar ("13 ——————— 03") right below photo
  const rowY = photoY + photoH + 62;
  ctx.fillStyle = '#1E120C';
  ctx.font = '500 40px "JetBrains Mono", monospace';
  ctx.fillText('13', photoX, rowY);

  const rightNum = '03';
  const rightNumW = ctx.measureText(rightNum).width;
  ctx.fillText(rightNum, photoX + photoW - rightNumW, rowY);

  ctx.strokeStyle = 'rgba(30, 18, 12, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(photoX + 74, rowY - 12);
  ctx.lineTo(photoX + photoW - rightNumW - 24, rowY - 12);
  ctx.stroke();

  // Centered Bold Editorial Title ("Grâce & David")
  const titleY = rowY + 106;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#1E120C';
  ctx.font = '700 84px Georgia, serif';
  ctx.fillText('Grâce & David', width / 2, titleY);

  // Subtitle & Guest Info
  ctx.fillStyle = '#9A4329';
  ctx.font = '500 22px "DM Sans", sans-serif';
  ctx.fillText(
    `${rsvp.fullName.trim()} · ${rsvp.family}`.toUpperCase(),
    width / 2,
    titleY + 56,
  );

  ctx.fillStyle = '#5B3E30';
  ctx.font = '400 22px "DM Sans", sans-serif';
  ctx.fillText(
    `${getPartySummary(rsvp)} · ${rsvp.meal ?? ''}`,
    width / 2,
    titleY + 96,
  );
  ctx.fillText(
    `Boissons : ${rsvp.drinks.join(' · ')}`,
    width / 2,
    titleY + 132,
  );

  // Programme Section inside downloaded ticket card
  const progTopY = titleY + 172;
  ctx.strokeStyle = 'rgba(30, 18, 12, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(photoX, progTopY);
  ctx.lineTo(photoX + photoW, progTopY);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#9A4329';
  ctx.font = '600 16px "JetBrains Mono", monospace';
  ctx.fillText('PROGRAMME', width / 2, progTopY + 36);

  ctx.textAlign = 'left';
  const colGap = 28;
  const colW = (photoW - colGap) / 2;
  WEDDING_INFO.schedule.forEach((item, index) => {
    const col = index % 2;
    const row = Math.floor(index / 2);
    const x = photoX + col * (colW + colGap);
    const y = progTopY + 80 + row * 44;

    ctx.fillStyle = '#9A4329';
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText(item.time, x, y);

    ctx.fillStyle = '#1E120C';
    ctx.font = '500 18px "DM Sans", sans-serif';
    ctx.fillText(item.title, x + 72, y);
  });

  const progBottomY = progTopY + 152;
  ctx.strokeStyle = 'rgba(30, 18, 12, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(photoX, progBottomY);
  ctx.lineTo(photoX + photoW, progBottomY);
  ctx.stroke();

  // 3-Column Date Bar ("13    Mars    2027") above dashed tear line
  const dateRowY = cardY + cardH - 355;
  ctx.fillStyle = '#1E120C';
  ctx.font = '500 22px "JetBrains Mono", monospace';
  ctx.fillText('13', photoX, dateRowY);
  ctx.textAlign = 'center';
  ctx.fillText('Mars', width / 2, dateRowY);
  ctx.textAlign = 'right';
  ctx.fillText('2027', photoX + photoW, dateRowY);
  ctx.textAlign = 'left';

  // Dashed Tear Line across card
  const tearY = dateRowY + 34;
  ctx.save();
  ctx.setLineDash([7, 9]);
  ctx.strokeStyle = 'rgba(30, 18, 12, 0.38)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cardX + 12, tearY);
  ctx.lineTo(cardX + cardW - 12, tearY);
  ctx.stroke();
  ctx.restore();

  // Bottom Stub Left: "● TICKET*" + Code + Venue Info
  const stubY = tearY + 74;
  ctx.fillStyle = '#1E120C';
  ctx.beginPath();
  ctx.arc(photoX + 14, stubY - 14, 13, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = '600 44px "JetBrains Mono", monospace';
  ctx.fillText('TICKET*', photoX + 42, stubY);

  ctx.fillStyle = '#9A4329';
  ctx.font = '600 24px "JetBrains Mono", monospace';
  ctx.fillText(rsvp.ticketCode, photoX, stubY + 60);

  ctx.fillStyle = '#5B3E30';
  ctx.font = '400 18px "DM Sans", sans-serif';
  ctx.fillText(`${WEDDING_INFO.venueName} · ${WEDDING_INFO.venueAddress}`, photoX, stubY + 100);
  ctx.fillText(`Accueil ${WEDDING_INFO.doorsOpen} · Cérémonie ${WEDDING_INFO.ceremonyTime}`, photoX, stubY + 130);
  ctx.fillText(`${getAdmitLabel(rsvp)} · +243 ${formatCongoPhone(rsvp.phoneDigits)}`, photoX, stubY + 160);

  // Bottom Stub Right: Crisp QR Code
  const qrSize = 216;
  const qrX = photoX + photoW - qrSize;
  const qrY = tearY + 46;
  if (qrDataUrl) {
    await new Promise<void>((resolve) => {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, qrX, qrY, qrSize, qrSize);
        resolve();
      };
      img.onerror = () => resolve();
      img.src = qrDataUrl;
    });
  }

  const link = document.createElement('a');
  link.download = `Billet-Grace-David-${rsvp.ticketCode}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

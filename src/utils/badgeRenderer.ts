import type { NigeriaStateId } from '../data/hangout.config';
import { getStateDisplayName, NIGERIA_ZONE_MAP } from './nigeriaMap';

export interface BadgeRenderOptions {
  variant: 'vip' | 'winner';
  fullName: string;
  roleOrAwardTitle: string;
  subtitleOrCategory?: string;
  stateId?: NigeriaStateId;
  avatarCanvas?: HTMLCanvasElement | null;
  pageUrlDisplay: string;
}

let fontsReadyPromise: Promise<void> | null = null;

function waitForFontsOnce(): Promise<void> {
  if (fontsReadyPromise) return fontsReadyPromise;
  fontsReadyPromise = new Promise<void>((resolve) => {
    const timer = window.setTimeout(() => resolve(), 2500);
    if (typeof document !== 'undefined' && 'fonts' in document && document.fonts?.ready) {
      document.fonts.ready
        .then(() => {
          window.clearTimeout(timer);
          resolve();
        })
        .catch(() => {
          window.clearTimeout(timer);
          resolve();
        });
    } else {
      window.clearTimeout(timer);
      resolve();
    }
  });
  return fontsReadyPromise;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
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

function drawWrappedName(
  ctx: CanvasRenderingContext2D,
  rawText: string,
  centerX: number,
  startY: number,
  maxWidth: number
): number {
  const text = (rawText.trim() || 'DonorMatch Lifesaver').slice(0, 48);
  const family = '"Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", sans-serif';

  for (let fontSize = 66; fontSize >= 38; fontSize -= 4) {
    ctx.font = `800 ${fontSize}px ${family}`;
    if (ctx.measureText(text).width <= maxWidth) {
      ctx.fillText(text, centerX, startY);
      return startY + fontSize * 0.45;
    }
  }

  // Two-line smart wrap for long Nigerian full names
  const words = text.split(/\s+/);
  let line1 = '';
  let line2 = '';
  const fontSize = 46;
  ctx.font = `800 ${fontSize}px ${family}`;

  for (const word of words) {
    const candidate = line1 ? `${line1} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth || !line1) {
      line1 = candidate;
    } else {
      line2 = line2 ? `${line2} ${word}` : word;
    }
  }

  if (ctx.measureText(line2).width > maxWidth) {
    while (line2.length > 3 && ctx.measureText(`${line2}...`).width > maxWidth) {
      line2 = line2.slice(0, -1);
    }
    line2 = `${line2}...`;
  }

  ctx.fillText(line1, centerX, startY - 22);
  if (line2) {
    ctx.fillText(line2, centerX, startY + 34);
    return startY + 58;
  }
  return startY + 24;
}

function drawDropCrest(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale: number) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Drop shape centered around (0, 0)
  ctx.beginPath();
  ctx.moveTo(0, -56);
  ctx.bezierCurveTo(22, -26, 44, 2, 44, 28);
  ctx.bezierCurveTo(44, 53, 24, 70, 0, 70);
  ctx.bezierCurveTo(-24, 70, -44, 53, -44, 28);
  ctx.bezierCurveTo(-44, 2, -22, -26, 0, -56);
  ctx.closePath();

  const dropGrad = ctx.createLinearGradient(-30, -50, 35, 65);
  dropGrad.addColorStop(0, '#EF233C');
  dropGrad.addColorStop(0.6, '#A50E20');
  dropGrad.addColorStop(1, '#5C0610');
  ctx.fillStyle = dropGrad;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F6D365';
  ctx.stroke();

  // Two people heads
  ctx.fillStyle = '#FFFDF9';
  ctx.beginPath();
  ctx.arc(-15, 0, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FDE68A';
  ctx.beginPath();
  ctx.arc(15, 0, 7, 0, Math.PI * 2);
  ctx.fill();

  // Inner heart
  ctx.fillStyle = '#FFFDF9';
  ctx.beginPath();
  ctx.moveTo(0, 20);
  ctx.bezierCurveTo(-12, 10, -28, 13, -28, 25);
  ctx.bezierCurveTo(-28, 38, -12, 48, 0, 56);
  ctx.bezierCurveTo(12, 48, 28, 38, 28, 25);
  ctx.bezierCurveTo(28, 13, 12, 10, 0, 20);
  ctx.closePath();
  ctx.fill();

  // ECG pulse line
  ctx.strokeStyle = '#A50E20';
  ctx.lineWidth = 3.6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-18, 31);
  ctx.lineTo(-9, 31);
  ctx.lineTo(-5, 22);
  ctx.lineTo(0, 40);
  ctx.lineTo(5, 19);
  ctx.lineTo(9, 31);
  ctx.lineTo(18, 31);
  ctx.stroke();

  ctx.restore();
}

function drawNormalizedStateSilhouette(
  ctx: CanvasRenderingContext2D,
  stateId: NigeriaStateId,
  boxCenterX: number,
  boxCenterY: number,
  targetSize: number
) {
  const zone = NIGERIA_ZONE_MAP[stateId];
  if (!zone || typeof Path2D === 'undefined') return;

  const { x, y, width, height } = zone.bbox;
  const scale = targetSize / Math.max(width, height, 1);

  ctx.save();
  ctx.translate(boxCenterX - (width * scale) / 2, boxCenterY - (height * scale) / 2);
  ctx.scale(scale, scale);
  ctx.translate(-x, -y);

  const p = new Path2D(zone.path);
  ctx.fillStyle = 'rgba(246, 211, 101, 0.28)';
  ctx.fill(p);
  ctx.lineWidth = 1.8 / scale;
  ctx.strokeStyle = '#F6D365';
  ctx.stroke(p);
  ctx.restore();
}

function computeTicketHash(name: string, stateId?: string): string {
  const seed = `${name.toUpperCase()}-${stateId || 'NG'}-2026`;
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const code = Math.abs(h % 9000 + 1000);
  return `DM26-${(stateId || 'NGA').slice(0, 3).toUpperCase()}-${code}`;
}

/**
 * Deterministic 1080x1920 (9:16 WhatsApp Status & Story Native) 2D Canvas Renderer
 */
export async function renderHangoutBadgeToCanvas(
  canvas: HTMLCanvasElement,
  opts: BadgeRenderOptions
): Promise<void> {
  await waitForFontsOnce();

  const W = 1080;
  const H = 1920;
  if (canvas.width !== W) canvas.width = W;
  if (canvas.height !== H) canvas.height = H;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const family = '"Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", sans-serif';
  const isWinner = opts.variant === 'winner';

  // 1. Deep Gala Crimson Background + Bokeh Lighting
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, '#4A050D');
  bgGrad.addColorStop(0.45, '#2B0307');
  bgGrad.addColorStop(1, '#190104');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  const bokehSpots = [
    { x: 180, y: 240, r: 340, color: 'rgba(184, 12, 34, 0.34)' },
    { x: 920, y: 360, r: 300, color: 'rgba(246, 211, 101, 0.16)' },
    { x: 540, y: 900, r: 460, color: 'rgba(165, 14, 32, 0.24)' },
    { x: 200, y: 1620, r: 320, color: 'rgba(246, 211, 101, 0.13)' },
  ];
  for (const spot of bokehSpots) {
    const rg = ctx.createRadialGradient(spot.x, spot.y, 10, spot.x, spot.y, spot.r);
    rg.addColorStop(0, spot.color);
    rg.addColorStop(1, 'rgba(29, 2, 5, 0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, W, H);
  }

  // 2. Outer Metallic Gold Foil Ticket Frame
  const goldGrad = ctx.createLinearGradient(60, 60, W - 60, H - 60);
  goldGrad.addColorStop(0, '#FDE68A');
  goldGrad.addColorStop(0.35, '#F6D365');
  goldGrad.addColorStop(0.7, '#C59B27');
  goldGrad.addColorStop(1, '#FDE68A');

  drawRoundedRect(ctx, 56, 56, W - 112, H - 112, 44);
  ctx.fillStyle = 'rgba(43, 3, 7, 0.72)';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = goldGrad;
  ctx.stroke();

  drawRoundedRect(ctx, 76, 76, W - 152, H - 152, 32);
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = 'rgba(253, 230, 138, 0.32)';
  ctx.stroke();

  // 3. Top Brand Header + Ribbon Pill
  drawDropCrest(ctx, 540, 185, 0.92);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#FFFDF9';
  ctx.font = `800 44px ${family}`;
  ctx.fillText('DonorMatch.ng', 540, 305);

  ctx.fillStyle = '#F6D365';
  ctx.font = `600 21px ${family}`;
  ctx.fillText('RIGHT DONOR. RIGHT PLACE. RIGHT TIME. SAVE LIVES.', 540, 342);

  // Top Gala Status Pill
  const ribbonText = isWinner ? '★  2026 OFFICIAL AWARD HONOREE  ★' : '★  2026 HANGOUT OFFICIAL VIP PASS  ★';
  drawRoundedRect(ctx, 210, 386, 660, 64, 32);
  ctx.fillStyle = goldGrad;
  ctx.fill();
  ctx.fillStyle = '#2B0307';
  ctx.font = `800 25px ${family}`;
  ctx.fillText(ribbonText, 540, 427);

  // 4. Center Avatar / Gold Medallion Ring
  const avatarCenterY = 675;
  const avatarRadius = 165;

  // Pulsing outer gold rings
  ctx.beginPath();
  ctx.arc(540, avatarCenterY, avatarRadius + 24, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(246, 211, 101, 0.28)';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(540, avatarCenterY, avatarRadius + 10, 0, Math.PI * 2);
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 8;
  ctx.stroke();

  ctx.save();
  ctx.beginPath();
  ctx.arc(540, avatarCenterY, avatarRadius, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();

  if (opts.avatarCanvas) {
    ctx.drawImage(
      opts.avatarCanvas,
      540 - avatarRadius,
      avatarCenterY - avatarRadius,
      avatarRadius * 2,
      avatarRadius * 2
    );
  } else {
    // Rich monogram / star crest fallback
    const innerGrad = ctx.createRadialGradient(540, avatarCenterY - 40, 20, 540, avatarCenterY, avatarRadius);
    innerGrad.addColorStop(0, '#7A0916');
    innerGrad.addColorStop(1, '#2B0307');
    ctx.fillStyle = innerGrad;
    ctx.fillRect(540 - avatarRadius, avatarCenterY - avatarRadius, avatarRadius * 2, avatarRadius * 2);

    const trimmed = opts.fullName.trim();
    if (trimmed.length >= 2) {
      const parts = trimmed.split(/\s+/);
      const initials =
        parts.length >= 2
          ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
          : trimmed.slice(0, 2).toUpperCase();
      ctx.fillStyle = '#FDE68A';
      ctx.font = `800 108px ${family}`;
      ctx.fillText(initials, 540, avatarCenterY + 38);
    } else {
      drawDropCrest(ctx, 540, avatarCenterY - 6, 1.35);
    }
  }
  ctx.restore();

  // 5. Attendee / Honoree Name & Flair Pill
  ctx.fillStyle = '#FFFDF9';
  const afterNameY = drawWrappedName(ctx, opts.fullName, 540, 948, 860);

  const stateName = opts.stateId ? getStateDisplayName(opts.stateId).toUpperCase() : 'NIGERIA';
  const roleBadgeText = `${opts.roleOrAwardTitle.toUpperCase()}  •  ${stateName}`;
  ctx.font = `700 26px ${family}`;
  const pillW = Math.min(880, Math.max(460, ctx.measureText(roleBadgeText).width + 88));
  const pillY = afterNameY + 24;

  drawRoundedRect(ctx, 540 - pillW / 2, pillY, pillW, 64, 32);
  ctx.fillStyle = 'rgba(246, 211, 101, 0.14)';
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#F6D365';
  ctx.stroke();

  ctx.fillStyle = '#FDE68A';
  ctx.fillText(roleBadgeText, 540, pillY + 41);

  // 6. State Vector Emblem + Impact Band
  const cardTop = 1135;
  drawRoundedRect(ctx, 118, cardTop, W - 236, 250, 28);
  ctx.fillStyle = 'rgba(29, 2, 5, 0.66)';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(246, 211, 101, 0.34)';
  ctx.stroke();

  if (opts.stateId) {
    drawNormalizedStateSilhouette(ctx, opts.stateId, 240, cardTop + 125, 130);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#F6D365';
    ctx.font = `700 23px ${family}`;
    ctx.fillText(
      isWinner ? 'HONORED ACROSS OUR COMMUNITY' : `LIGHTING UP ${stateName} FOR SAFE BLOOD`,
      355,
      cardTop + 76
    );

    ctx.fillStyle = '#FFFDF9';
    ctx.font = `800 38px ${family}`;
    ctx.fillText('Virtual Community Hangout', 355, cardTop + 132);
    ctx.fillStyle = '#FDE68A';
    ctx.font = `700 36px ${family}`;
    ctx.fillText('& Awards Ceremony 2026', 355, cardTop + 180);

    ctx.fillStyle = 'rgba(255, 253, 249, 0.78)';
    ctx.font = `500 22px ${family}`;
    ctx.fillText(
      opts.subtitleOrCategory || '2,500+ Donors • 50+ Hospitals • Saving Lives Together',
      355,
      cardTop + 220
    );
  }

  // 7. Perforated Ticket Divider
  const perfY = 1445;
  ctx.save();
  ctx.setLineDash([14, 14]);
  ctx.strokeStyle = 'rgba(246, 211, 101, 0.45)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(118, perfY);
  ctx.lineTo(W - 118, perfY);
  ctx.stroke();
  ctx.restore();

  // Ticket side cutouts
  ctx.fillStyle = '#1D0205';
  ctx.beginPath();
  ctx.arc(56, perfY, 24, -Math.PI / 2, Math.PI / 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(W - 56, perfY, 24, Math.PI / 2, (Math.PI * 3) / 2);
  ctx.fill();

  // 8. Event Date / Time / Platform Stub Footer
  ctx.textAlign = 'center';
  ctx.fillStyle = '#F6D365';
  ctx.font = `700 26px ${family}`;
  ctx.fillText('MONDAY, DECEMBER 28, 2026  •  5:00 PM WAT', 540, 1525);

  ctx.fillStyle = '#FFFDF9';
  ctx.font = `600 28px ${family}`;
  ctx.fillText('LIVE ON GOOGLE MEET  •  @DonorMatchNG', 540, 1575);

  drawRoundedRect(ctx, 220, 1622, 640, 80, 20);
  ctx.fillStyle = 'rgba(246, 211, 101, 0.12)';
  ctx.fill();
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = 'rgba(246, 211, 101, 0.4)';
  ctx.stroke();

  ctx.fillStyle = '#FDE68A';
  ctx.font = `700 24px ${family}`;
  ctx.fillText(`Join & Claim Yours: ${opts.pageUrlDisplay}`, 540, 1671);

  const serial = computeTicketHash(opts.fullName || 'Lifesaver', opts.stateId);
  ctx.fillStyle = 'rgba(255, 253, 249, 0.56)';
  ctx.font = `600 20px ${family}`;
  ctx.fillText(`PASS ID: ${serial}  •  WWW.DONORMATCH.NG`, 540, 1775);
}

/**
 * Exports crisp <350KB JPEG dataURL & Blob (safe below Android WebView 1MB-2MB data-URI limit)
 */
export function exportCanvasJpegDataUrl(canvas: HTMLCanvasElement): string {
  return canvas.toDataURL('image/jpeg', 0.92);
}

export function exportCanvasJpegBlob(canvas: HTMLCanvasElement): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/jpeg', 0.92);
  });
}

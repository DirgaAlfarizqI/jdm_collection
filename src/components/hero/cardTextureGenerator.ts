import * as THREE from 'three';
import { PortfolioConfig } from '../../config/portfolio';

/**
 * Generates the black lanyard strap texture with repeating white "INFORMATIKA"
 * in bold uppercase letters with wide letter-spacing and subtle crimson edge stitching.
 */
export function createLanyardStrapTexture(text = 'INFORMATIKA'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  // Base deep matte black fabric
  ctx.fillStyle = '#070405';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle fabric weave lines
  ctx.strokeStyle = 'rgba(245, 240, 240, 0.035)';
  ctx.lineWidth = 2;
  for (let x = 0; x < canvas.width; x += 8) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }

  // Border stitching accents on edges (Blood Red #8A0303 / #B30B0B)
  ctx.strokeStyle = 'rgba(179, 11, 11, 0.45)';
  ctx.lineWidth = 3;
  ctx.setLineDash([12, 8]);
  ctx.beginPath();
  ctx.moveTo(0, 12);
  ctx.lineTo(canvas.width, 12);
  ctx.moveTo(0, canvas.height - 12);
  ctx.lineTo(canvas.width, canvas.height - 12);
  ctx.stroke();
  ctx.setLineDash([]);

  // Repeating "INFORMATIKA" text with wide tracking
  ctx.fillStyle = '#F5F0F0';
  ctx.font = '800 36px "Plus Jakarta Sans", "Inter", sans-serif';
  ctx.textBaseline = 'middle';

  const spacedText = text.toUpperCase().split('').join(' ');
  const separator = '   •   ';
  const unit = spacedText + separator;

  let currentX = 28;
  while (currentX < canvas.width) {
    ctx.fillText(unit, currentX, canvas.height / 2 + 2);
    currentX += ctx.measureText(unit).width;
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.repeat.set(3, 1);
  texture.anisotropy = 16;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Helper to draw a rounded rectangle on a 2D canvas context
 */
function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/**
 * Draws a crisp stylized QR code on the ID card canvas
 */
function drawQRCode(ctx: CanvasRenderingContext2D, startX: number, startY: number, size: number) {
  const modules = 11;
  const cell = size / modules;

  // White QR container
  ctx.fillStyle = '#F5F0F0';
  roundRect(ctx, startX - 10, startY - 10, size + 20, size + 20, 12);
  ctx.fill();

  const pattern = [
    [1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1],
    [1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1],
    [1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1],
    [1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1],
    [0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0],
    [1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1],
    [1, 0, 0, 0, 1, 1, 0, 1, 0, 1, 0],
    [1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1],
    [1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1],
  ];

  ctx.fillStyle = '#0A0405';
  for (let r = 0; r < modules; r++) {
    for (let c = 0; c < modules; c++) {
      if (pattern[r][c]) {
        ctx.fillRect(startX + c * cell, startY + r * cell, cell - 0.5, cell - 0.5);
      }
    }
  }
}

/**
 * Generates the Front texture of the Student / Developer ID Card (Blood Red 60-30-10 Palette)
 */
export function createCardFrontTexture(
  config: PortfolioConfig,
  avatarImage?: HTMLImageElement | null
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 720;
  canvas.height = 1040;
  const ctx = canvas.getContext('2d')!;

  // 1. Dark Blood-Obsidian metallic card background (60% & 30%)
  const bgGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  bgGrad.addColorStop(0, '#16080A');
  bgGrad.addColorStop(0.5, '#120708');
  bgGrad.addColorStop(1, '#0A0405');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 2. Top crimson blood glow aura (10% accent)
  const radialGlow = ctx.createRadialGradient(360, 165, 20, 360, 185, 420);
  radialGlow.addColorStop(0, 'rgba(179, 11, 11, 0.32)');
  radialGlow.addColorStop(0.55, 'rgba(138, 3, 3, 0.12)');
  radialGlow.addColorStop(1, 'rgba(10, 4, 5, 0)');
  ctx.fillStyle = radialGlow;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 3. Subtle circuit / tech grid pattern
  ctx.strokeStyle = 'rgba(138, 3, 3, 0.14)';
  ctx.lineWidth = 1.5;
  for (let x = 40; x < canvas.width; x += 60) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let y = 40; y < canvas.height; y += 60) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  // Circuit trace nodes
  ctx.strokeStyle = 'rgba(225, 29, 46, 0.25)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(50, 180);
  ctx.lineTo(130, 180);
  ctx.lineTo(165, 215);
  ctx.moveTo(670, 240);
  ctx.lineTo(590, 240);
  ctx.lineTo(550, 280);
  ctx.moveTo(60, 790);
  ctx.lineTo(140, 790);
  ctx.lineTo(175, 755);
  ctx.stroke();

  // Top punch slot shadow
  ctx.fillStyle = '#050202';
  roundRect(ctx, 290, 28, 140, 22, 11);
  ctx.fill();
  ctx.strokeStyle = 'rgba(245, 240, 240, 0.14)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // 4. Header Bar: INFORMATIKA & Campus Badge
  ctx.fillStyle = 'rgba(138, 3, 3, 0.22)';
  roundRect(ctx, 48, 82, 245, 42, 21);
  ctx.fill();
  ctx.strokeStyle = 'rgba(225, 29, 46, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Status dot
  ctx.fillStyle = '#E11D2E';
  ctx.beginPath();
  ctx.arc(74, 103, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#F5F0F0';
  ctx.font = '700 18px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('INFORMATIKA // ID', 92, 109);

  // Chip icon on right
  ctx.fillStyle = 'rgba(179, 11, 11, 0.2)';
  roundRect(ctx, 595, 78, 74, 54, 10);
  ctx.fill();
  ctx.strokeStyle = '#B30B0B';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(595, 96);
  ctx.lineTo(669, 96);
  ctx.moveTo(595, 114);
  ctx.lineTo(669, 114);
  ctx.moveTo(632, 78);
  ctx.lineTo(632, 132);
  ctx.stroke();

  // 5. Profile Avatar Frame
  const centerX = canvas.width / 2;
  const avatarY = 305;
  const avatarRadius = 128;

  // Outer glowing crimson ring
  const ringGrad = ctx.createLinearGradient(
    centerX - 135,
    avatarY - 135,
    centerX + 135,
    avatarY + 135
  );
  ringGrad.addColorStop(0, '#E11D2E');
  ringGrad.addColorStop(0.5, '#B30B0B');
  ringGrad.addColorStop(1, '#8A0303');

  ctx.save();
  ctx.beginPath();
  ctx.arc(centerX, avatarY, avatarRadius + 8, 0, Math.PI * 2);
  ctx.fillStyle = ringGrad;
  ctx.fill();

  // Clip avatar circle
  ctx.beginPath();
  ctx.arc(centerX, avatarY, avatarRadius, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();

  if (avatarImage && avatarImage.complete && avatarImage.naturalWidth > 0) {
    ctx.drawImage(
      avatarImage,
      centerX - avatarRadius,
      avatarY - avatarRadius,
      avatarRadius * 2,
      avatarRadius * 2
    );
  } else {
    // Fallback procedural developer avatar in Blood Red palette
    const avBg = ctx.createLinearGradient(centerX, avatarY - 120, centerX, avatarY + 120);
    avBg.addColorStop(0, '#1D0A0D');
    avBg.addColorStop(1, '#0A0405');
    ctx.fillStyle = avBg;
    ctx.fillRect(
      centerX - avatarRadius,
      avatarY - avatarRadius,
      avatarRadius * 2,
      avatarRadius * 2
    );

    ctx.fillStyle = '#E11D2E';
    ctx.beginPath();
    ctx.arc(centerX, avatarY - 26, 42, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#8A0303';
    ctx.beginPath();
    ctx.arc(centerX, avatarY + 105, 88, Math.PI, 0);
    ctx.fill();
  }
  ctx.restore();

  // Verified Developer Pill under avatar
  ctx.fillStyle = '#120708';
  roundRect(ctx, centerX - 110, avatarY + 105, 220, 38, 19);
  ctx.fill();
  ctx.strokeStyle = '#E11D2E';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#F5F0F0';
  ctx.font = '700 17px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('★ INFORMATIKA', centerX, avatarY + 130);

  // 6. Identity Text (Name, Role, Campus)
  ctx.fillStyle = '#F5F0F0';
  const nameFontSize = config.identity.name.length > 20 ? 34 : 42;
  ctx.font = `800 ${nameFontSize}px "Plus Jakarta Sans", sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillText(config.identity.name, centerX, 520);

  // Role with bright crimson highlight
  ctx.fillStyle = '#E11D2E';
  ctx.font = '600 22px "Inter", sans-serif';
  ctx.fillText(config.identity.roles[0] + ' • ' + config.identity.roles[1], centerX, 562);

  // Campus name
  ctx.fillStyle = '#B8A9A9';
  ctx.font = '500 21px "Inter", sans-serif';
  ctx.fillText(config.identity.campus, centerX, 602);

  // Divider line
  const divGrad = ctx.createLinearGradient(80, 640, canvas.width - 80, 640);
  divGrad.addColorStop(0, 'rgba(138, 3, 3, 0)');
  divGrad.addColorStop(0.5, 'rgba(225, 29, 46, 0.7)');
  divGrad.addColorStop(1, 'rgba(138, 3, 3, 0)');
  ctx.strokeStyle = divGrad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(70, 642);
  ctx.lineTo(canvas.width - 70, 642);
  ctx.stroke();

  // 7. Bottom Meta Grid + QR Code
  ctx.textAlign = 'left';
  ctx.fillStyle = '#B8A9A9';
  ctx.font = '600 15px "JetBrains Mono", monospace';
  ctx.fillText('PROGRAM STUDI', 68, 698);

  ctx.fillStyle = '#F5F0F0';
  ctx.font = '700 24px "JetBrains Mono", monospace';
  ctx.fillText(config.identity.faculty, 68, 732);

  ctx.fillStyle = '#B8A9A9';
  ctx.font = '600 15px "JetBrains Mono", monospace';
  ctx.fillText('FOKUS KEAHLIAN', 68, 782);

  ctx.fillStyle = '#E11D2E';
  ctx.font = '700 22px "Inter", sans-serif';
  ctx.fillText('Full-Stack & Cloud Native', 68, 814);

  ctx.fillStyle = '#B8A9A9';
  ctx.font = '600 15px "JetBrains Mono", monospace';
  ctx.fillText('STATUS', 68, 864);

  ctx.fillStyle = '#F5F0F0';
  ctx.font = '700 20px "Inter", sans-serif';
  ctx.fillText('● ACTIVE STUDENT', 68, 895);

  // Draw QR Code on bottom right
  drawQRCode(ctx, 505, 695, 138);

  ctx.fillStyle = '#B8A9A9';
  ctx.font = '500 14px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('SCAN QR CODE', 574, 868);

  // Bottom hint bar
  ctx.fillStyle = 'rgba(26, 9, 11, 0.85)';
  roundRect(ctx, 48, 940, canvas.width - 96, 54, 16);
  ctx.fill();
  ctx.strokeStyle = 'rgba(138, 3, 3, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#B8A9A9';
  ctx.font = '500 17px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('DRAG TO SWING  •  CLICK CARD TO FLIP ↻', centerX, 973);

  // Outer card border
  ctx.strokeStyle = 'rgba(179, 11, 11, 0.5)';
  ctx.lineWidth = 6;
  roundRect(ctx, 6, 6, canvas.width - 12, canvas.height - 12, 36);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 16;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates the Back texture of the ID Card featuring Social Links & Terminal Code snippet
 */
export function createCardBackTexture(config: PortfolioConfig): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 720;
  canvas.height = 1040;
  const ctx = canvas.getContext('2d')!;

  // Base dark blood gradient
  const bgGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  bgGrad.addColorStop(0, '#0A0405');
  bgGrad.addColorStop(0.5, '#120708');
  bgGrad.addColorStop(1, '#1A090B');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle circuit lines
  ctx.strokeStyle = 'rgba(138, 3, 3, 0.12)';
  ctx.lineWidth = 1.5;
  for (let x = 40; x < canvas.width; x += 60) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }

  // Top punch slot
  ctx.fillStyle = '#050202';
  roundRect(ctx, 290, 28, 140, 22, 11);
  ctx.fill();

  // Magnetic Stripe
  ctx.fillStyle = '#040102';
  ctx.fillRect(0, 95, canvas.width, 88);

  // Header
  const centerX = canvas.width / 2;
  ctx.fillStyle = '#E11D2E';
  ctx.font = '700 20px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('// CONNECT & SOCIAL NETWORKS', centerX, 245);

  ctx.fillStyle = '#F5F0F0';
  ctx.font = '800 36px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Informasi Sosial Media', centerX, 295);

  // Social Link Cards
  const items = [
    { label: 'GITHUB', value: config.socials.github.replace('https://', ''), color: '#F5F0F0' },
    { label: 'LINKEDIN', value: config.socials.linkedin.replace('https://', ''), color: '#E11D2E' },
    { label: 'INSTAGRAM', value: config.socials.instagram.replace('https://', ''), color: '#FB7185' },
    { label: 'EMAIL', value: config.socials.email, color: '#F5F0F0' },
  ];

  items.forEach((item, idx) => {
    const y = 345 + idx * 105;
    ctx.fillStyle = 'rgba(18, 7, 8, 0.92)';
    roundRect(ctx, 56, y, canvas.width - 112, 86, 18);
    ctx.fill();
    ctx.strokeStyle = 'rgba(179, 11, 11, 0.45)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = item.color;
    ctx.font = '700 16px "JetBrains Mono", monospace';
    ctx.fillText(item.label, 86, y + 34);

    ctx.fillStyle = '#B8A9A9';
    ctx.font = '600 20px "Inter", sans-serif';
    ctx.fillText(item.value, 86, y + 65);
  });

  // Code signature box
  ctx.fillStyle = 'rgba(10, 4, 5, 0.9)';
  roundRect(ctx, 56, 785, canvas.width - 112, 125, 16);
  ctx.fill();
  ctx.strokeStyle = 'rgba(138, 3, 3, 0.4)';
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.font = '500 18px "JetBrains Mono", monospace';
  ctx.fillStyle = '#E11D2E';
  ctx.fillText('const identity = {', 82, 822);
  ctx.fillStyle = '#F5F0F0';
  ctx.fillText(`  campus: "${config.identity.campus}",`, 82, 852);
  ctx.fillStyle = '#B8A9A9';
  ctx.fillText('  major: "Informatika"', 82, 880);
  ctx.fillStyle = '#E11D2E';
  ctx.fillText('};', 82, 902);

  // Footer prompt
  ctx.fillStyle = '#B8A9A9';
  ctx.font = '500 17px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('KLIK KARTU UNTUK KEMBALI KE SISI DEPAN ↻', centerX, 972);

  // Outer card border
  ctx.strokeStyle = 'rgba(179, 11, 11, 0.5)';
  ctx.lineWidth = 6;
  roundRect(ctx, 6, 6, canvas.width - 12, canvas.height - 12, 36);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 16;
  texture.needsUpdate = true;
  return texture;
}

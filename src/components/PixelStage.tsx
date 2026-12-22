import React, { useEffect, useRef } from 'react';
import type {
  DeskId,
  SceneContext,
  SpeakerId,
  TaskAlertState,
  WeatherType,
} from '../types/game';

interface PixelStageProps {
  context: SceneContext;
  weather?: WeatherType;
  speaker: SpeakerId;
  speakerName?: string;
  isSpeaking?: boolean;
  sanity?: number;
  rankIndex?: number;
  totalRanks?: number;
  deskTasks?: Partial<Record<DeskId, TaskAlertState>>;
  sleepingDesks?: DeskId[];
  hasActiveTapTask?: boolean;
  onCollectDeskTask?: (deskId: DeskId) => void;
  onWakeSleepingDesk?: (deskId: DeskId) => void;
  onTapWork?: () => void;
  onOpenDialogue?: () => void;
}

const LOGICAL_WIDTH = 360;
const LOGICAL_HEIGHT = 480;

interface DeskSpec {
  id: DeskId;
  x: number;
  y: number;
  w: number;
  label: string;
  slot: number;
  shirt: string;
  tie: string;
  hair: string;
  skin: string;
  hairStyle: 'parted' | 'bun' | 'receding' | 'spiky';
  isExec?: boolean;
  hasGlasses?: boolean;
  hasMustache?: boolean;
  hasTea?: boolean;
}

const ALL_DESKS: DeskSpec[] = [
  // Top Exec Row (y = 204)
  { id: 'vp', x: 68, y: 204, w: 76, label: 'V.P.', slot: 8, shirt: '#3F4BD8', tie: '#FFC145', hair: '#4A4E69', skin: '#F4C7A1', hairStyle: 'parted', isExec: true, hasGlasses: true, hasMustache: true, hasTea: true },
  { id: 'dmd', x: 180, y: 204, w: 76, label: 'D.M.D.', slot: 9, shirt: '#2B2D42', tie: '#FF6B6B', hair: '#6C757D', skin: '#E6B48A', hairStyle: 'receding', isExec: true, hasGlasses: true, hasMustache: true },
  { id: 'md', x: 292, y: 204, w: 76, label: 'M.D.', slot: 10, shirt: '#1E2749', tie: '#FFC145', hair: '#9A8C98', skin: '#F4C7A1', hairStyle: 'receding', isExec: true, hasGlasses: true, hasMustache: true, hasTea: true },

  // Mid Management Row (y = 310)
  { id: 'agm', x: 50, y: 310, w: 72, label: 'A.G.M.', slot: 4, shirt: '#2EC4B6', tie: '#FFFFFF', hair: '#2B2D42', skin: '#F4C7A1', hairStyle: 'spiky', hasTea: true },
  { id: 'gm', x: 136, y: 310, w: 72, label: 'G.M.', slot: 5, shirt: '#9B5DE5', tie: '#FFC145', hair: '#2B2D42', skin: '#F8D4B4', hairStyle: 'bun' },
  { id: 'dgm', x: 224, y: 310, w: 72, label: 'D.G.M.', slot: 6, shirt: '#3F4BD8', tie: '#FF6B6B', hair: '#4A4E69', skin: '#E6B48A', hairStyle: 'parted', hasGlasses: true },
  { id: 'manager', x: 310, y: 310, w: 72, label: 'Manager', slot: 7, shirt: '#00BBF9', tie: '#2B2D42', hair: '#2B2D42', skin: '#F4C7A1', hairStyle: 'spiky', hasTea: true },

  // Front Cubicle Row (y = 416)
  { id: 'am', x: 50, y: 416, w: 72, label: 'A.M.', slot: 3, shirt: '#2EC4B6', tie: '#2B2D42', hair: '#2B2D42', skin: '#F4C7A1', hairStyle: 'parted' },
  { id: 'fulltime', x: 136, y: 416, w: 72, label: 'Full-time', slot: 2, shirt: '#5B6CFF', tie: '#FFC145', hair: '#2B2D42', skin: '#F8D4B4', hairStyle: 'bun', hasTea: true },
  { id: 'contract', x: 224, y: 416, w: 72, label: 'Contract', slot: 1, shirt: '#FFC145', tie: '#3F4BD8', hair: '#2B2D42', skin: '#E6B48A', hairStyle: 'spiky' },
  { id: 'intern', x: 310, y: 416, w: 72, label: 'Intern', slot: 0, shirt: '#B8B5FF', tie: '#3F4BD8', hair: '#2B2D42', skin: '#F4C7A1', hairStyle: 'parted' },
];

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function fillRounded(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string | CanvasGradient,
  stroke?: string,
  lineWidth: number = 1.5
) {
  roundRectPath(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

function drawCloud(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number
) {
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.beginPath();
  ctx.arc(x, y, 7 * scale, 0, Math.PI * 2);
  ctx.arc(x + 8 * scale, y - 2.5 * scale, 9 * scale, 0, Math.PI * 2);
  ctx.arc(x + 17 * scale, y, 6.5 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawPlant(ctx: CanvasRenderingContext2D, x: number, y: number) {
  ctx.fillStyle = 'rgba(43, 45, 66, 0.14)';
  ctx.beginPath();
  ctx.ellipse(x, y + 16, 10, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  fillRounded(ctx, x - 7, y + 4, 14, 12, 3, '#E07A5F', '#2B2D42', 1.5);
  fillRounded(ctx, x - 9, y + 2, 18, 4, 2, '#F29479', '#2B2D42', 1.5);

  ctx.fillStyle = '#2EC4B6';
  ctx.beginPath();
  ctx.arc(x - 5, y - 2, 6, 0, Math.PI * 2);
  ctx.arc(x + 5, y - 2, 6, 0, Math.PI * 2);
  ctx.arc(x, y - 7, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#5FE3D6';
  ctx.beginPath();
  ctx.arc(x - 2, y - 8, 3, 0, Math.PI * 2);
  ctx.fill();
}

/** Layer 1: Visible Office Swivel Chair (w=30, h=30, top at d.y - 42) */
function drawOfficeChair(
  ctx: CanvasRenderingContext2D,
  x: number,
  deskY: number,
  isExec: boolean
) {
  const topY = deskY - 42;
  const outerFill = isExec ? '#3D2B24' : '#3B4252';
  const cushionFill = isExec ? '#5C4033' : '#4C566A';

  // Chair stem shadow behind desk
  ctx.fillStyle = '#2B2D42';
  ctx.fillRect(x - 2, deskY - 12, 4, 12);

  // Outer chair backrest (w=30, h=30, top at deskY - 42)
  fillRounded(ctx, x - 15, topY, 30, 30, 8, outerFill, '#2B2D42', 1.5);
  // Cushioned inner seatback
  fillRounded(ctx, x - 12, topY + 3, 24, 23, 6, cushionFill);
  // Subtle cushion seam
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x - 8, topY + 14);
  ctx.lineTo(x + 8, topY + 14);
  ctx.stroke();

  // Visible armrests on left and right
  fillRounded(ctx, x - 18, deskY - 16, 5, 13, 2, outerFill, '#2B2D42', 1.2);
  fillRounded(ctx, x + 13, deskY - 16, 5, 13, 2, outerFill, '#2B2D42', 1.2);
}

/** Layer 2: Unmistakable Seated Humanoid (100% unobstructed above desk) */
function drawSeatedHuman(
  ctx: CanvasRenderingContext2D,
  x: number,
  deskY: number,
  shirt: string,
  tie: string,
  hair: string,
  skin: string,
  hairStyle: DeskSpec['hairStyle'],
  t: number,
  isActive: boolean,
  isSleeping: boolean,
  blinkSeed: number,
  hasGlasses?: boolean,
  hasMustache?: boolean
) {
  const bob = isActive
    ? Math.sin(t * 5) * 1.2
    : Math.sin(t * 2 + blinkSeed) * 0.6;

  // Shoulders & Torso: w=26, h=20 from deskY - 18 to deskY + 2
  const torsoTop = deskY - 18 + bob;
  fillRounded(ctx, x - 13, torsoTop, 26, 20, 8, shirt, '#2B2D42', 1.5);

  // White collar & tie / lapels
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(x - 5, torsoTop);
  ctx.lineTo(x + 5, torsoTop);
  ctx.lineTo(x, torsoTop + 7);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = tie;
  ctx.beginPath();
  ctx.moveTo(x - 2, torsoTop + 4);
  ctx.lineTo(x + 2, torsoTop + 4);
  ctx.lineTo(x + 2.5, torsoTop + 15);
  ctx.lineTo(x, torsoTop + 18);
  ctx.lineTo(x - 2.5, torsoTop + 15);
  ctx.closePath();
  ctx.fill();

  // Neck: w=6, h=4 at deskY - 21
  ctx.fillStyle = skin;
  ctx.fillRect(x - 3, deskY - 21 + bob, 6, 4);

  // Head: radius 11.5 centered at deskY - 31 (top at deskY - 42.5, bottom at deskY - 19.5)
  const headY = deskY - 31 + bob;

  if (hairStyle === 'bun') {
    ctx.fillStyle = hair;
    ctx.beginPath();
    ctx.arc(x, headY - 12, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = skin;
  ctx.strokeStyle = '#2B2D42';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(x, headY, 11.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Distinct Hair Styles
  ctx.fillStyle = hair;
  ctx.beginPath();
  if (hairStyle === 'receding') {
    ctx.arc(x - 7, headY - 5, 4.5, Math.PI * 0.9, Math.PI * 2);
    ctx.arc(x + 7, headY - 5, 4.5, Math.PI, Math.PI * 2.1);
  } else if (hairStyle === 'spiky') {
    ctx.arc(x, headY - 3, 11.5, Math.PI, Math.PI * 2);
    ctx.moveTo(x - 7, headY - 11);
    ctx.lineTo(x - 3, headY - 17);
    ctx.lineTo(x + 1, headY - 11);
    ctx.lineTo(x + 5, headY - 16);
    ctx.lineTo(x + 8, headY - 10);
  } else {
    ctx.arc(x, headY - 3, 11.5, Math.PI * 0.92, Math.PI * 2.08);
  }
  ctx.fill();

  // Eyebrows
  ctx.strokeStyle = '#2B2D42';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(x - 6, headY - 4.5);
  ctx.lineTo(x - 2, headY - 5);
  ctx.moveTo(x + 2, headY - 5);
  ctx.lineTo(x + 6, headY - 4.5);
  ctx.stroke();

  // Rosy cheeks
  ctx.fillStyle = 'rgba(255, 107, 107, 0.4)';
  ctx.beginPath();
  ctx.ellipse(x - 6.5, headY + 2.5, 2.5, 1.4, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 6.5, headY + 2.5, 2.5, 1.4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Expressive Eyes (white sclera + dark pupils, blinking!)
  const blinkPhase = (t * 10 + blinkSeed * 7) % 50;
  const isBlinking = blinkPhase > 48;

  if (isSleeping || isBlinking) {
    ctx.strokeStyle = '#2B2D42';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x - 6, headY - 1);
    ctx.lineTo(x - 2, headY - 1);
    ctx.moveTo(x + 2, headY - 1);
    ctx.lineTo(x + 6, headY - 1);
    ctx.stroke();
  } else {
    // White sclera
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(x - 4, headY - 1, 2.4, 2.2, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 4, headY - 1, 2.4, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Dark pupils
    ctx.fillStyle = '#2B2D42';
    ctx.beginPath();
    ctx.arc(x - 4, headY - 1, 1.3, 0, Math.PI * 2);
    ctx.arc(x + 4, headY - 1, 1.3, 0, Math.PI * 2);
    ctx.fill();

    if (hasGlasses) {
      ctx.strokeStyle = '#4A4E69';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(x - 4, headY - 1, 3.4, 0, Math.PI * 2);
      ctx.moveTo(x - 0.6, headY - 1);
      ctx.lineTo(x + 0.6, headY - 1);
      ctx.arc(x + 4, headY - 1, 3.4, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // Mustache for execs/boss
  if (hasMustache) {
    ctx.fillStyle = hair;
    ctx.beginPath();
    ctx.ellipse(x, headY + 3, 4.2, 1.4, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mouth (smile or 'o' when sleeping)
  if (isSleeping) {
    ctx.fillStyle = '#8D5B4C';
    ctx.beginPath();
    ctx.arc(x, headY + 5.2, 1.7, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.strokeStyle = '#8D5B4C';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(x, headY + 3.5, 2.3, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }
}

/** Layer 3: Desk & Side-Mounted Laptop (center completely clear!) */
function drawDeskAndSideLaptop(
  ctx: CanvasRenderingContext2D,
  x: number,
  deskY: number,
  w: number,
  label: string,
  isPlayerDesk: boolean,
  isExec: boolean,
  hasTea: boolean,
  t: number
) {
  // Soft shadow on wooden floor
  ctx.fillStyle = 'rgba(43, 45, 66, 0.14)';
  roundRectPath(ctx, x - w / 2 + 2, deskY + 26, w, 8, 4);
  ctx.fill();

  // Player glowing highlight ring
  if (isPlayerDesk) {
    const pulse = 0.6 + 0.4 * Math.sin(t * 5);
    ctx.save();
    ctx.strokeStyle = `rgba(91, 108, 255, ${pulse})`;
    ctx.lineWidth = 2.5;
    roundRectPath(ctx, x - w / 2 - 4, deskY - 3, w + 8, 36, 10);
    ctx.stroke();
    ctx.restore();
  }

  // Desk front (deskY + 10 to deskY + 30)
  fillRounded(
    ctx,
    x - w / 2,
    deskY + 10,
    w,
    20,
    6,
    isExec ? '#9C6644' : '#F3E9DC',
    '#2B2D42',
    1.5
  );

  // Desk top (deskY to deskY + 12)
  fillRounded(
    ctx,
    x - w / 2 - 2,
    deskY,
    w + 4,
    12,
    5,
    isExec ? '#B08968' : '#FFFFFF',
    '#2B2D42',
    1.5
  );

  // Side-mounted Laptop on LEFT corner (x = d.x - 28, y = d.y - 6, w = 15, h = 11)
  fillRounded(
    ctx,
    x - 28,
    deskY - 6,
    15,
    11,
    2.5,
    '#2B2D42'
  );
  fillRounded(
    ctx,
    x - 26.5,
    deskY - 4.5,
    12,
    8,
    1.5,
    isPlayerDesk ? '#8EC5FC' : '#B8B5FF'
  );

  // Flat keyboard in center of desk top (x = d.x - 10, y = d.y + 3, w = 20, h = 5)
  fillRounded(ctx, x - 10, deskY + 3, 20, 5, 1.5, '#E2E8F0', '#8D99AE', 1);

  // Tea mug on RIGHT corner
  if (hasTea) {
    fillRounded(ctx, x + 16, deskY + 2, 7, 7, 2, '#FFC145', '#2B2D42', 1.2);
    const steamOff = Math.sin(t * 4) * 1.4;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x + 19.5, deskY + 1);
    ctx.quadraticCurveTo(x + 19.5 + steamOff, deskY - 2, x + 19.5, deskY - 5);
    ctx.stroke();
  }

  // Rounded pill nameplate on desk front
  const pillW = Math.min(w - 10, 52);
  fillRounded(
    ctx,
    x - pillW / 2,
    deskY + 14,
    pillW,
    12,
    6,
    isPlayerDesk ? '#5B6CFF' : '#FFFFFF',
    '#2B2D42',
    1.2
  );
  ctx.fillStyle = isPlayerDesk ? '#FFFFFF' : '#2B2D42';
  ctx.font = '700 7.5px Nunito, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x, deskY + 20.5);
}

/** Layer 4: Typing Hands resting ON TOP of the desk keyboard */
function drawTypingHands(
  ctx: CanvasRenderingContext2D,
  x: number,
  deskY: number,
  skin: string,
  t: number,
  isActive: boolean,
  isSleeping: boolean
) {
  const leftY = isActive && !isSleeping ? deskY + 4 + Math.sin(t * 14) * 1.3 : deskY + 5;
  const rightY = isActive && !isSleeping ? deskY + 4 + Math.cos(t * 14) * 1.3 : deskY + 5;

  ctx.fillStyle = skin;
  ctx.strokeStyle = '#2B2D42';
  ctx.lineWidth = 1.2;

  ctx.beginPath();
  ctx.arc(x - 6, leftY, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(x + 6, rightY, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

/** Layer 5: Overhead Alerts anchored around (d.x + 18, d.y - 46) */
function drawYouTag(
  ctx: CanvasRenderingContext2D,
  x: number,
  deskY: number,
  t: number,
  hasActiveTapTask: boolean
) {
  const bob = Math.sin(t * (hasActiveTapTask ? 5 : 4)) * (hasActiveTapTask ? 2.2 : 2);
  const by = deskY - 46 + bob;
  fillRounded(
    ctx,
    x + 18 - 17,
    by - 7,
    34,
    14,
    7,
    hasActiveTapTask ? '#FFC145' : '#2EC4B6',
    '#2B2D42',
    1.5
  );
  ctx.fillStyle = hasActiveTapTask ? '#2B2D42' : '#FFFFFF';
  ctx.font = '700 8px Fredoka, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(hasActiveTapTask ? 'WORK' : 'YOU', x + 18, by + 0.5);
}

function drawYellowBubble(
  ctx: CanvasRenderingContext2D,
  x: number,
  deskY: number,
  t: number
) {
  const bx = x + 18;
  const by = deskY - 46 + Math.abs(Math.sin(t * 4.5)) * -3.5;

  fillRounded(ctx, bx - 11, by - 10, 22, 19, 8, '#FFC145', '#2B2D42', 1.6);
  // Pointer toward seated human
  ctx.fillStyle = '#FFC145';
  ctx.beginPath();
  ctx.moveTo(bx - 6, by + 8);
  ctx.lineTo(bx - 1, by + 8);
  ctx.lineTo(bx - 8, by + 13);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#2B2D42';
  ctx.font = '700 12px Fredoka, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('!', bx, by);
}

function drawRedBubble(
  ctx: CanvasRenderingContext2D,
  x: number,
  deskY: number,
  t: number
) {
  const bx = x + 18;
  const by = deskY - 46;
  const scale = 1 + 0.08 * Math.sin(t * 9);

  ctx.save();
  ctx.translate(bx, by);
  ctx.scale(scale, scale);

  ctx.fillStyle = 'rgba(255, 107, 107, 0.35)';
  roundRectPath(ctx, -14, -12, 28, 24, 10);
  ctx.fill();

  fillRounded(ctx, -12, -10, 24, 19, 8, '#FF6B6B', '#2B2D42', 1.6);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 11px Fredoka, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('!!', 0, 0);
  ctx.restore();
}

function drawCartoonBomb(
  ctx: CanvasRenderingContext2D,
  x: number,
  deskY: number,
  t: number
) {
  const bx = x + 18 + Math.sin(t * 28) * 1.5;
  const by = deskY - 44;

  ctx.strokeStyle = '#8D5B4C';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(bx + 2, by - 8);
  ctx.quadraticCurveTo(bx + 7, by - 14, bx + 10, by - 11);
  ctx.stroke();

  const sparkR = 2.8 + Math.sin(t * 20) * 1.4;
  ctx.fillStyle = '#FFC145';
  ctx.beginPath();
  ctx.arc(bx + 10, by - 11, sparkR + 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FF6B6B';
  ctx.beginPath();
  ctx.arc(bx + 10, by - 11, sparkR, 0, Math.PI * 2);
  ctx.fill();

  fillRounded(ctx, bx - 3, by - 10, 6, 3.5, 1.5, '#8D99AE', '#2B2D42', 1.2);
  ctx.fillStyle = '#2B2D42';
  ctx.beginPath();
  ctx.arc(bx, by, 8.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.beginPath();
  ctx.arc(bx - 2.8, by - 2.8, 2.2, 0, Math.PI * 2);
  ctx.fill();
}

function drawZzzBubble(
  ctx: CanvasRenderingContext2D,
  x: number,
  deskY: number,
  t: number
) {
  const bx = x + 18;
  const by = deskY - 46 + Math.sin(t * 2.5) * 2;
  fillRounded(ctx, bx - 15, by - 8, 30, 15, 7.5, '#B8B5FF', '#2B2D42', 1.4);
  ctx.fillStyle = '#2B2D42';
  ctx.font = '700 8px Fredoka, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('z z Z', bx, by);
}

export const PixelStage: React.FC<PixelStageProps> = ({
  context,
  weather = 'sunny',
  rankIndex = 0,
  totalRanks = 18,
  deskTasks = {},
  sleepingDesks = [],
  hasActiveTapTask = false,
  onCollectDeskTask,
  onWakeSleepingDesk,
  onTapWork,
  onOpenDialogue,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    canvas.width = Math.round(LOGICAL_WIDTH * dpr);
    canvas.height = Math.round(LOGICAL_HEIGHT * dpr);

    let frameId = 0;
    const startTime = performance.now();

    const render = (now: number) => {
      frameId = window.requestAnimationFrame(render);
      const t = (now - startTime) / 1000;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

      // 1. WINDOW (winH = 68)
      const winH = 68;
      const skyGrad = ctx.createLinearGradient(0, 0, 0, winH);
      if (weather === 'night' || context === 'whatsapp') {
        skyGrad.addColorStop(0, '#1E2749');
        skyGrad.addColorStop(1, '#3F4BD8');
      } else if (weather === 'rain') {
        skyGrad.addColorStop(0, '#64748B');
        skyGrad.addColorStop(1, '#CBD5E1');
      } else if (weather === 'traffic') {
        skyGrad.addColorStop(0, '#FBC2EB');
        skyGrad.addColorStop(1, '#A6C1EE');
      } else {
        skyGrad.addColorStop(0, '#8EC5FC');
        skyGrad.addColorStop(1, '#E0C3FC');
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, LOGICAL_WIDTH, winH);

      if (weather === 'night' || context === 'whatsapp') {
        ctx.fillStyle = '#FFC145';
        ctx.beginPath();
        ctx.arc(46, 20, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1E2749';
        ctx.beginPath();
        ctx.arc(50, 18, 8, 0, Math.PI * 2);
        ctx.fill();
      } else if (weather !== 'rain') {
        ctx.fillStyle = 'rgba(255, 193, 69, 0.32)';
        ctx.beginPath();
        ctx.arc(306, 22, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFC145';
        ctx.beginPath();
        ctx.arc(306, 22, 9.5, 0, Math.PI * 2);
        ctx.fill();

        const c1 = ((t * 8) % (LOGICAL_WIDTH + 60)) - 30;
        const c2 = ((t * 5 + 180) % (LOGICAL_WIDTH + 60)) - 30;
        drawCloud(ctx, c1, 18, 0.8);
        drawCloud(ctx, c2, 28, 0.7);
      }

      const towers = [
        [10, 28, 22],
        [36, 20, 18],
        [60, 34, 24],
        [92, 24, 20],
        [120, 30, 22],
        [150, 22, 20],
        [180, 36, 26],
        [214, 26, 20],
        [242, 32, 24],
        [274, 20, 20],
        [302, 28, 24],
        [332, 24, 22],
      ];
      towers.forEach(([tx, th, tw], ti) => {
        const ty = winH - th;
        fillRounded(
          ctx,
          tx,
          ty,
          tw,
          th + 4,
          3,
          weather === 'night' ? '#2B2D42' : 'rgba(71, 85, 105, 0.45)'
        );
        for (let wy = ty + 5; wy < winH - 6; wy += 8) {
          for (let wx = tx + 4; wx < tx + tw - 5; wx += 6) {
            if ((wx + wy + ti) % 3 !== 0) {
              fillRounded(
                ctx,
                wx,
                wy,
                3,
                4,
                1,
                weather === 'night' || weather === 'rain'
                  ? '#FFC145'
                  : 'rgba(255, 255, 255, 0.65)'
              );
            }
          }
        }
      });

      if (weather === 'rain') {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.lineWidth = 1.4;
        for (let i = 0; i < 24; i++) {
          const rx = (i * 23 + t * 45) % LOGICAL_WIDTH;
          const ry = (i * 19 + t * 130) % winH;
          ctx.beginPath();
          ctx.moveTo(rx, ry);
          ctx.lineTo(rx - 3, ry + 7);
          ctx.stroke();
        }
      }

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.lineWidth = 2;
      for (let mx = 90; mx < LOGICAL_WIDTH; mx += 90) {
        ctx.beginPath();
        ctx.moveTo(mx, 0);
        ctx.lineTo(mx, winH);
        ctx.stroke();
      }
      fillRounded(ctx, 0, winH - 2, LOGICAL_WIDTH, 7, 0, '#FFFFFF', '#2B2D42', 1.5);

      // 2. WARM WALL & WOODEN FLOOR (floorY = 104)
      const wallY = winH + 5;
      const floorY = 104;
      ctx.fillStyle = '#F3E9DC';
      ctx.fillRect(0, wallY, LOGICAL_WIDTH, floorY - wallY);
      ctx.fillStyle = '#E5D5C3';
      ctx.fillRect(0, floorY - 4, LOGICAL_WIDTH, 4);

      ctx.fillStyle = '#E9C9A0';
      ctx.fillRect(0, floorY, LOGICAL_WIDTH, LOGICAL_HEIGHT - floorY);
      ctx.strokeStyle = '#D9B38C';
      ctx.lineWidth = 1.2;
      for (let fx = 20; fx < LOGICAL_WIDTH; fx += 24) {
        ctx.beginPath();
        ctx.moveTo(fx, floorY);
        ctx.lineTo(fx, LOGICAL_HEIGHT);
        ctx.stroke();
      }

      // 3. COZY OFFICE PROPS along wall / floorY
      drawPlant(ctx, 22, floorY - 4);
      drawPlant(ctx, 48, floorY - 4);

      // Receptionist + Yellow Reception Desk
      drawSeatedHuman(ctx, 134, floorY + 2, '#FF6B6B', '#FFFFFF', '#2B2D42', '#F8D4B4', 'bun', t, false, false, 2);
      fillRounded(ctx, 96, floorY + 2, 76, 18, 5, '#FFC145', '#2B2D42', 1.5);
      fillRounded(ctx, 94, floorY, 80, 7, 3.5, '#FFD670', '#2B2D42', 1.5);

      // Water Cooler
      fillRounded(ctx, 198, floorY - 18, 15, 13, 4, '#8EC5FC', '#2B2D42', 1.4);
      fillRounded(ctx, 196, floorY - 6, 19, 21, 4, '#FFFFFF', '#2B2D42', 1.4);
      ctx.fillStyle = '#5B6CFF';
      ctx.fillRect(200, floorY, 3.5, 2.5);
      ctx.fillStyle = '#FF6B6B';
      ctx.fillRect(208, floorY, 3.5, 2.5);

      // Whiteboard
      fillRounded(ctx, 244, wallY + 2, 98, 34, 5, '#FFFFFF', '#8D99AE', 1.8);
      fillRounded(ctx, 254, wallY + 18, 9, 12, 2, '#FF6B6B');
      fillRounded(ctx, 268, wallY + 13, 9, 17, 2, '#5B6CFF');
      fillRounded(ctx, 282, wallY + 8, 9, 22, 2, '#2EC4B6');
      ctx.strokeStyle = '#8D99AE';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(300, wallY + 13);
      ctx.lineTo(332, wallY + 13);
      ctx.moveTo(300, wallY + 19);
      ctx.lineTo(324, wallY + 19);
      ctx.moveTo(300, wallY + 25);
      ctx.lineTo(328, wallY + 25);
      ctx.stroke();

      // Map player's rankIndex (0..17) across 11 desks
      const playerDeskSlot = Math.min(
        10,
        Math.round((rankIndex / Math.max(1, totalRanks - 1)) * 10)
      );

      // 4. RENDER ALL 11 DESKS IN STRICT 5-LAYER ORDER
      ALL_DESKS.forEach((d, idx) => {
        const isPlayer = playerDeskSlot === d.slot;
        const taskState: TaskAlertState = deskTasks[d.id] ?? 'none';
        const isSleeping = !isPlayer && sleepingDesks.includes(d.id);
        const isActive = isPlayer || taskState === 'red' || taskState === 'bomb';
        const shirt = isPlayer ? '#5B6CFF' : d.shirt;
        const tie = isPlayer ? '#FFC145' : d.tie;

        // Layer 1: Visible Office Swivel Chair
        drawOfficeChair(ctx, d.x, d.y, Boolean(d.isExec));

        // Layer 2: Unmistakable Seated Humanoid
        drawSeatedHuman(
          ctx,
          d.x,
          d.y,
          shirt,
          tie,
          d.hair,
          d.skin,
          d.hairStyle,
          t,
          isActive,
          isSleeping,
          idx + 1,
          d.hasGlasses,
          d.hasMustache
        );

        // Layer 3: Desk & Side-Mounted Laptop
        drawDeskAndSideLaptop(
          ctx,
          d.x,
          d.y,
          d.w,
          d.label,
          isPlayer,
          Boolean(d.isExec),
          Boolean(d.hasTea),
          t
        );

        // Layer 4: Typing Hands ON TOP of Desk Keyboard
        drawTypingHands(ctx, d.x, d.y, d.skin, t, isActive, isSleeping);

        // Layer 5: Offset Overhead Alerts around (d.x + 18, d.y - 46)
        if (isPlayer) {
          drawYouTag(ctx, d.x, d.y, t, hasActiveTapTask);
        } else if (taskState === 'bomb') {
          drawCartoonBomb(ctx, d.x, d.y, t);
        } else if (taskState === 'red') {
          drawRedBubble(ctx, d.x, d.y, t);
        } else if (taskState === 'yellow') {
          drawYellowBubble(ctx, d.x, d.y, t);
        } else if (isSleeping) {
          drawZzzBubble(ctx, d.x, d.y, t);
        }
      });
    };

    frameId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(frameId);
  }, [context, weather, rankIndex, totalRanks, deskTasks, sleepingDesks, hasActiveTapTask]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const cx = ((e.clientX - rect.left) / rect.width) * LOGICAL_WIDTH;
    const cy = ((e.clientY - rect.top) / rect.height) * LOGICAL_HEIGHT;

    const playerDeskSlot = Math.min(
      10,
      Math.round((rankIndex / Math.max(1, totalRanks - 1)) * 10)
    );

    for (const d of ALL_DESKS) {
      const left = d.x - d.w / 2 - 6;
      const right = d.x + d.w / 2 + 8;
      const top = d.y - 62;
      const bottom = d.y + 34;

      if (cx >= left && cx <= right && cy >= top && cy <= bottom) {
        if (hasActiveTapTask && d.slot === playerDeskSlot) {
          onTapWork?.();
          return;
        }
        const state = deskTasks[d.id] ?? 'none';
        if (state === 'yellow' || state === 'red') {
          onCollectDeskTask?.(d.id);
          return;
        }
        if (sleepingDesks.includes(d.id)) {
          onWakeSleepingDesk?.(d.id);
          return;
        }
      }
    }

    if (hasActiveTapTask) {
      onTapWork?.();
      return;
    }

    const activeTaskEntry = Object.entries(deskTasks).find(
      ([, st]) => st === 'yellow' || st === 'red'
    );
    if (activeTaskEntry) {
      onCollectDeskTask?.(activeTaskEntry[0] as DeskId);
    } else {
      onOpenDialogue?.();
    }
  };

  return (
    <div
      style={{
        position: 'relative',
        flex: 1,
        width: '100%',
        minHeight: 0,
        overflow: 'hidden',
        backgroundColor: '#E9C9A0',
      }}
    >
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          cursor: 'pointer',
        }}
        title="Tap ! / !! tasks to respond, or tap Zzz coworkers to wake them"
      />
    </div>
  );
};

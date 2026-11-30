import {
  AlarmClock, Baby, Bath, BatteryLow, BedDouble, BedSingle, BookOpen, Calendar, CalendarClock, CalendarDays, CalendarRange,
  CircleHelp, CircleSlash, Clock10, Clock2, Clock4, Clock6, CloudFog, CloudRain, Coffee, DoorClosed, DoorOpen, Flame, Hand,
  HandHeart, HeartCrack, HeartHandshake, Hourglass, House, Milk, Moon, MoonStar, Mountain, Music, Repeat, RotateCcw, Shuffle,
  Smartphone, Sun, Sunrise, Timer, Weight, Zap, type LucideIcon,
} from 'lucide-react';

const MAPA: Record<string, LucideIcon> = {
  AlarmClock, Baby, Bath, BatteryLow, BedDouble, BedSingle, BookOpen, Calendar, CalendarClock, CalendarDays, CalendarRange,
  CircleHelp, CircleSlash, Clock10, Clock2, Clock4, Clock6, CloudFog, CloudRain, Coffee, DoorClosed, DoorOpen, Flame, Hand,
  HandHeart, HeartCrack, HeartHandshake, Hourglass, House, Milk, Moon, MoonStar, Mountain, Music, Repeat, RotateCcw, Shuffle,
  Smartphone, Sun, Sunrise, Timer, Weight, Zap,
};

/** Ícone de linha da marca (traço fino, sem emoji). */
export function Icone({ nome, size = 20, className = '' }: { nome?: string; size?: number; className?: string }) {
  const C = nome ? MAPA[nome] : undefined;
  return C ? <C size={size} strokeWidth={1.7} className={className} aria-hidden /> : null;
}

import {
  Cog,
  Cpu,
  Croissant,
  Factory,
  Hotel,
  IndianRupee,
  Palette,
  Pill,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  Sprout,
  Timer,
  Truck,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  Cog, Cpu, Croissant, Factory, Hotel, IndianRupee, Palette, Pill, ShieldCheck, Shirt, ShoppingBag, Sprout, Timer, Truck,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const C = icons[name] ?? ShieldCheck;
  return <C className={className} aria-hidden />;
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.86 9.86 0 0 0 12.04 2Zm5.8 14.06c-.24.68-1.43 1.32-1.97 1.37-.5.05-.98.24-3.32-.69-2.8-1.1-4.58-3.97-4.72-4.15-.14-.18-1.12-1.49-1.12-2.85 0-1.35.71-2.02.96-2.3.25-.27.55-.34.73-.34l.52.01c.17.01.4-.06.62.47.24.55.8 1.92.87 2.06.07.14.12.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.28.71 1.17 1.53 1.9 1.05.94 1.93 1.23 2.21 1.37.27.14.43.12.59-.07.16-.18.68-.79.86-1.07.18-.27.36-.23.61-.14.25.09 1.6.75 1.87.89.27.14.46.2.53.32.07.12.07.68-.17 1.36Z" />
    </svg>
  );
}

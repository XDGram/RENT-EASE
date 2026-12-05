import {
  Wifi, Snowflake, WashingMachine, Car, Dumbbell, Waves, Fence, PawPrint, Utensils, ShieldCheck,
  ArrowUpDown, Sofa, Sun, Trees, ConciergeBell, PlugZap, Check, type LucideIcon,
} from "lucide-react";

export const amenityIcons: Record<string, LucideIcon> = {
  "Wi-Fi": Wifi,
  "Air conditioning": Snowflake,
  "In-unit laundry": WashingMachine,
  Parking: Car,
  Gym: Dumbbell,
  "Swimming pool": Waves,
  Balcony: Fence,
  "Pet friendly": PawPrint,
  Dishwasher: Utensils,
  "24/7 security": ShieldCheck,
  Elevator: ArrowUpDown,
  Furnished: Sofa,
  "Rooftop terrace": Sun,
  Garden: Trees,
  Concierge: ConciergeBell,
  "EV charging": PlugZap,
};

export const amenityIcon = (a: string): LucideIcon => amenityIcons[a] ?? Check;

import {
  Zap, Droplets, Fence, ShieldCheck, Snowflake, Utensils, Car, Gauge, Waves, Dumbbell, House,
  Building, ArrowUpDown, Sofa, Wifi, BatteryCharging, Check, type LucideIcon,
} from "lucide-react";

export const amenityIcons: Record<string, LucideIcon> = {
  "24/7 power supply": Zap,
  "Borehole water": Droplets,
  "Gated estate": Fence,
  "24/7 security": ShieldCheck,
  "Air conditioning": Snowflake,
  "Fitted kitchen": Utensils,
  "Parking space": Car,
  "Prepaid meter": Gauge,
  "Swimming pool": Waves,
  Gym: Dumbbell,
  "Boys' quarters (BQ)": House,
  Balcony: Building,
  Elevator: ArrowUpDown,
  Furnished: Sofa,
  "Wi-Fi": Wifi,
  "Inverter backup": BatteryCharging,
};

export const amenityIcon = (a: string): LucideIcon => amenityIcons[a] ?? Check;

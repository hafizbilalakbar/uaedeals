import {
  ShoppingBag, Briefcase, Store, Megaphone, Building2, Gem, ShieldCheck,
  LayoutGrid, MapPin, BadgeDollarSign, ClipboardCheck, ShoppingCart, Tag,
  Search, Building, Users, PenTool, Cpu, Code2, Brain, Cog, HardHat, Factory,
  Boxes, Wrench, Lock, Stethoscope, HeartPulse, Landmark, ClipboardList,
  Headset, Scale, TrendingUp, MousePointerClick, ConciergeBell, UtensilsCrossed,
  Truck, Package, Plane, GraduationCap, Clock, Wifi, Sparkles, Armchair, Car,
  Smartphone, Laptop, Home, Sparkle,
} from "lucide-react";

/**
 * Central string → lucide icon map so configs can reference icons by name.
 */
const ICONS = {
  ShoppingBag, Briefcase, Store, Megaphone, Building2, Gem, ShieldCheck,
  LayoutGrid, MapPin, BadgeDollarSign, ClipboardCheck, ShoppingCart, Tag,
  Search, Building, Users, PenTool, Cpu, Code2, Brain, Cog, HardHat, Factory,
  Boxes, Wrench, Lock, Stethoscope, HeartPulse, Landmark, ClipboardList,
  Headset, Scale, TrendingUp, MousePointerClick, ConciergeBell, UtensilsCrossed,
  Truck, Package, Plane, GraduationCap, Clock, Wifi, Sparkles, Armchair, Car,
  Smartphone, Laptop, Home, Sparkle,
};

export default function icon(name) {
  return ICONS[name] || Sparkle;
}
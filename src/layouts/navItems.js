
import {
  LayoutDashboard,
  Clock,
  ShoppingCart,
  Users,
  Settings,
  GraduationCap,
  UserPlus,
  BookOpen,
} from "lucide-react";

export const navLinks = [
  {
    label: "Tableau de bord",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Charge d'Horaire",
    path: "/charge-horaire",
    icon: Clock,
  },
  {
    label: "Commandes",
    path: "/orders",
    icon: ShoppingCart,
  },
  {
    label: "Réunions",
    path: "/reunions",
    icon: Users,
  },
];

export const settingsLinks = [
  {
    label: "Filière",
    path: "/filiere",
    icon: GraduationCap,
  },
  {
    label: "Enseignant",
    path: "/enseignant",
    icon: UserPlus,
  },
  {
    label: "Module",
    path: "/module",
    icon: BookOpen,
  },
];

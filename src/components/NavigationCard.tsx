import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

interface NavigationCardProps {
  to: string;
  icon: LucideIcon;
  title: string;
  description?: string;
}

const NavigationCard = ({ to, icon: Icon, title, description }: NavigationCardProps) => {
  return (
    <Link
      to={to}
      className="nav-card-enhanced p-8 text-center no-underline font-semibold group block"
    >
      <div className="relative">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-card-foreground/10 to-card-foreground/5 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 group-hover:shadow-lg">
          <Icon className="w-8 h-8 text-card-foreground group-hover:scale-110 transition-transform duration-300" />
        </div>
        <h3 className="text-xl font-bold text-card-foreground mb-2 group-hover:scale-105 transition-transform duration-300">
          {title}
        </h3>
        {description && (
          <p className="text-sm text-card-foreground/70 leading-relaxed group-hover:text-card-foreground/90 transition-colors duration-300">
            {description}
          </p>
        )}
      </div>
    </Link>
  );
};

export default NavigationCard;
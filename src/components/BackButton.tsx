import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const BackButton = () => {
  return (
    <Link
      to="/"
      className="enhanced-button fixed top-6 right-6 z-50 flex items-center gap-3 px-6 py-3 rounded-2xl text-foreground transition-all duration-500 hover:scale-110 hover:-translate-y-1 group"
    >
      <ArrowLeft size={20} className="group-hover:scale-110 group-hover:-translate-x-1 transition-all duration-300" />
      <span className="text-sm font-semibold">Back to Home</span>
    </Link>
  );
};

export default BackButton;
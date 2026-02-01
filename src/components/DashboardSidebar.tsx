import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import {
  Leaf,
  Home,
  Sprout,
  CloudRain,
  BarChart3,
  Lightbulb,
  User,
  LogOut,
  Menu,
  X,
  Bug,
  FlaskConical,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type ActiveSection = "home" | "crop" | "weather" | "market" | "tips" | "profile" | "disease" | "fertilizer" | "report";

interface DashboardSidebarProps {
  activeSection: ActiveSection;
  onSectionChange: (section: ActiveSection) => void;
  isOpen: boolean;
  onToggle: () => void;
}

const menuItems = [
  { id: "home" as const, label: "Dashboard", icon: Home },
  { id: "crop" as const, label: "Crop Advisory", icon: Sprout },
  { id: "disease" as const, label: "Disease Detection", icon: Bug },
  { id: "fertilizer" as const, label: "Fertilizer Plan", icon: FlaskConical },
  { id: "weather" as const, label: "Weather Alerts", icon: CloudRain },
  { id: "market" as const, label: "Market Prices", icon: BarChart3 },
  { id: "tips" as const, label: "Smart Tips", icon: Lightbulb },
  { id: "report" as const, label: "Save Report", icon: FileText },
  { id: "profile" as const, label: "Profile", icon: User },
];

export const DashboardSidebar = ({
  activeSection,
  onSectionChange,
  isOpen,
  onToggle,
}: DashboardSidebarProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    });
    navigate("/");
  };

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 lg:hidden"
        onClick={onToggle}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </Button>

      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-30 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onToggle}
        />
      )}

      <motion.aside
        className={`fixed left-0 top-0 h-full z-40 bg-sidebar border-r border-sidebar-border transition-all duration-300 ${
          isOpen ? "w-64" : "w-0 lg:w-20"
        } overflow-hidden`}
        initial={{ x: -100 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex flex-col h-full p-4">
          <Link to="/" className="flex items-center gap-3 mb-8 px-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shrink-0">
              <Leaf className="w-6 h-6 text-primary-foreground" />
            </div>
            <motion.span
              className={`text-xl font-display font-bold whitespace-nowrap ${
                !isOpen && "lg:hidden"
              }`}
              initial={{ opacity: 0 }}
              animate={{ opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 0.2 }}
            >
              Krishi<span className="text-primary">Mitra</span>
            </motion.span>
          </Link>

          <nav className="flex-1 space-y-2">
            {menuItems.map((item, index) => (
              <motion.button
                key={item.id}
                onClick={() => {
                  onSectionChange(item.id);
                  if (window.innerWidth < 1024) onToggle();
                }}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 ${
                  activeSection === item.id
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                    : "text-sidebar-foreground hover:bg-sidebar-accent"
                }`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <item.icon className="w-5 h-5 shrink-0" />
                <span
                  className={`font-medium whitespace-nowrap ${
                    !isOpen && "lg:hidden"
                  }`}
                >
                  {item.label}
                </span>
              </motion.button>
            ))}
          </nav>

          <motion.button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-3 rounded-xl text-destructive hover:bg-destructive/10 transition-all duration-200"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <LogOut className="w-5 h-5 shrink-0" />
            <span className={`font-medium whitespace-nowrap ${!isOpen && "lg:hidden"}`}>
              Logout
            </span>
          </motion.button>
        </div>
      </motion.aside>

      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 hidden lg:flex"
        onClick={onToggle}
        style={{ left: isOpen ? "16.5rem" : "5.5rem" }}
      >
        <Menu className="w-5 h-5" />
      </Button>
    </>
  );
};

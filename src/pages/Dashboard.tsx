import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { CropAdvisory } from "@/components/CropAdvisory";
import { WeatherAlerts } from "@/components/WeatherAlerts";
import { MarketPrices } from "@/components/MarketPrices";
import { SmartTips } from "@/components/SmartTips";
import { ProfileSection } from "@/components/ProfileSection";
import { DashboardHome } from "@/components/DashboardHome";
import { DiseaseDetection } from "@/components/DiseaseDetection";
import { FertilizerRecommendation } from "@/components/FertilizerRecommendation";
import { FarmerReport } from "@/components/FarmerReport";
import { Loader2 } from "lucide-react";

type ActiveSection = "home" | "crop" | "weather" | "market" | "tips" | "profile" | "disease" | "fertilizer" | "report";

const Dashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState<ActiveSection>("home");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user ?? null);
        if (!session?.user) {
          navigate("/login");
        }
        setLoading(false);
      }
    );

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (!session?.user) {
        navigate("/login");
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading your dashboard...</p>
        </motion.div>
      </div>
    );
  }

  const renderSection = () => {
    switch (activeSection) {
      case "home":
        return <DashboardHome user={user} onNavigate={setActiveSection} />;
      case "crop":
        return <CropAdvisory />;
      case "weather":
        return <WeatherAlerts />;
      case "market":
        return <MarketPrices />;
      case "tips":
        return <SmartTips />;
      case "profile":
        return <ProfileSection user={user} />;
      case "disease":
        return <DiseaseDetection />;
      case "fertilizer":
        return <FertilizerRecommendation />;
      case "report":
        return <FarmerReport />;
      default:
        return <DashboardHome user={user} onNavigate={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      <DashboardSidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />
      
      <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-20'}`}>
        <div className="p-6 lg:p-8 min-h-screen">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderSection()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

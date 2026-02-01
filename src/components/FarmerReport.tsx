import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Download,
  Printer,
  User,
  Leaf,
  Bug,
  FlaskConical,
  CloudRain,
  BarChart3,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { User as SupabaseUser } from "@supabase/supabase-js";

interface ReportData {
  cropAdvisory: any | null;
  diseaseDetection: any | null;
  fertilizerPlan: any | null;
  weatherAlerts: any | null;
  marketPrices: any | null;
}

export const FarmerReport = () => {
  const [reportData, setReportData] = useState<ReportData>({
    cropAdvisory: null,
    diseaseDetection: null,
    fertilizerPlan: null,
    weatherAlerts: null,
    marketPrices: null,
  });

  const [authUser, setAuthUser] = useState<SupabaseUser | null>(null);
  const [generating, setGenerating] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const loadAuthUser = async () => {
      const { data } = await supabase.auth.getUser();
      setAuthUser(data.user);
    };

    loadAuthUser();

    const stored = localStorage.getItem("farmerReportData");
    if (stored) {
      setReportData(JSON.parse(stored));
    }
  }, []);

  const generatePDF = () => {
    setGenerating(true);

    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      toast({
        title: "Popup blocked",
        description: "Allow popups to download report",
        variant: "destructive",
      });
      setGenerating(false);
      return;
    }

    printWindow.document.write(`
      <html>
      <head>
        <title>Farmer Report</title>
        <style>
          body { font-family: Arial; padding: 20px; }
          h1 { color: #166534; }
          .section { margin-bottom: 20px; }
        </style>
      </head>
      <body>
        <h1>🌾 Farmer Advisory Report</h1>
        <p><b>Name:</b> ${authUser?.user_metadata?.full_name ?? "Farmer"}</p>
        <p><b>Email:</b> ${authUser?.email ?? "Not available"}</p>
        <p><b>Date:</b> ${new Date().toLocaleDateString("en-IN")}</p>
        <hr />
        <pre>${JSON.stringify(reportData, null, 2)}</pre>
      </body>
      </html>
    `);

    printWindow.document.close();
    <Button onClick={generatePDF}>Download PDF Report</Button>
    setGenerating(false);
  };

  const hasAnyData = Object.values(reportData).some(v => v !== null);

  return (
    <div id="farmer-report-content" className="max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <FileText className="w-8 h-8 text-primary" /> Farmer Report
        </h1>
        <p className="text-muted-foreground">
          View and download your complete farming advisory report
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <motion.div className="glass-card p-6 rounded-2xl">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <User className="w-5 h-5 text-primary" /> Farmer Details
          </h3>

          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Name:</span>
              <span className="font-medium">
                {authUser?.user_metadata?.full_name ?? "Farmer"}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-muted-foreground">Email:</span>
              <span className="font-medium text-sm">
                {authUser?.email ?? "Not available"}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-muted-foreground">Location:</span>
              <span className="font-medium">Karnataka</span>
            </div>

            <div className="flex justify-between">
              <span className="text-muted-foreground">Report Date:</span>
              <span className="font-medium">
                {new Date().toLocaleDateString("en-IN")}
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div className="glass-card p-6 rounded-2xl">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-primary" /> Report Sections
          </h3>

          {[
            { key: "cropAdvisory", label: "Crop Advisory", icon: Leaf },
            { key: "diseaseDetection", label: "Disease Detection", icon: Bug },
            { key: "fertilizerPlan", label: "Fertilizer Plan", icon: FlaskConical },
            { key: "weatherAlerts", label: "Weather Alerts", icon: CloudRain },
            { key: "marketPrices", label: "Market Prices", icon: BarChart3 },
          ].map(({ key, label, icon: Icon }) => (
            <div key={key} className="flex justify-between p-2 bg-muted/30 rounded-lg">
              <span className="flex gap-2 text-sm">
                <Icon className="w-4 h-4" /> {label}
              </span>
              <span className="text-xs">
                {reportData[key as keyof ReportData] ? "✓ Complete" : "Pending"}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div className="glass-card p-6 rounded-2xl">
        <h3 className="font-semibold mb-4">Download Report</h3>

        <p className="text-sm text-muted-foreground mb-4">
          {hasAnyData
            ? "Download your farming report as PDF."
            : "Complete sections to generate report."}
        </p>

        <div className="flex gap-4">
          <Button onClick={generatePDF} disabled={generating} className="flex-1">
            {generating ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Generating...
              </>
            ) : (
              <>
                <Download className="w-4 h-4 mr-2" /> Download PDF
              </>
            )}
          </Button>

          <Button variant="outline" onClick={() => window.print()} className="flex-1">
            <Printer className="w-4 h-4 mr-2" /> Print
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

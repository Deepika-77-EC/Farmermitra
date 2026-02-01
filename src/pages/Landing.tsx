import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { FloatingElements } from "@/components/FloatingElements";
import { 
  Leaf, 
  TrendingUp, 
  CloudRain, 
  BarChart3, 
  Lightbulb,
  ArrowRight,
  ChevronRight,
  Sparkles
} from "lucide-react";

const Landing = () => {
  const features = [
    {
      icon: Leaf,
      title: "Smart Crop Advisory",
      description: "AI-powered recommendations based on soil type, location, and season for optimal yields.",
    },
    {
      icon: CloudRain,
      title: "Weather Alerts",
      description: "Real-time weather monitoring with risk alerts for drought, floods, and extreme conditions.",
    },
    {
      icon: BarChart3,
      title: "Market Prices",
      description: "Live commodity prices with trends and analytics to maximize your profits.",
    },
    {
      icon: Lightbulb,
      title: "Smart Tips",
      description: "Daily farming insights, pest alerts, and best practices tailored to your crops.",
    },
  ];

  const stats = [
    { value: "10K+", label: "Active Farmers" },
    { value: "95%", label: "Accuracy Rate" },
    { value: "50+", label: "Crops Covered" },
    { value: "24/7", label: "Support" },
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <FloatingElements />
      
      {/* Navigation */}
      <motion.nav 
        className="relative z-10 flex items-center justify-between px-6 lg:px-12 py-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <Leaf className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-display font-bold text-foreground">
            Krishi<span className="text-primary">Mitra</span>
          </span>
        </Link>
        
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link to="/login">Login</Link>
          </Button>
          <Button variant="hero" asChild>
            <Link to="/signup">Get Started</Link>
          </Button>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative z-10 px-6 lg:px-12 pt-12 lg:pt-24 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.div 
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
              >
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm text-primary font-medium">AI-Powered Farming</span>
              </motion.div>
              
              <h1 className="text-4xl lg:text-6xl xl:text-7xl font-display font-bold leading-tight mb-6">
                <span className="text-foreground">Grow Smarter,</span>
                <br />
                <span className="gradient-text glow-text">Harvest More</span>
              </h1>
              
              <p className="text-lg lg:text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
                Empowering Indian farmers with AI-driven crop recommendations, real-time weather alerts, and market insights for sustainable agriculture.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Button variant="hero" size="xl" asChild>
                  <Link to="/signup" className="group">
                    Start Free
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button variant="heroOutline" size="xl" asChild>
                  <Link to="/login">
                    Login to Dashboard
                  </Link>
                </Button>
              </div>
              
              {/* Stats */}
              <motion.div 
                className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-12 border-t border-border/50"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl lg:text-3xl font-display font-bold text-primary mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
            
            {/* Hero Visual */}
            <motion.div
              className="relative hidden lg:block"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                {/* Glowing background */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 via-emerald-500/10 to-transparent blur-3xl animate-pulse-soft" />
                
                {/* Rotating ring */}
                <motion.div 
                  className="absolute inset-8 rounded-full border border-primary/20"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                />
                
                {/* Center content */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="glass-card p-8 rounded-3xl">
                    <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-primary to-emerald-600 flex items-center justify-center">
                      <Leaf className="w-16 h-16 text-primary-foreground" />
                    </div>
                  </div>
                </div>
                
                {/* Floating feature cards */}
                <motion.div 
                  className="absolute -left-8 top-1/4 glass-card p-4 rounded-xl"
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <CloudRain className="w-8 h-8 text-primary mb-2" />
                  <p className="text-xs text-muted-foreground">Weather</p>
                </motion.div>
                
                <motion.div 
                  className="absolute -right-4 top-1/3 glass-card p-4 rounded-xl"
                  animate={{ y: [0, 15, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                >
                  <TrendingUp className="w-8 h-8 text-primary mb-2" />
                  <p className="text-xs text-muted-foreground">Prices</p>
                </motion.div>
                
                <motion.div 
                  className="absolute left-1/4 -bottom-4 glass-card p-4 rounded-xl"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                >
                  <BarChart3 className="w-8 h-8 text-primary mb-2" />
                  <p className="text-xs text-muted-foreground">Analytics</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 px-6 lg:px-12 py-20 bg-gradient-to-b from-transparent via-card/30 to-transparent">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl lg:text-5xl font-display font-bold mb-4">
              Everything You Need to
              <span className="gradient-text"> Farm Smart</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools designed specifically for Indian farmers to maximize productivity and profitability.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="glass-card-hover p-6 rounded-2xl"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-display font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 px-6 lg:px-12 py-20">
        <motion.div 
          className="max-w-4xl mx-auto text-center glass-card p-12 rounded-3xl"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">
            Ready to Transform Your Farming?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            Join thousands of farmers across Karnataka who are already using KrishiMitra to grow smarter.
          </p>
          <Button variant="hero" size="xl" asChild>
            <Link to="/signup" className="group">
              Get Started Free
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-6 lg:px-12 py-8 border-t border-border/50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Leaf className="w-5 h-5 text-primary" />
            <span className="font-display font-semibold">KrishiMitra</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 KrishiMitra. Empowering Indian Agriculture.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;

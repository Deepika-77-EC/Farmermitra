import { motion } from "framer-motion";
import { Leaf, Sun, Cloud, Droplets, Wind, Sprout } from "lucide-react";

export const FloatingElements = () => {
  const elements = [
    { Icon: Leaf, delay: 0, x: "10%", y: "20%", size: 40 },
    { Icon: Sun, delay: 0.5, x: "85%", y: "15%", size: 50 },
    { Icon: Cloud, delay: 1, x: "75%", y: "60%", size: 45 },
    { Icon: Droplets, delay: 1.5, x: "15%", y: "70%", size: 35 },
    { Icon: Wind, delay: 2, x: "60%", y: "80%", size: 38 },
    { Icon: Sprout, delay: 2.5, x: "25%", y: "45%", size: 42 },
    { Icon: Leaf, delay: 3, x: "90%", y: "40%", size: 30 },
    { Icon: Droplets, delay: 3.5, x: "5%", y: "85%", size: 32 },
  ];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {elements.map((el, index) => (
        <motion.div
          key={index}
          className="absolute text-primary/20"
          style={{ left: el.x, top: el.y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0.1, 0.3, 0.1],
            scale: [1, 1.1, 1],
            y: [0, -30, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 8,
            delay: el.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <el.Icon size={el.size} />
        </motion.div>
      ))}
      
      {/* Gradient orbs */}
      <motion.div
        className="absolute w-96 h-96 rounded-full bg-primary/5 blur-3xl"
        style={{ left: "-10%", top: "20%" }}
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute w-80 h-80 rounded-full bg-emerald-500/5 blur-3xl"
        style={{ right: "-5%", bottom: "10%" }}
        animate={{
          x: [0, -40, 0],
          y: [0, -20, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />
    </div>
  );
};

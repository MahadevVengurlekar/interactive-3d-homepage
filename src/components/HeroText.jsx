import { motion } from "framer-motion";

export default function HeroText() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2 }}
      style={{
        position: "absolute",
        top: "18%",
        left: "8%",
        color: "#ffffff",
        fontSize: "3rem",
        fontWeight: "600",
        zIndex: 10,
        pointerEvents: "none"
      }}
    >
      Driven by Interaction
    </motion.div>
  );
}

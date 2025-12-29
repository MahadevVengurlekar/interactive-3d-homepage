import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        height: "100vh",
        background: "linear-gradient(120deg, #0a0a0a, #111)",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "8%"
      }}
    >
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        style={{ fontSize: "4rem", marginBottom: "1rem" }}
      >
        Driven by Interaction
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1 }}
        style={{ fontSize: "1.2rem", maxWidth: "600px", opacity: 0.85 }}
      >
        A modern web homepage built using JavaScript, 3D graphics, and
        user-driven motion. Experience real-time interaction directly
        in the browser.
      </motion.p>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate("/experience")}
        style={{
          marginTop: "2rem",
          padding: "14px 28px",
          fontSize: "1rem",
          background: "white",
          color: "black",
          border: "none",
          cursor: "pointer",
          width: "fit-content"
        }}
      >
        Explore 3D Experience →
      </motion.button>
    </div>
  );
}

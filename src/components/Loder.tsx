import { motion } from "framer-motion";

const Loader = () => {
  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#ffffff", // background (match your theme if needed)
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 9999,
      }}
    >
      {/* Sun Container */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 10, ease: "linear" }} // slower rotation
        style={{
          position: "relative",
          width: "120px",
          height: "120px",
        }}
      >
        {/* Sun Core */}
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} // slower pulse
          style={{
            width: "70px",
            height: "70px",
            background: "linear-gradient(135deg, #ffcc00, #ff9900)", // sun color theme
            borderRadius: "50%",
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            boxShadow: "0 0 30px rgba(255, 204, 0, 0.8)",
          }}
        />

        {/* Rays */}
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{
              repeat: Infinity,
              duration: 6, // slower glow
              delay: i * 0.3,
              ease: "easeInOut",
            }}
            style={{
              width: "12px",
              height: "40px",
              background: "linear-gradient(180deg, #ffcc00, transparent)",
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: `translate(-50%, -50%) rotate(${i * 30}deg)`,
              transformOrigin: "center -40px",
              borderRadius: "6px",
              opacity: 0.8,
            }}
          />
        ))}
      </motion.div>
    </div>
  );
};

export default Loader;

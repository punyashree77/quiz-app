import { motion } from "framer-motion";

function WelcomeCard({ user }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h1>Welcome, {user.name} 👋</h1>

      <p>Ready to test your knowledge?</p>
    </motion.div>
  );
}

export default WelcomeCard;
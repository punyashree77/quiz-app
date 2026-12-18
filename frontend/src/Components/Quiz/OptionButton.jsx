import { motion } from "framer-motion";

function OptionButton({
  option,
  selected,
  onClick,
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.95 }}
      className={
        selected
          ? "option selected"
          : "option"
      }
      onClick={onClick}
    >
      {option}
    </motion.button>
  );
}

export default OptionButton;
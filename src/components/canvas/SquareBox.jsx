import React from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../../utils/motion";

const SquareBox = ({ size, icon, name, index }) => {
  return (
    <motion.div
      variants={fadeIn("right", "spring", 0.5 * index, 0.75)}
      className="xs:w-[100px] xs:h-[100px] w-full h-full flex flex-col justify-center items-center card-gradient m-2 p-2 rounded-[20px] shadow-card"
    >
      <img
        src={icon}
        alt={name} // Using name for better accessibility
        className="w-[70%] h-[70%] object-contain"
      />
    </motion.div>
  );
};

export default SquareBox;

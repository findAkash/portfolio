import React from 'react';

import { motion } from 'framer-motion';
import { fadeIn } from '../../utils/motion';

const SquareBox = ({ size, icon, name, index }) => {
  const boxStyle = {
    width: `${size}px`,
    height: `${size}px`,
    // background: '#3d3d3d', // Dark background color
    // margin: '10px', // Adjust the margin as needed
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white', // Text color
  };

  return (
    <motion.div
      variants={fadeIn('right', 'spring', 0.5 * index, 0.75)}
      className="xs:w-[100px] h-[100px] w-fill h-fill justify-center items-center card-gradient m-2 p-2 rounded-[20px] shadow-card"
    >
      <img src={icon} alt="icon" />
    </motion.div>
  );
};
export default SquareBox;

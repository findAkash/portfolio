import React from 'react';
import { motion } from 'framer-motion';
import { styles } from '../styles';
import { services } from '../constants';
import { fadeIn, textVariant } from '../utils/motion';
import { SectionWrapper } from '../hoc';

const ServiceCard = ({ index, title, icon }) => {
  return (
    <motion.div
      variants={fadeIn('right', 'spring', 0.5 * index, 0.75)}
      className="xs:w-[250px] w-full card-gradient p-[1px] rounded-[20px] shadow-card"
    >
      <div
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className="bg-jetLight rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col"
      >
        <img src={icon} alt={title} className="w-16 h-16 object-contain" />
        <h3 className="text-taupe text-[18px] font-bold text-center">
          {title}
        </h3>
      </div>
    </motion.div>
  );
};

const About = () => {
  return (
    <div className="-mt-[6rem]">
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn('', '', 0.1, 1)}
        className="mt-4 text-taupe text-[18px] max-w-3xl leading-[30px]"
      >
        I’m currently working as a 
        <strong> Backend Engineer in the Core Banking Team</strong> at 
        <a href="https://qonto.com" target="_blank" rel="noopener noreferrer"> Qonto</a>, 
        where I help build reliable and scalable systems at the heart of financial services.  

        I hold a <strong>Master’s degree in Computer Science</strong>, with a specialization in 
        <strong> Software Engineering</strong>, from <strong>EPITA, Paris</strong>.  

        Over the years, I’ve had the chance to work on diverse projects that challenged me to grow 
        both technically and personally. My background spans multiple programming languages and 
        platforms, which allows me to approach complex problems with a practical and solution-oriented mindset.  

        I’m driven by curiosity, a strong work ethic, and the belief that learning never stops. 
        Beyond writing code, I care about building impactful solutions and collaborating with others 
        to make ideas come to life. With my experience and passion for IT, I aim to bring real value 
        to every team I’m part of.  
      </motion.p>

      <div className="mt-20 flex flex-wrap gap-10">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </div>
  );
}

export default SectionWrapper(About, 'about');

import { motion } from 'framer-motion';

const blackBox = {
  initial: {
    height: '100vh',
    bottom: 0,
    width: '100%',
  },
  animate: {
    height: 0,
    transition: {
      when: 'afterChildren',
      duration: 1.5,
      ease: [0.87, 0, 0.13, 1],
    },
  },
};

const textContainer = {
  initial: {
    opacity: 1,
  },
  animate: {
    opacity: 0,
    transition: {
      duration: 0.25,
      when: 'afterChildren',
    },
  },
};

const text = {
  initial: {
    y: 40,
  },
  animate: {
    y: 80,
    transition: {
      duration: 1.5,
      ease: [0.87, 0, 0.13, 1],
    },
  },
};

function Entry() {
  return (
    <motion.div
      className="entry-overlay"
      initial="initial"
      animate="animate"
      variants={blackBox}
      onAnimationStart={() => document.body.classList.add('overflow-hidden')}
      onAnimationComplete={() => document.body.classList.remove('overflow-hidden')}
    >
      <motion.svg variants={textContainer} className="entry-svg">
        <pattern
          id="pattern"
          patternUnits="userSpaceOnUse"
          width={750}
          height={800}
          className="entry-pattern"
        >
          <rect className="entry-pattern-rect" />
          <motion.rect variants={text} className="entry-pattern-rect entry-pattern-muted" />
        </pattern>
        <text
          className="entry-text"
          textAnchor="middle"
          x="50%"
          y="50%"
          style={{ fill: 'url(#pattern)' }}
        >
          Welcome
        </text>
      </motion.svg>
    </motion.div>
  );
}

export default Entry;
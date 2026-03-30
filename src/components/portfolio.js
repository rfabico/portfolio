import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import data from '../static/data.json';

const DisplayProject = ({ index, project }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? 200 : -200 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 1, ease: 'easeOut' }}
      className={`project-desktop ${index % 2 === 0 ? 'project-right' : 'project-left'}`}
      key={project.title}
    >
      {index % 2 === 0 ? (
        <>
          <div className="project-text">
            <div>
              <h2 className="project-heading">{project.title}</h2>
            </div>
            <div className="project-card">
              <p>{project.description}</p>
            </div>
            <ul className="project-tools-list">
              {project.tools.map((tool, i) => (
                <li key={i} className='tool-chip'>{tool}</li>
              ))}
            </ul>
          </div>
          <div className='project-image'>
            <img src={data.root + project.image} alt='' />
          </div>
        </>
      ) : (
        <>
          <div className="project-text">
            <div>
              <h2 className="project-heading">{project.title}</h2>
            </div>
            <div className="project-card">
              <p>{project.description}</p>
            </div>
            <ul className="project-tools-list">
              {project.tools.map((tool, i) => (
                <li key={i} className='tool-chip'>{tool}</li>
              ))}
            </ul>
          </div>
          <div className='project-image'>
            <img src={data.root + project.image} alt='' />
          </div>
        </>
      )}
    </motion.div>
  );
};

const MobileDisplayProject = ({ project }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 200 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, ease: 'easeOut' }}
      className='portfolio-mobile'
      key={project.title}
    >
      <img src={data.root + project.image} alt='' className='portfolio-mobile-img' />
      <div className="portfolio-mobile-overlay">
        <p className="portfolio-mobile-text">{project.title}</p>
        <p className="portfolio-mobile-text">{project.description}</p>
        <p className="portfolio-mobile-text">
          {project.tools.map((tool, i) => `${tool} `)}
        </p>
      </div>
    </motion.div>
  );
};

function Portfolio() {
  return (
    <div id='Projects' className='portfolio-section'>
      <h2 className='portfolio-title'>PROJECTS</h2>
      {data.projects.map((project, i) => (
        <div className='portfolio-item' key={`p+${i}`}>
          <DisplayProject key={i} index={i} project={project} />
          <div className='portfolio-mobile-view'>
            <MobileDisplayProject key={i} project={project} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default Portfolio;
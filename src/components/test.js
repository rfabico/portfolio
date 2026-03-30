import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

function Test() {
  const skillData = [
    {
      id: 1,
      title: 'Full Stack Development',
      description: 'Experienced with both Front-end and Back-end development creating web applications.',
      bgColor: '#f97316',
      detail:
        'I have built web applications in both the front-end and back-end creating various applications with REST API or GraphQL using libraries and frameworks such as React, JQuery, Django and more. I am familiar with UI/UX designs of sites to provide users the best experience when using the application and working with the tools involved such as Figma and Adobe. \nOn the backend I have worked with various libaries and frameworks in Python and JavaScript to create endpoints and APIs, and have worked with various databases such as MongoDB, MySQL, Amazon DynamoDB.',
      skillset: [
        {
          topic: 'Frontend',
          tags: ['HTML/CSS', 'JavaScript - JQuery/React', 'Tailwind CSS'],
        },
        {
          topic: 'Backend',
          tags: ['Python - Django/Flask/Fast API', 'JavaScript - Express/AJAX', 'PHP'],
        },
        {
          topic: 'Database, Tools and More',
          tags: [
            'Database - MongoDB/MySQL/PostgreSQL/Amazon DynamoDB',
            'Postman',
            'Figma/Adobe',
            'Node.js',
            'Docker',
            'AWS',
          ],
        },
      ],
    },
    {
      id: 2,
      title: 'Software Development',
      description: 'Experienced building scalable and robust desktop software applications using Java.',
      bgColor: '#0284c7',
      detail:
        'Using Java and C# I have created stand-alone and entreprise-like desktop applications. I have gained valuable experience utilizing JavaFX and .NET frameworks to build applications.',
      skillset: [
        {
          topic: 'Java',
          tags: ['JavaFX', 'Android Studio'],
        },
        {
          topic: 'C#',
          tags: ['.NET'],
        },
      ],
    },
    {
      id: 3,
      title: 'Platform & Tools',
      description: 'I have used various tools and platforms to help improve, test and deploy applications I have developed.',
      bgColor: '#8b5cf6',
      detail:
        'During my time developing applications I have learnt various tools and platforms along the way to help improve my software development skills. I have learnt how to use tools to test my code coverage, platforms to help deploy applications and many more. I am familiar with version control and working in different types of methodologies such as Agile, Scrum and Kanban',
      skillset: [
        {
          topic: 'Platforms',
          tags: ['AWS', 'Heroku', 'Docker', 'WordPress'],
        },
        {
          topic: 'Tools',
          tags: ['CodeCov', 'Travis-CI', 'Git - GitHub/GitLab', 'Slack', 'Postman'],
        },
      ],
    },
  ];

  const [selectedId, setSelectedId] = useState('');
  const [hoverId, setHoverId] = useState('');

  const MobileSkillDisplay = ({ skill }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });

    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 200 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: 'easeOut' }}
        className='skill-card-mobile'
      >
        <div className='card-inner'>
          <motion.h2 className='text-m text-purple skill-card-title' initial={{ color: `${skill.bgColor}` }}>
            {skill.title}
          </motion.h2>
          <motion.p className='text-s text-gray card-desc'>{skill.description}</motion.p>
          {skill.skillset.map((item, index) => (
            <div className='card-divider' key={index}>
              <motion.h5 className='font-bold' initial={{ color: skill.bgColor }}>
                {item.topic}
              </motion.h5>
              <motion.ul className='bullet-list'>
                {item.tags.map((set) => (
                  <li key={set}>{set}</li>
                ))}
              </motion.ul>
            </div>
          ))}
        </div>
      </motion.div>
    );
  };

  return (
    <motion.div className='skills-section'>
      <h5 className='skills-section-title'>SKILLS</h5>

      {skillData.map((skill) => (
        <motion.div
          className='skill-card-desktop'
          layoutId={`skill-${skill.id}`}
          onClick={() => setSelectedId(skill.id)}
          initial={{ scale: 1 }}
          animate={{ scale: selectedId === skill.id ? 1.1 : 1 }}
          transition={{ duration: 0.3 }}
          key={skill.id}
          onHoverStart={() => setHoverId(skill.id)}
          onHoverEnd={() => setHoverId('')}
        >
          <motion.div
            className='skill-deco'
            initial={{ backgroundColor: skill.bgColor }}
            animate={{ scale: hoverId === skill.id ? 15 : 1 }}
            transition={{ duration: 0.3 }}
          />
          <div className='skill-card-content'>
            <div className='skill-card-title'>{skill.title}</div>
            <div>{skill.description}</div>
            <div className='skill-card-footer'>
              <p>Read More</p>
            </div>
          </div>
        </motion.div>
      ))}

      <AnimatePresence>
        {selectedId && (
          <motion.div className='skill-modal-overlay' initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            {skillData.map(
              (item) =>
                item.id === selectedId && (
                  <motion.div
                    className='skill-modal'
                    layoutId={`skill-${item.id}`}
                    key={item.id}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                  >
                    <div className='skill-modal-inner'>
                      <button className='modal-close' onClick={() => setSelectedId('')}>
                        X
                      </button>
                      <h2 className='modal-title' style={{ color: item.bgColor }}>
                        {item.title}
                      </h2>
                      <p className='modal-text'>{item.detail}</p>
                      {item.skillset.map((skill) => (
                        <div className='modal-divider' key={skill.topic}>
                          <h5 className='font-bold' style={{ color: item.bgColor }}>
                            {skill.topic}
                          </h5>
                          <ul className='bullet-list'>
                            {skill.tags.map((set) => (
                              <li className='modal-list-item' key={set}>{set}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {skillData.map((skill, index) => (
        <MobileSkillDisplay skill={skill} key={index} />
      ))}
    </motion.div>
  );
}

export default Test;
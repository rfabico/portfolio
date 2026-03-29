import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRef } from 'react';
import { useState } from "react";

function Test() {

    const skillData = [
        { 
            id: 1, 
            title: 'Full Stack Development', 
            description: 'Experienced with both Front-end and Back-end development creating web applications.', 
            bgColor: '#f97316', 
            detail: "I have built web applications in both the front-end and back-end creating various applications with REST API or GraphQL using libraries and frameworks such as React, JQuery, Django and more. I am familiar with UI/UX designs of sites to provide users the best experience when using the application and working with the tools involved such as Figma and Adobe. \nOn the backend I have worked with various libaries and frameworks in Python and JavaScript to create endpoints and APIs, and have worked with various databases such as MongoDB, MySQL, Amazon DynamoDB.",
            skillset: [
                {
                    topic:"Frontend",
                    tags:["HTML/CSS", "JavaScript - JQuery/React", "Tailwind CSS"]
                },
                {
                    topic:"Backend",
                    tags:["Python - Django/Flask/Fast API",  "JavaScript - Express/AJAX", "PHP"]
                },
                {
                    topic:"Database, Tools and More",
                    tags:["Database - MongoDB/MySQL/PostgreSQL/Amazon DynamoDB","Postman", "Figma/Adobe","Node.js","Docker", "AWS"]
                }
            ]
        },
        { 
            id: 2, 
            title: 'Software Development', 
            description: 'Experienced building scalable and robust desktop software applications using Java.', 
            bgColor: '#0284c7',
            detail:'Using Java and C# I have created stand-alone and entreprise-like desktop applications. I have gained valuable experience utilizing JavaFX and .NET frameworks to build applications.',
            skillset:[
                {
                    topic:"Java",
                    tags:["JavaFX", "Android Studio"]
                },
                {
                    topic:"C#",
                    tags:[".NET"]
                }
            ]
        },
        { 
            id: 3, 
            title: 'Platform & Tools', 
            description: 'I have used various tools and platforms to help improve, test and deploy applications I have developed.', 
            bgColor: '#8b5cf6',
            detail: 'During my time developing applications I have learnt various tools and platforms along the way to help improve my software development skills. I have learnt how to use tools to test my code coverage, platforms to help deploy applications and many more. I am familiar with version control and working in different types of methodologies such as Agile, Scrum and Kanban',
            skillset:[
                {
                    topic:"Platforms",
                    tags:["AWS", "Heroku", "Docker", "WordPress"]
                },
                {
                    topic:"Tools",
                    tags:["CodeCov","Travis-CI", "Git - GitHub/GitLab", "Slack", "Postman"]
                },
            ]
        },
    ];

    const [selectedId, setSelectedId] = useState('');
    const [hoverId, setHoverId] = useState('');

    const MobileSkillDisplay = ( {skill}) => {
        const ref = useRef(null)
        const inView = useInView(ref, { once: true, });
        return (
            <motion.div
                ref={ref}
                initial={{ opacity: 0, y: 200 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, ease: 'easeOut' }}
                className='lg:hidden relative bg-white w-full rounded'
            >
                <div className="p-2">
                <motion.h2 className="text-m font-bold mb-2 text-purple-600" initial={{color:`${skill.bgColor}`}}>{skill.title}</motion.h2>
                <motion.p className="text-s text-gray-700 mb-4">{skill.description}</motion.p>
                    {skill.skillset.map((item,index) => (
                        <div className="divide-y-2 divide-neutral-300 text-black" key={index}>
                            <motion.h5
                                className="font-bold"
                                initial={{ color: skill.bgColor }}>
                                {item.topic}
                            </motion.h5>
                            <motion.ul className="list-disc list-inside">
                                {item.tags.map((set) => (
                                    <li key={set}>{set}</li>
                                ))}
                            </motion.ul>
                        </div>
                    ))}
                </div>
            </motion.div>
        )
    }

    return (
        <motion.div 
        className="bg-neutral-900 text-white grid sm:grid-cols-1 lg:grid-cols-3 gap-y-10 md:gap-x-20 px-4 py-16 md:py-24 lg:px-16 text-left"
        >
            <h5 className="sm:col-span-1 lg:col-span-3 text-center text-4xl">SKILLS</h5>
            
            {skillData.map((skill, index) => (
                    <motion.div
                    className='hidden lg:block relative h-full w-full bg-neutral-800 rounded-lg overflow-hidden p-4 cursor-pointer transform transition-transform duration-500 hover:scale-105 '
                    layoutId={`skill-${skill.id}`}
                    onClick={() => setSelectedId(skill.id)}
                    initial={{ scale: 1 }}
                    animate={{ scale: selectedId === skill.id ? 1.1 : 1 }} // Increase scale on selected card
                    transition={{ duration: 0.3 }}
                    key={skill.id}
                    onHoverStart={() => setHoverId(skill.id)}
                    onHoverEnd={() => setHoverId('')}
                >
                    <motion.div
                        className="absolute z-10 h-24 w-24 bg-orange-500 -top-14 -right-14 rounded-full"
                        initial={{ backgroundColor: skill.bgColor }}
                        animate={{ scale: hoverId === skill.id ? 15 : 1 }}
                        transition={{ duration: 0.3 }}
                    />
                    <div className='relative z-20'>
                        <div className="text-2xl mb-4">
                            {skill.title}
                        </div>
                        <div>
                            {skill.description}
                        </div>
                        <div className="flex flex-col items-start justify-end">
                            <p>Read More</p>
                        </div>
                    </div>
                </motion.div>
            ))}
            <AnimatePresence>
                {selectedId && (
                    <motion.div
                        className="fixed sm:hidden lg:flex inset-0 z-20 bg-black bg-opacity-50 flex items-center justify-center text-black"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{duration:0.3}}
                    >
                        {skillData.map((item) => (
                            item.id === selectedId && (
                                <motion.div
                                    className="bg-white rounded-lg p-4 py-0 shadow-md md:max-w-3xl max-h-[66%] m-auto overflow-y-auto"
                                    layoutId={`skill-${item.id}`}
                                    key={item.id}
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0.8, opacity: 0 }}
                                >
                                    <motion.div className="relative p-16">
                                        <motion.button
                                            className="absolute top-2 right-2 py-1 px-4 text-center text-white bg-red-500 rounded-full"
                                            whileHover={{backgroundColor:"#f87171"}}
                                            onClick={() => setSelectedId('')}
                                        >
                                            X
                                        </motion.button>
                                        <motion.h2 className="text-xl font-bold mb-2 text-purple-600" initial={{color:`${item.bgColor}`}}>{item.title}</motion.h2>
                                        <motion.p className="text-md text-gray-700 mb-4">{item.detail}</motion.p>
                                        <motion.p
                                            className="text-md text-gray-700"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}

                                        >
                                        </motion.p>
                                            {item.skillset.map((skill) => (
                                                <div className="divide-y-2 divide-neutral-300">
                                                <motion.h5 
                                                className="font-bold"
                                                initial={{color:item.bgColor}}>
                                                    {skill.topic}
                                                    </motion.h5>
                                                <motion.ul className="list-disc list-inside">
                                                    {skill.tags.map((set) => (
                                                        <li className="px-2 text-s">{set}</li>
                                                    ))}
                                                </motion.ul>
                                                </div>
                                            ))}
                                    </motion.div>
                                </motion.div>
                            )
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
            {skillData.map((skill, index) =>
            (
                <MobileSkillDisplay skill={skill} key={index}/>
            ))}
        </motion.div>
    )
}

export default Test;
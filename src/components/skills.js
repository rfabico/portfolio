function Skills() {
/*
    const skills = [{
        stack: "Frontend",
        list: [{
            web: [
                {
                    name: 'Python',
                    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original-wordmark.svg"
                },
                {
                    name: "JavaScript",
                    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
                },
                {
                    name: "HTML",
                    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original-wordmark.svg"
                },
                {
                    name: "CSS",
                    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original-wordmark.svg"
                },
                {
                    name: "React",
                    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
                },
                {
                    name: ""
                }
            ],
            tools: [
                {
                name: "Git",
                icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"
                },
                {
                    name: "Docker",
                    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original-wordmark.svg"
                },
                {
                    name: "Figma",
                    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg"
                },
                {
                    name: "Heroku",
                    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/heroku/heroku-original-wordmark.svg"
                }

            ]
        }
        ]
    }]

    function skillHandler (item) {
        <AnimatePresence>
                <motion.div>
                    <motion.h5>{item.subtitle}</motion.h5>
                    <motion.h2>{item.title}</motion.h2>
                    <motion.button/>
                </motion.div>
        </AnimatePresence>
    }
    
    const example = [{subtitle:'this is a sub', title:'A title'}]

    const SkillItem = ({ title, description, bgColor, skillid }) => {
        const [isHover, setHover] = useState(false)

        return (
            <motion.div
                className='relative h-full w-full bg-neutral-800 rounded-lg overflow-hidden p-4 cursor-pointer transform transition-transform duration-500 hover:scale-105 '
                layoutId={`skill-${skillid}`}
                onClick={() => setSelectedId(skillid)}
                initial={{ scale: 1 }}
                animate={{ scale: selectedId === skillid ? 1.1 : 1 }} // Increase scale on selected card
                transition={{ duration: 0.3 }}
                key={skillid}
                onHoverStart={() => setHover(true)}
                onHoverEnd={() => setHover(false)}
            >
                <motion.div
                    className="absolute z-10 h-24 w-24 bg-orange-500 -top-14 -right-14 rounded-full"
                    initial={{ backgroundColor: bgColor }}
                    animate={{ scale: isHover ? 15 : 1 }}
                    transition={{ duration: 0.3 }}
                />
                <div class='relative z-20'>
                    <div className="text-2xl mb-4">
                        {title}
                    </div>
                    <div>
                        {description}
                    </div>
                    <div>
                        Read More
                    </div>
                </div>
            </motion.div>
        );
    };*/

    return(
        <div className="grid grid-cols-1 gap-y-4 py-8 first:pt-0 last:pb-0  md:grid-cols-4">
            <div className="col-span-1 flex justify-center md:justify-start">
                <div className="relative h-max">
                    <h2 className="text-xl font-bold uppercase text-neutral-800">Skills</h2>
                    <span className="absolute inset-x-0 -bottom-1 border-b-2 border-orange-400" />
                </div>
            </div>
            <div className="grid grid-gap-4 grid-cols-3 col:auto flex border-b md:border-r md:border-b-0 border-gray-300">
                <img className="h-fit w-fit" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original-wordmark.svg" alt='python'/>
                <img className="h-fit w-fit" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt='javascript'/>
                <img className="h-fit w-fit" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original-wordmark.svg" alt='html'/>
                <img className="h-fit w-fit" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original-wordmark.svg" alt='css'/>
                <img className="h-fit w-fit" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt='react'/>
                <img className="h-fit w-fit" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original-wordmark.svg" alt='java'/>
                <img className="h-fit w-fit" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original-wordmark.svg" alt='mysql'/>
                <img className="h-fit w-fit" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original-wordmark.svg" alt='mongodb'/>
            </div>
            <div className="grid grid-gap-4 grid-cols-3 col:auto flex w-full pl-5">
                <img className="h-fit w-fit" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" alt='git'/>
                <img className="h-fit w-fit" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original-wordmark.svg" alt='docker'/>
                <img className="h-fit w-fit" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" alt='figma'/>
                <img className="h-fit w-fit" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/heroku/heroku-original-wordmark.svg" alt='heroku'/>
            </div>
        </div>
    )
}

export default Skills;
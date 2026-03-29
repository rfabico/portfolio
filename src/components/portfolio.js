import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import data from '../static/data.json';

const DisplayProject = ({ index, project }) => {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, x: index % 2 === 0 ? 200 : -200 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: 'easeOut' }}
            className='hidden relative md:grid grid-cols-12 mb-10'
            key={project.title}
        >
            {index % 2 === 0 ?
                //Right Handed
                <>
                    <div className='relative col-start-6 col-end-[-1] row-start-1 z-10 text-right'>
                        <div>
                            <h2 className='mb-5 text-2xl'>{project.title}</h2>
                        </div>
                        <div className='bg-emerald-500 shadow-xl rounded p-6 text-white text-left'>
                            <p>{project.description}</p>
                        </div>
                        <ul className='flex flex-wrap list-none justify-end p-6 pr-0'>
                            {project.tools.map((tool, i) => (
                                <li key={i} className='bg-slate-400 ml-2.5 p-2.5 mb-2.5 shadow-xl rounded text-white text-sm border border-slate-500'>{tool}</li>
                            ))}
                        </ul>
                    </div>
                    <div className='col-span-6 col-start-1 col-end-7 row-start-1 row-end-[-1] z-0 shadow-xl'>
                        <img className="block h-full w-full" src={data.root + project.image} alt='' />
                    </div>
                </>
                : //Left Handed
                <>
                    <div className='relative col-start-1 col-end-8 row-start-1 z-10 text-left'>
                        <div>
                            <h2 className='mb-5 text-2xl'>{project.title}</h2>
                        </div>
                        <div className='bg-emerald-500 shadow-xl rounded p-6 text-lg text-white text-left'>
                            <p>{project.description}</p>
                        </div>
                        <ul className='flex flex-wrap list-none p-6 pl-0'>
                            {project.tools.map((tool, i) => (
                                <li key={i} className='bg-slate-400 mr-2.5 p-2.5 mb-2.5 shadow-xl rounded text-white border border-slate-500'>{tool}</li>
                            ))}
                        </ul>
                    </div>
                    <div className='col-span-6 col-start-7 col-end-[-1] row-start-1 row-end-[-1] z-0 shadow-xl'>
                        <img className="block h-full w-full" src={data.root + project.image} alt=''/>
                    </div>
                </>

            }
        </motion.div>
    )
}

const MobileDisplayProject = ({project}) => {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, });
    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 200 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: 'easeOut' }}
            className='relative h-60'
            key={project.title}>
            <img src={data.root + project.image} alt='' className='w-[100%] h-[100%]' />
            <div className="flex absolute left-0 right-0 top-0 bottom-0 mx-auto min-w-full min-h-full w-[100%] h-[100%] bg-blue-950 opacity-95 justify-center flex-col">
                <p className="py-5 text-center font-bold px-2 text-white text-xs">
                    {project.title}
                </p>
                <p className="py-5 text-center font-bold px-2 text-white text-xs">
                    {project.description}
                </p>
                <p className="py-5 text-center font-bold px-2 text-white text-xs">
                    {project.tools.map((tool, i) => (
                        `${tool} `
                    ))}
                </p>
            </div>
        </motion.div>
    )
}

function Portfolio() {
    return (
        <div id='Projects' className='bg-neutral-100 px-4 py-16 lg:px-80'>
            <h2 className='text-4xl mb-5'>PROJECTS</h2>
            {data.projects.map((project, i) => (
                //md display or bigger
                <div className='overflow-x-hidden' key={`p+${i}`}>
                    <DisplayProject key={i} index={i} project={project} />
                    <div className='md:hidden grid grid-cols-1 gap-10 mb-5'>
                        <MobileDisplayProject key={i} project={project}/>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default Portfolio;
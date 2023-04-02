import data from '../static/data.json'

function Projects() {
    return (
        <div id='Portfolio' className="bg-neutral-800 px-4 py-16 md:py-24 lg:px-8">
            <h1 className='text-white text-4xl py-5'>Portfolio</h1>
            <div className="projects container mx-auto grid md:grid-cols-3 gap-10">
                {data.projects.map((project, i) => (
                    <div className="relative" key={i}>
                        <img src={project.image} alt='' className='w-[100%] h-[100%]'/>
                        <div className="flex absolute left-0 right-0 top-0 bottom-0 mx-auto min-w-full min-h-full w-[100%] h-[100%] bg-blue-950 opacity-0 duration-500 justify-center flex-col hover:opacity-95">
                            <p className="py-5 text-center font-bold px-2 text-white">
                                {project.title}
                            </p>
                            <p className="py-5 text-center font-bold px-2 text-white">
                                {project.description}
                            </p>
                            <p className="py-5 text-center font-bold px-2 text-white">
                                {project.tools.map((tool, i) =>(
                                    `${tool} `
                                ))}
                            </p>
                        </div>
                    </div> 
                ))
                }
            </div>
        </div>
    )
}

export default Projects;
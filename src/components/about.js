function About() {
    return (
        <div id='About' className="bg-neutral-800 px-4 py-16 md:py-24 lg:px-8">
            <div className="mx-auto max-w-screen-lg">
                <div className="grid grid-cols-1 gap-y-4 md:grid-cols-4">
                    <div className="col-span-1 flex justify-center md:justify-start"></div>
                    <div className="col-span-1 flex flex-col gap-y-6 md:col-span-3">
                        <div className="flex flex-col gap-y-2">
                            <h1 className="text-4xl font-bold text-white"> About Me</h1>
                        </div>
                    <p className=" text-gray-300 text-left">
                        I'm a Computer Science Graduate from Toronto Metropolitian University seeking to improve my application building skills 
                        from team members and project experience. From an early age I have had an enthusiasm for technology which lead me to pursuing my degree. 
                        My main focus is within Web Application and Software development, however I am open to understanding other branches such as AI/ML.
                        Outside of my career, my hobbies include activities such as playing volleyball or watching sports.
                    </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About
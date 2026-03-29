import React from 'react';
import data from '../static/data'

/*const sentece = {
    hidden: {opacity:1},
    visible: {
        opacity:1,
        transition:{
            delay:0.5,
            staggerChildren:0.08,
        },
    },
}

const letter = {
    hidden: {
        opacity:0,
        y:50,
    },
    visible: {
        opacity:1,
        y:0,
    },
}*/

function Introduction()  {
    return (
        <div id='About' className="bg-hero bg-left px-5 text-white py-32 h-screen">
            <div className="container pb-5 md:pb-0 mx-auto grid md:grid-cols-2 items-center align-content justify-center md:justify-between">
                <div className='col-span-2 h-52 opacity-100'></div>
                <div className="flex flex-col items-center gap-y-6 rounded-xl p-6 text-center">
                    <h1 className="text-4xl lg:text-6xl text-left" >
                        Hi, <br />I'm <span className="text-accent text-sky-500">{data.name}</span> <br />
                        {data.occupation}
                    </h1>
                </div>
            </div>
        </div>
    );
};
      

export default Introduction;
import React from 'react'
import Mike1 from "../assets/Mike .png"
import MIKECHAR from "../assets/MIKECHAR.png"
import MIKEMEME from "../assets/MIKEMEME.png"

const projects = [
{
    id:1,
    name:"employee MS",
    technologies:"MERN Stack",
    image: Mike1,
},
{
    id:2,
    name:"Blog App",
    technologies:"MERN Stack",
    image: MIKECHAR,
},{
    id:3,
    name:"Book MS",
    technologies:"MERN Stack",
    image: MIKEMEME,
},
];


const Projects = () => {
  return (
     <div className='bg-black text-white py-20'id='project'>
      <div className='container mx-auto px-8 md:px-16 1g:px-24'>
        <h2 className='text-4xl font-bold text-center mb-12'>My Projects</h2> 
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
        {projects.map((projects) => (
            <div key={projects.id}  className='bg-gray-800 px-6 p-6 rounded-lg hover:shadow-lg transform
            transition-transform duration-300 hover:scale-105'>
                <img src={projects.image} alt={projects.name} className='rounded-lg mb-4
                w-full h-48 object-cover' />
                <h3 className='text-2xl font-bold mb-2'>{projects.name}</h3>
                <p className='text-gray-400 mb-4'>{projects.technologies}</p>
            </div>
        ))}
        </div>
        </div>
     </div>
  )
}

export default Projects
import wanderlust from "../assets/wanderlust.png";
import simon from "../assets/simonSays.png";
import ticTacToe from "../assets/tic-tac-toe.png";
import discPort from "../assets/discPort.png"

import { useState } from "react";

export default function Projects(){

    const projects = [
        {
            image: wanderlust,
            title: "WanderLust",
            description: "Full-stack travel accommodation marketplace",
            technologies: ["Node", "Express", "MongoDB", "EJS", "Bootstrap"],
            github: "https://github.com/Divyasharma11245/wanderlust",
            live: "https://wanderlust-3x6u.onrender.com/listings",
        },
        {
            image: simon,
            title: "Simon Says",
            description: "A fun memory challenge",
            technologies: ["HTML", "CSS", "JavaScript"],
            github: "https://github.com/Divyasharma11245/Simon-says-game",
            live: "https://simon-by-divya.netlify.app/",
        },
        {
            image: ticTacToe,
            title: "Tic-Tac-Toe",
            description: "Strategic X and O gameplay",
            technologies: ["HTML", "CSS", "JavaScript"],
            github: "https://github.com/Divyasharma11245/Tic-Tac-Toe-game",
            live: "https://tic-tac-zero-cross.netlify.app/",
        },
        {
            image: discPort,
            title: "Discussion Portal",
            description: "Dynamic Question Answer Platform",
            technologies: ["HTML", "CSS", "Javascript", "DOM"],
            github: "https://github.com/Divyasharma11245/discussion-portal",
            live: "https://discussion-portal-divya.netlify.app/",
        },
        {
            image: ticTacToe,
            title: "Finora",
            description: "Zerodha-inspired trading platform (WIP)",
            technologies: ["React", "MongoDB", "Bootstrap"],
            github: "",
            live: "",
        }
    ]

    let [showAll, setShowAll] = useState(false)
    let displayedProjects = showAll? projects: projects.slice(0, 3);

    return(
        <>
        <div className="container text-center home">
        <h1 className="fw-bold mb-4 text-center">My <span style={{ color: "rgba(250, 112, 2)"}}>Projects</span></h1>
        <p className="mt-3 fs-5 text-center">A showcase of my recent work</p>
        <div className="d-flex flex-wrap">
            {displayedProjects.map((project)=>{
                return <div className="card mt-3 mx-3 p-2" style={{width: "25rem"}}>
                    <img src={project.image} className="card-img-top" style={{height: "14rem", boxShadow:"0px 1px 5px rgba(0, 0, 0, 0.2)"}}></img>
                    <div className="card-body text-start">
                        <h1 className="card-title fs-3 fw-bold" style={{color:"rgb(250, 112, 2)"}}>{project.title}</h1>
                        <p className="card-text fs-6">{project.description}</p>
                        <div className="d-flex flex-wrap, gap-2 mb-3">
                            {project.technologies.map((tech, idx)=>(
                                <div key={idx} style={{backgroundColor:"rgb(251, 237, 226)", borderRadius:"12px", padding:"0.2rem"}}>{tech}</div>
                            ))}
                        </div>
                        <div className="btn-div">
                        <a href={project.github} className="btn home-btn" id="btn2">Github</a>
                        <a href={project.live} className="btn home-btn">Live</a>
                        </div>
                    </div>
                </div>
            })}
        </div>
        {
            (projects.length>3)&&<div className="text-center mt-4">
                    <button
                        className="btn home-btn" id="btn2" style={{width:"10rem"}}
                        onClick={() => setShowAll(!showAll)}
                    >
                        {showAll ? "Show Less" : "Show More"}
                    </button>
                </div>
        }
        </div>
        </>
    )
}
import Card from "./Card.jsx"
import "./Skills.css"
import React from "../assets/react.svg"
import bootstrap from "../assets/bootstrap.jpeg"
import css from "../assets/css.png"
import express from "../assets/express.png"
import html from "../assets/html.png"
import java from "../assets/java.png"
import js from "../assets/js.png"
import mongo from "../assets/mongo.jpeg"
import node from "../assets/node.png"
import python from "../assets/python.jpeg"

import { useState } from "react"

export default function Skills(){
    const skills = [
        {
            lang_img: React,
            lang_name:"React",
            value:90,
            color:"skyblue"
        },
        {
            lang_img: node,
            lang_name:"Node",
            value:40,
            color:"lightgreen"
        },
        {
            lang_img: java,
            lang_name:"Java",
            value:98,
            color:"blue"
        },
        {
            lang_img: express,
            lang_name:"Express",
            value:40,
            color:"grey"
        },
        {
            lang_img: bootstrap,
            lang_name:"Bootstrap",
            value:96,
            color:"rgb(130, 11, 249)"
        },
        {
            lang_img: python,
            lang_name:"Python",
            value:89,
            color:"blue"
        },
        {
            lang_img: html,
            lang_name:"HTML",
            value:95,
            color:"orange"
        },
        {
            lang_img: css,
            lang_name:"CSS",
            value:90,
            color:"blue"
        },
        {
            lang_img: mongo,
            lang_name:"MondoDB",
            value:60,
            color:"green"
        },
        {
            lang_img: js,
            lang_name:"Javascript",
            value:77,
            color:"yellow"
        },
    ]

    let [showAll, setShowAll] = useState(false);
    let displayedSkills = showAll? skills: skills.slice(0, 8);
    return (
        <>
        <div className="container text-center home mb-4">
        <h1 className="fs-1 fw-bold ">My <span style={{color: "rgba(250, 112, 2)"}}>Skills</span></h1>
        <p className="text-center fs-5">Technologies and Tools i work to create amazing web experiences</p>
        <div className="skills">
        {
            displayedSkills.map((skill)=>(
                <Card lang_img={skill.lang_img} lang_name={skill.lang_name} value={skill.value} color={skill.color}/>
            ))
        }
        </div>
        {
            (skills.length>8)&&<div className="text-center mt-4">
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
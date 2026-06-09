import about from "../assets/about-img.jpg"
import ImageComp from "../ImageComp.jsx"
import './About.css'

import { Link } from "react-router-dom";

export default function  About(){
    return(
        <>
        <div className="container text-center home">
                    <div className="row align-items-center mt-3">
                        <ImageComp image={about}/>
                        <div className="col-md-6 left mt-3 text-start">
                            
                            <div className="text-center mt-4 ">
                            <h1 className="fs-1 fw-bold text-start" style={{color:"rgba(250, 112, 2)"}}>About Me</h1>
                            <div className="mt-3 text-start about-para">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sed repellat magni sunt beatae molestias, provident odit voluptas ut alias. Necessitatibus eos aliquid obcaecati eum ad amet sint perferendis ipsa explicabo. Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora maxime aliquid veniam vel labore quae exercitationem omnis consectetur ratione nulla, iusto earum facilis cupiditate magni, amet eligendi repellat nostrum harum?</div>
                            </div>
                            <div className="about-nums logos text-start">
                                <div className="num">
                                    <h1>8.5+</h1>
                                    <p>CGPA</p>
                                </div>
                                <div className="num">
                                    <h1>250+</h1>
                                    <p>Leetcode Problems</p>
                                </div>
                                <div className="num">
                                    <h1>250+</h1>
                                    <p>DSA Streak</p>
                                </div>
                            </div>
                            <a href="https://www.linkedin.com/in/divya-sharma435">
                                <button className="home-btn" id="btn2">Learn More</button>
                            </a>
                            
                        </div>
                    </div>    
                </div>
        </>
    )
}
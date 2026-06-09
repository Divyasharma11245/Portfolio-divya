import Navbar from './Navbar.jsx';
import "./Home.css";
import DynamicText from '../DynamicText.jsx';
import ImageComp from "../ImageComp.jsx"
// import divya_CV from "DivyaResumeFinal.pdf"

import github from "../assets/github.png";
import linkedin from "../assets/linkedin.avif";
import insta from "../assets/instag.jpeg";
import whatsapp from "../assets/whtsap.webp";
import port from "../assets/port-img.webp";

export default function Home(){
  const redirectToWP = () =>{
      window.open("https://wa.me/8950985850", "blank");
  }
    return (
        <>
        <Navbar/>
        <div className="container text-center home">
            <div className="row align-items-center mt-5">
                <div className="col-md-6 left mt-3">
                    <div className="logos text-start">
                       <img src={github} alt="GitHub" />
                        <img src={linkedin} alt="LinkedIn" />
                        <img src={insta} alt="Instagram" />
                        <img src={whatsapp} alt="WhatsApp"/>
                    </div>
                    <div className="text-center mt-4 content">
                    <DynamicText/>
                    <p className="mt-3 text-start">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sed repellat magni sunt beatae molestias, provident odit voluptas ut alias. Necessitatibus eos aliquid obcaecati eum ad amet sint perferendis ipsa explicabo. Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora maxime aliquid veniam vel labore quae exercitationem omnis consectetur ratione nulla, iusto earum facilis cupiditate magni, amet eligendi repellat nostrum harum?</p>
                    </div>
                    <div className="btn-div">
                        <button className="home-btn btn" onClick={() => {
                            const link = document.createElement("a");
                             link.href = "/DivyaResumeFinal.pdf";
                            link.download = "DivyaResumeFinal.pdf";
                            link.click();
                        }}><i className="fa-solid fa-download"></i>Download CV</button>
                        <button className="home-btn btn" id="btn2"  onClick={redirectToWP}><i className="fa-regular fa-envelope"></i>Contact Me</button>
                    </div>
                </div>
                <ImageComp image={port}/>
            </div>
        </div>
        </>
    )
}
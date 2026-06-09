import emailjs from "@emailjs/browser";
import { useState } from "react";
import "./ContactForm.css"

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export default function ContactForm(){
    const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: ""
  });

  const handleChange = (e) =>{
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  const sendEmail = (e) =>{
    e.preventDefault();
    console.log("email");

    emailjs.send(
    serviceId,
    templateId,
    {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      message: formData.message
    },
    publicKey
    )
    .then(()=>{
      alert("Message sent successfully!");
      setFormData({
    firstName: "",
    lastName: "",
    email: "",
    message: ""
  });
    })
    .catch((e)=>{
      console.log(e);
    })
  }
    return(
        <>
  <form method="Post" className="needs-validation" noValidate onSubmit={sendEmail}>
        
  <div className="mb-3 form-div">
    <div className="row">
  <div className="col mb-3">
    <input type="text" className="form-control form-input" placeholder="First name" aria-label="First name" required onChange={handleChange} name="firstName" value={formData.firstName}></input>
  </div> 
  <div className="col mb-3">
    <input type="text" className="form-control form-input" placeholder="Last name" aria-label="Last name" onChange={handleChange} name="lastName" value={formData.lastName}></input>
  </div>
</div>
<div className="mb-3">
    <input type="email" className="form-control form-input" placeholder="email" aria-label="email" required onChange={handleChange} name="email" value={formData.email}></input>
    </div>
    {/* <div className="mb-3">
    <input type="tel" className="form-control form-input" placeholder="Phone Number" aria-label="Phone Number" required onChange={handleChange}></input>
    </div> */}
  
  <div className="mb-3">
    <textarea className="form-control" id="exampleFormControlTextarea1" rows="3" placeholder="Write Message" required name="message" onChange={handleChange} value={formData.message}></textarea>
  </div>
  <button type="submit" className="btn home-btn">Send Message</button>
  </div>
</form>
        </>
    )
}
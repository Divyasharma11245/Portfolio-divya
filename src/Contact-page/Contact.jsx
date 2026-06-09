import ImageComp from "../ImageComp.jsx"
import ContactImg from "../assets/contact.jpg"
import ContactForm from "./ContactForm.jsx"
export default function Contact(){
    return(
        <>
        <div className="container text-center home mb-3">
                            <div className="row align-items-center mt-3 mb-3">
                                <ImageComp image={ContactImg}/>
                                <div className="col-md-6 right mt-3 text-start">
                                    <h1 className="text-start fw-bold mb-4">Get in <span  style={{ color: "rgba(250, 112, 2)"}}>Touch</span></h1>
                                    <p className="mt-3 fs-5 text-start">Let's discuss your project</p>
                                    <ContactForm/>
                                </div>
                            </div>    
                        </div>
        </>
    )
}
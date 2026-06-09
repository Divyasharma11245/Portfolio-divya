import './Navbar.css'


export default function Navbar() {
    return(
        <>
        <nav className="navbar navbar-expand-lg bg-body-tertiary nav">
            <div className="container-fluid">
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <a className="nav-link active" aria-current="page" href="#home">Home</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link active" aria-current="page" href="#about">About</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link active" aria-current="page" href="#skills">Skills</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link active" aria-current="page" href="#projects">Projects</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link active" aria-current="page" href="#contact">Contact</a>
                        </li>
                        <li className="nav-item">
                            <i className="fa-regular fa-moon"></i>
                        </li>
                        <li className="nav-item">
                            <button className="btn nav-btn" aria-current="page" onClick={()=>{
                                window.location.href = "mailto:divyasharma11245@gmail.com?Subject:Hiring Inquiry"
                            }}>Hire me</button>
                        </li>
                    </ul>

            {/* <a href="" className="nav-item">Divya</a>
            <a href="" className="nav-item">Home</a>
            <a href="" className="nav-item">About</a>
            <a href="" className="nav-item">Skills</a>
            <a href="" className="nav-item">Projects</a>
            <a href="" className="nav-item">Contact</a> */}
            </div>
            </div>
        </nav>
        </>
    )
}
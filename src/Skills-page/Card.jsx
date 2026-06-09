
import "./Card.css"
import "./Bar.css"
import CustomProgressBar from "./CustomProgressBar";
export default function Card({lang_img, lang_name, value, color}){
    return(
        <>
        <div className="card mt-3" style={{width: "18rem"}}>
            <div className="card-header lang">
                    <div className="mx-3 lang-logo"><img src={lang_img}></img></div>
                    <h1 className="mx-3 fs-3 fw-bold">{lang_name}</h1>
            </div>
            <ul className="list-group list-group-flush">
                <li className="list-group-item p-4"><p className="fs-5 fw-medium">Proficiency&nbsp;&nbsp;&nbsp;<span>{value}%</span></p>
                    <CustomProgressBar value={value} color={color}/></li>
            </ul>
        </div>
        </>
    )
}
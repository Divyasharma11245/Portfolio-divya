export default function ImageComp({image}){
    return(
        <div className="col-md-6">
            <img src={image} style={{height:"30rem", objectFit:"cover"}}></img>
        </div>
    )
}

  
export default function CustomProgressBar({ value, color }) {
  return (
    <>
    <div className="progress-bar">
      <div
        className="progress-fill"
        style={{ width: `${value}%`, backgroundColor:color}}
      ></div>
    </div>
    <hr style={{color:"rgba(250, 112, 2)"}}></hr>
    </>
  );

}
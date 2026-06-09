import React, { useState, useEffect } from "react";

const DynamicText = () => {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const words = ["Web Developer", "DSA Enthusiast", "Problem Solver"];

  useEffect(() => {
    let timer;
    const handleTyping = () => {
      const i = loopNum % words.length;
      const fullText = words[i];

      
      if (isDeleting) {
        setText(fullText.substring(0, text.length - 1));
        setTypingSpeed(50); // Faster speed for deleting
      } else {
        setText(fullText.substring(0, text.length + 1));
        setTypingSpeed(150); // Normal typing speed
      }

      
      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1000); // Pause at end
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <div style={styles.container}>
      <h1>Hello, I am a <span style={{color:"rgba(250, 112, 2)"}}>{text}</span></h1>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "center",
    height: "4rem",
    fontFamily: "Montserrat",
    fontSize: "2.5rem",
  },
};

export default DynamicText;

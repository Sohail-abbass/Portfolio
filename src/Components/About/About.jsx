import { useState, useEffect } from "react";
import "./About.css";
import mainImg from "../../assets/mine.png";
// import Hero from "../Hero/Hero";
import { Link } from "react-router-dom";

const About = () => {
  const technologies = ["JavaScript", "React", "Redux", "Bootstrap"];
  const [currentTech, setCurrentTech] = useState(technologies[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTech((prevTech) => {
        const currentIndex = technologies.indexOf(prevTech);
        return technologies[(currentIndex + 1) % technologies.length];
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="about-container">
      {/* Video Background */}
      <video className="background-video" autoPlay muted loop>
        <source src="/bgvideo.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="container d-flex align-items-center justify-content-center vh-100">
        {/* Left Side */}
        <div className="leftside text-white p-5 text-center border rounded shadow-lg">
          <h1 className="display-4">Hello everyone,</h1>
          <h3>A Frontend Developer</h3>
          <h3>
            Strong command on technologies <span className="dynamic-tech">{currentTech}</span>
          </h3>
          <p className="lead mt-3">
            Passionate about creating intuitive and dynamic web experiences. Let's start working together!
          </p>
          {/* <button className="btn btn-primary mt-4" onClick={}>More About</button> */}
          <Link to="/hero" className="btn btn-primary mt-4"> More About</Link>
          {/* <Link ></Link> */}
            
        </div>
        </div>
      </div>
    // </div>
  );
};

export default About;


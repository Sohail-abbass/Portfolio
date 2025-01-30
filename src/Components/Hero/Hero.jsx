// import { useEffect } from "react";
import main_imgar from "../../assets/mine.png";
import './Hero.css'
const Hero = () => {
  const command = ["Frontend development", "UI/UX design", "Data Analysis"];


  return (
    <div className=" d-flex flex-column flex-md-column hero-container bg-dark text-white ">
      <div className="d-flex flex-column flex-md-row bg-transparent p-3 hero-section">
        {/* Left Content Section */}

        <div className="p-4 d-flex align-items-center justify-content-center text-center bg-dark-transparent shadow-lg mt-3 mt-md-0 hero-left-content">
          <div>
            <h2 className="text-primary fw-bold mb-3 hero-title">About me</h2>
            <p className="text-white fs-5 hero-description">
              I am Muhammad Sohail, an expert in frontend development with a strong command of modern technologies
              like HTML, CSS, Tailwind, JavaScript, React, and Redux. With a keen eye for design and a passion for
              building responsive, user-friendly interfaces, I aim to deliver exceptional web experiences. Let’s craft
              beautiful and functional web applications together!
            </p>
            {/* Skills Section */}
            <div className="skills mt-1">
              <h4 className="skills-title">Expertise On</h4>
              <ul className="skill-list">
                {command.map((tech, index) => (
                  <li key={index} className="skill-item">
                    <input type="checkbox" id={tech} checked readOnly />
                    <label htmlFor={tech}>{tech}</label>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="p-2 flex-shrink-1 hero-right-image">
          <img
            src={main_imgar}
            alt="Muhammad Sohail"
            className="img-fluid rounded-circle shadow-sm hero-image"
            style={{ maxWidth: "400px",marginLeft:"60px" }}
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;

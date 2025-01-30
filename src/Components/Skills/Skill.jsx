import { FaReact, FaHtml5, FaCss3Alt, FaJsSquare } from "react-icons/fa"; // Importing icons from react-icons
import { SiPython, SiPandas, SiNumpy, SiMysql, SiMongodb} from "react-icons/si";
import "./Skill.css";

const techData = [
  { logo: <FaReact />, name: "React", percentage: 90, color: "#61DBFB" }, // React logo color
  { logo: <FaHtml5 />, name: "HTML", percentage: 95, color: "#E44D26" }, // HTML logo color
  { logo: <FaCss3Alt />, name: "CSS", percentage: 85, color: "#264de4" }, // CSS logo color
  { logo: <FaJsSquare />, name: "JavaScript", percentage: 80, color: "#F7DF1E" }, // JS logo color

//   // Data Analysis Technologies
  { logo: <SiPython />, name: "Python", percentage: 85, color: "#3776AB" }, // Python logo color
  { logo: <SiPandas />, name: "Pandas", percentage: 80, color: "#150458" }, // Pandas logo color
  { logo: <SiNumpy />, name: "NumPy", percentage: 75, color: "#013243" }, // NumPy logo color
  { logo: <SiMysql />, name: "MySQL", percentage: 80, color: "#00758F" },

  { logo: <SiMongodb />, name: "MongoDB", percentage: 75, color: "#47A248" },
//   { logo: <SiMatplotlib />, name: "Matplotlib", percentage: 70, color: "#003366" }, // Matplotlib logo color
];

const Skill = () => {
  return (
    <>
<div className="container">
      <h2 className="tech-heading text-center py-3 px-4 rounded shadow-lg mt-5" style={{ backgroundColor: '#282c34', color: '#61DBFB' }}>
        Technologies I'm Familiar With
      </h2>
    </div>
    <div className="skills-container">
        
      {techData.map((tech, index) => (
        <div key={index} className="tech-card">
          <div className="tech-logo" style={{ color: tech.color }}>
            {tech.logo}
          </div>
          <div className="tech-info">
            <h4>{tech.name}</h4>
            <p>{tech.percentage}%</p>
          </div>
        </div>
      ))}
    </div>
    </>
  );
};

export default Skill;

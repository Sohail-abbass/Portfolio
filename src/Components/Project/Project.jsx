import TaskManagementImage from "../../assets/taskmanagemtn.avif";
import whether from "../../assets/whether.jpg";
import "./Project.css";

const Project = ({ onProductClick }) => {
  const products = [
    {
      id: 1,
      name: "Data Analysis",
      image: "/data-analysis.avif",
      description: "Learn how to analyze and visualize data effectively.",
      tool: ["python", "Pandas", "metabolic"],
    },
    {
      id: 2,
      name: "Web Development",
      image: "/eccomers.png",
      description: "Master front-e",
      tool: ["react", "javascript", "Bootstrap"],
    },
    {
      id: 3,
      name: "Graphic Design",
      image: TaskManagementImage,
      description: "Explore creativity with graphic design techniques.",
      tool: ["redux", "javascript", "Tailwind"],
    },
    {
      id: 4,
      name: "Weather App",
      image: whether,
      description: "Create an interactive weather forecast app.",
      tool: ["redux", "javascript", "API"],
    },
  ];

  return (
    <>
    <div className="project-whole mt-2">
      <h2
        className="container text-center py-3 px-4 rounded shadow-lg"
        style={{ backgroundColor: "#282c34", color: "#61DBFB" }}
      >
        Projects I Have Done
      </h2>

      <div className="project-container d-flex flex-wrap gap-3 justify-content-center">
        {products.map((product) => (
          <div
            key={product.id}
            className="card text-center custom-card"
            style={{ cursor: "pointer", maxWidth: "250px" }}
            onClick={() => onProductClick(product)}
          >
            <img
              src={product.image}
              alt={product.name}
              className="card-img-top rounded custom-card-img"
            />
            <div className="card-body">
              <h5 className="card-title">{product.name}</h5>
              {/* <p className="card-text text-muted">{product.description}</p> */}
              <div className="tool-list">
                {product.tool.map((tech, index) => (
                  <span key={index} className="card-text text-muted tech">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      </div>
    </>
  );
};

export default Project;

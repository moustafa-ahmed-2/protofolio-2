import React, { useState } from "react";
import "./Main.css";
import { Link } from "react-router-dom";
import { FaGithub } from "react-icons/fa";
import { IoCode } from "react-icons/io5";
import { FaArrowRight } from "react-icons/fa6";
import { AnimatePresence, motion } from "motion/react";

const myProjects = [
  { projectTitle: "react project", category: ["react"], imgPath: "/1.jpg" },
  {
    projectTitle: "react && css project ",
    category: ["react", "css"],
    imgPath: "/2.jpg",
  },
  { projectTitle: "css project  ", category: ["css"], imgPath: "/3.jpg" },
  { projectTitle: "react project ", category: ["react"], imgPath: "/4.jpg" },
  { projectTitle: "css project ", category: ["css"], imgPath: "/5.jpg" },
  { projectTitle: "javascript project", category: ["js"], imgPath: "/6.jpg" },
  { projectTitle: "node project", category: ["node"], imgPath: "/7.jpg" },
  { projectTitle: "node project", category: ["node"], imgPath: "/8.jpg" },
  { projectTitle: "javascript project", category: ["js"], imgPath: "/9.jpg" },
];

export default function Main() {
  const handleClick = (buttonCategory) => {
    setcurrentActive(buttonCategory);

    const newArr = myProjects.filter((item) => {
      const smallArr = item.category.find(
        (myItem) => myItem === buttonCategory
      );
      return smallArr;
    });

    setArr(newArr);
  };

  const [currentActive, setcurrentActive] = useState("all");

  const [arr, setArr] = useState(myProjects);

  return (
    <div>
      <main>
        <div className="left-main">
          <button
            onClick={() => setArr(myProjects)}
            className={currentActive === "all" ? "active" : ""}
          >
            All Projects
          </button>

          <button
            onClick={() => handleClick("css")}
            className={currentActive === "css" ? "active" : ""}
          >
            HTML & CSS
          </button>

          <button
            onClick={() => handleClick("js")}
            className={currentActive === "js" ? "active" : ""}
          >
            JavaScript
          </button>

          <button
            onClick={() => handleClick("react")}
            className={currentActive === "react" ? "active" : ""}
          >
            React & MUI
          </button>

          <button
            onClick={() => handleClick("node")}
            className={currentActive === "node" ? "active" : ""}
          >
            Node & Express
          </button>
        </div>

        <div className="right-main">
      {/* <AnimatePresence>

    

          {arr.map((card) => (
            <motion.div 
             key={card.id}
            layout
            initial={{transform:"scale(0)"}}
            animate={{transform:"scale(1)"}}
            transition={{type:"spring" , damping:8 , stiffness:50}}
            
            >
              
              <div className="cards">
                <div className="image">
                  <img src={card.imgPath} alt="" />
                </div>

                <div className="content">
                  <h2> {card.projectTitle} </h2>
                  <p className="sub-title">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Deserunt quisquam, dolor aperiam tenetur sunt nostrum atque?
                  </p>

                  <div className="inside-content">
                    <div>
                      <Link
                        style={{
                          color: "white",
                          fontSize: "18px ",
                          padding: "1px",
                        }}
                      >
                        {" "}
                        <IoCode />{" "}
                      </Link>
                      <Link
                        style={{
                          color: "white",
                          fontSize: "18px ",
                          padding: "1px",
                        }}
                      >
                        {" "}
                        <FaGithub />{" "}
                      </Link>
                    </div>

                    <div className="flex">
                      <p> more </p>
                      <FaArrowRight />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          
        
          
          
          ))}


  </AnimatePresence> */}




<AnimatePresence mode="wait">
  {arr.map((card) => (
    <motion.div
      key={card.imgPath} 
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.6, type: "spring" }}
    >
      <div className="cards">
        <div className="image">
          <img src={card.imgPath} alt="" />
        </div>

        <div className="content">
          <h2>{card.projectTitle}</h2>
          <p className="sub-title">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            Deserunt quisquam, dolor aperiam tenetur sunt nostrum atque?
          </p>

          <div className="inside-content">
            <div>
              <Link
                style={{
                  color: "white",
                  fontSize: "18px ",
                  padding: "1px",
                }}
              >
                <IoCode />
              </Link>
              <Link
                style={{
                  color: "white",
                  fontSize: "18px ",
                  padding: "1px",
                }}
              >
                <FaGithub />
              </Link>
            </div>

            <div className="flex">
              <p>more</p>
              <FaArrowRight />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  ))}
</AnimatePresence>



        </div>
      </main>
    </div>
  );
}





import React from 'react'
import "./Hero.css"
import { FaCheck } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io5";
  import { FaGithub } from "react-icons/fa";
  import { BsLinkedin } from "react-icons/bs";
  import { motion } from 'motion/react';


export default function Hero() {
  return (
    <div>


<div className="hero">

<div className="left-section">
  <div className='my-img'>
    <motion.img 
     initial={{transform:"scale(0) "}}
     animate={{transform:"scale(1)"}}
     transition={{duration:1 , type:"spring" , damping:6 , stiffness:100  }}


    
     src="/moustafa-modified.png" alt=""
       
       />
    <span className='check'> <FaCheck /> </span>
  </div>

<motion.h1 
initial={{opacity:0}}
animate={{opacity:1.1}}
transition={{duration:2}}   


className='title'  > Software Designer , founder <br /> and amateur astraunt 
  </motion.h1>

<p className='sub-title desc-hero'> 
  My name is Mostafa, I am passionate about web development and <br /> technology. I enjoy learning new skills 
  and working on creative projects <br />  In my free time, I like sharing ideas and  improving my knowledge every day
  
  
  
   </p>


<div className="icons-hero">


<div>
  <FaTwitter />

</div>

<div>
  <IoLogoInstagram />

</div>

<div>
<FaGithub />

</div>

<div>

<BsLinkedin />
</div>


</div>



</div>


<div className='right-section'>
 
<div className='hero-img'>
  <img src="/public/devAnimation.gif" alt="" />
</div>

</div>




</div>







    </div>
  )
}



import React, { useEffect, useState } from 'react'
import "./Header.css"
import { CiMenuBurger } from "react-icons/ci";
import { Link } from 'react-router-dom';
import { IoMdClose } from "react-icons/io";
import { FaMoon } from "react-icons/fa";
import { IoSunny } from "react-icons/io5";
import { IoMdArrowDropdown } from "react-icons/io";
import { IoMdArrowDropup } from "react-icons/io";



export default function Header() {
 const NavLink = [

   {
     name:"About" , url:"/about",
   },
{
  name:"Article" , url:"/article",
},


{
  name:"Projects" , url:"/projects",
},

{
  name:"Speaking" , url:"/speaking",
},

{
  name:"Contact" , url:"/contact",
},





 ]
 
 
 
  const [showModal , setModal]  =    useState(false)
  const [showArraw , setShowArrow]  =    useState(false)
  const [theme , setTheme] = useState(localStorage.getItem("currentMode")  ?? "dark" );
 
useEffect(()=>{

 if(theme == "light"){
   document.body.classList.remove("dark");

 document.body.classList.add("light");

 } else{
  document.body.classList.add("dark");

 document.body.classList.remove("light");

 }



} , [theme])





  
// useEffect(()=>{
//     const top_arrow = document.querySelector(".top-arrow");


//  window.addEventListener("scroll",()=>{
//   if(window.scrollY > 555){
//     top_arrow.classList.remove("none")
    
//   }else{
//       top_arrow.classList.add("none")
//   }
  
//  })


// },[])



// useEffect(() => {
//   const top_arrow = document.querySelector(".top-arrow");
//   const bottom_arrow = document.querySelector(".bottom_arrow");

//   const handleScroll = () => {
 

//     if (window.scrollY > 555) {
//       top_arrow.classList.remove("none"); // top show
//       bottom_arrow.classList.add("none"); // bottom hide
    

//     } else {
//       top_arrow.classList.add("none"); // top hide
//       bottom_arrow.classList.remove("none") // bottom show
     
//     }
//   };


//   window.addEventListener("scroll", handleScroll);

//   // return () => {
//   //   window.removeEventListener("scroll", handleScroll);
//   // };
// }, []);





















useEffect(() => {
  
 
  const handleScroll = () => {
    

    if (window.scrollY > 300) {
    setShowArrow(true)

    } else {
       setShowArrow(false)
      
    }
  };

  window.addEventListener("scroll", handleScroll);

 
}, []);




  return (
    <div>

<>

<header className='flex'  id='header' >

<div>

</div>


 <span className='show-links'onClick={()=>  setModal(true)  }    > <CiMenuBurger /> </span>



<nav>

<ul className='flex'>
  {NavLink.map((link , index)=> <div key={index}>
    
    

      <li> <a href={link.url}>   {link.name}     </a>  </li>
    
    
    
    </div>
    
         )}
</ul>








</nav>




<button onClick={()=>
  
  
{
  localStorage.setItem("currentMode" ,  theme == "dark" ? "light" : "dark"  )
  
setTheme( localStorage.getItem("currentMode")    )  
  
}

  
  }   className='mood'>
    
    
    {theme == "dark" ?     


     <FaMoon />  : <span className='sun'> <IoSunny /> </span>
  
  
    }
  
  
   </button>



{
  showModal &&  
<div className="fixed">

<nav>

<ul className='flex'>
 
<li className='close'>
  <button  onClick={()=> setModal(false) }> <IoMdClose /> </button>
</li>

<Link to={"/about"}>  <li> About </li>  </Link>
<Link to={"/articles"}>  <li> Articles </li>  </Link>
<Link to={"/projects"}>  <li> Projects </li>  </Link>
<Link to={"/speaking"}>  <li> Speaking </li>  </Link>
<Link to={"/contact"}>  <li> Contact </li>  </Link>





</ul>








</nav>


</div>
}





</header>


                       
 <a style={{opacity:  showArraw ? 1 : 0  }}  href="#header" className='bottom_arrow ' >  <IoMdArrowDropup />  </a>   
  




</>












    </div>
  )
}

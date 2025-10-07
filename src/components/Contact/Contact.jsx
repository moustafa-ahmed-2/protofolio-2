


import React from 'react'
import { IoMail } from "react-icons/io5";
import "./Contact.css"
import { useForm, ValidationError } from '@formspree/react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';


export default function Contact() {

const [state, handleSubmit] = useForm("xanpdyqa");





  return (
    <div style={{display:"flex" , justifyContent:"space-between" , alignItems:"center"}}>


<div className="contact">


<div className='left-contact'>
<h1 className='title-contact   ' >
    <span> <IoMail />  </span>
    Contact Us
</h1>

<p className='sub-title'> Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aliquid, odit! </p>


<div>

<form  onSubmit={handleSubmit}  >

<div className='flex'>
    <h3> Email Address: </h3>
    <input type="email" name='email' />
{/* autocomplete */}
 <ValidationError 
        prefix="Email" 
        field="email"
        errors={state.errors}
      />


</div>
<div className='flex'>
    <h3> Your Message: </h3>
    <textarea name='message'   />
    <ValidationError 
        prefix="Message" 
        field="message"
        errors={state.errors}
      />



</div>

<button

 className='submit' 
 type="submit"
disabled={state.submitting}


> 


{state.submitting ?   'Submitting...' : 'Submit' }


 </button>




{state.succeeded &&  <h1 className='flex'> 
      
   <img  src="./done.png"  height={"80"}  />  <span className='text-contact'>Your Message has been sent successfully </span>   </h1>      }


</form>


</div>




</div>



<div className='right-contact'>

   
</div>




</div>


<div className='animation'>
<h1> 
  
  <img className='img-contact'   src='/public/EmailSent.gif'    />
  
    </h1>



</div>




    </div>
  )
}


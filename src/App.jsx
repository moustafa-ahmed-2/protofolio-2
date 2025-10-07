
import { BrowserRouter } from 'react-router-dom'
import './App.css'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import Main from './components/Main/Main'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'

function App() {

  
  return (
    <>
     
<BrowserRouter>

<div className="container">
<Header/>
<Hero/>
<div className="divider"></div>
<Main/>
<div className="divider"></div>
<Contact />
<div className="divider"></div>
<Footer />

</div>


</BrowserRouter>






    </>
  )
}

export default App

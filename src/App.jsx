import {Routes, Route, Link} from "react-router-dom"
import Home from "./assets/components/Home"
import About from "./assets/components/About"
import Contact from "./assets/components/Contact"
import Gallery from "./assets/components/Gallery"
import Footer from "./assets/components/Footer"
import Explore from "./assets/components/Explore"


function App(){
  return( 
    <>
    <nav>
      <Link to ="/">Home</Link>|{""}
     <Link to ="/about">About</Link>|{""}
     <Link to ="/contact">Contact</Link>|{""}
      <Link to ="/gallery">Gallery</Link>|{""}
      <Link to ="/explore">Explore</Link>
    </nav>
    <Routes>
      <Route path="/"element={<Home/>}/>
      <Route path="/about"element={<About/>}/>
      <Route path="/contact"element={<Contact/>}/>
      <Route path="/gallery"element={<Gallery/>}/>
      <Route path="/explore"element={<Explore/>}/>


    </Routes>
    <Footer/>

    </>
  )
}
export default App;


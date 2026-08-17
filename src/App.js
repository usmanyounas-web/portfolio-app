import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import Home from'./components/Home';
import Experience from './components/Experience';
import Skill from './components/Skill';
import Projects from './components/Projects';
import Contect from './components/Contect';
import Aos, { init } from 'aos';
import "aos/dist/aos.css"
import { useEffect } from 'react';
function App() {
  useEffect(()=>{
    Aos .init();
  },[])
  return (
    <div className="">
      <>
      <Navbar/>
      <div className="container">
        <Home/>
<Experience/> 
<Skill/>
<Projects/>
<Contect/>
      </div>
      </>
    </div>
  );
}

export default App;

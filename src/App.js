import {BrowserRouter} from 'react-router-dom'


import Skills from './components/Skills/skills';
import Navbar from './components/Navbar/navbar';
import Welcome from './components/Welcome/welcome';
import Footer from './components/Footer/footer';
import Contact from './components/Contact/contact';




function App() {
  return (
    <div className="App">
        <BrowserRouter>
          <Navbar/>
          <Welcome/>
          <Skills/>
          <Contact/>
        </BrowserRouter>
        <Footer/>
    </div>
  );
}

export default App;
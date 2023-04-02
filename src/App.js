import logo from './logo.svg';
import './App.css';
import Navbar from './components/navbar';
import Introduction from './components/intro';
import About from './components/about';
import Resume from './components/resume';
import Projects from './components/projects';
import Contact from './components/contact';

function App() {
  return (
    <div className="App">
      <Navbar/>
      <Introduction/>
      <About/>
      <Resume/>
      <Projects/>
      <Contact/>
    </div>
  );
}

export default App;

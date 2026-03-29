import './App.css';
import Navbar from './components/navbar';
import Introduction from './components/intro';
import About from './components/about';
import Resume from './components/resume';
import Portfolio from './components/portfolio';
import Contact from './components/contact';
import Test from './components/test';
import Entry from './components/entry';
import { useEffect } from 'react';

function App() {

  useEffect(() => {

    //Scroll to top on refresh
      window.scrollTo(0, 0)
  })

  return (
    <div className="App">
      <Entry/>
      <Navbar/>
      <Introduction/>
      <About/>
      <Resume/>
      <Test/>
      <Portfolio/>
      <Contact/>
    </div>
  );
}

export default App;

import React, {useState} from 'react'
import './App.css';
import Navbar from './components/Navbar';
import Alert from './components/Alert';
import TextForms from './components/TextForms';
// import About from './components/About.js';
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
// } from "react-router-dom";

function App() {
  const [mode,setMode] = useState('light');
  const [alert,setAlert] = useState(null);
  const showAlert = (message,type)=>{
    setAlert({
      msg : message,
      type : type 
    })
    setTimeout(()=>{
      setAlert(null);
    },1500)
  }
  const toggleMode = ()=>{
    if(mode === 'light')
    {
      setMode('dark')
      document.body.style.backgroundColor = '#042743';
      showAlert("Dark mode enabled","success")
    }
    else
    {
      setMode('light')
      document.body.style.backgroundColor ='white'
      showAlert("Light mode enabled","primary")
    }
  }
  return (
    <div>
    {/* <Router> */}
      <Navbar title = "TextUtils" about="About Us" mode={mode} toggleMode={toggleMode}></Navbar>
      <Alert alert={alert}></Alert>
      <div className="container my-3">
      {/* <Routes> */}
        {/* <Route exact path="/" element={ */}
          <TextForms heading = "Enter the Text to analyze" mode={mode} showAlert={showAlert}></TextForms>
          {/* } />
        <Route exact path="/about" element={<About />} />
      </Routes> */}

      </div>
    {/* </Router>   */}
    </div>
    
  );
}

export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/home";
import Login from "./components/Auth/Login";
import Signup from "./components/Auth/Signup";
import Navbar from "./components/Navbar";
import ProjectForm from "./components/Projects/ProjectForm";
import ProjectList from "./components/Projects/ProjectList";
import "./App.css";



function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-800 dark:text-white">
        <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="/Navbar" element={<Navbar/>} />
        <Route path="/upload" element={<ProjectForm />} />
        <Route path="/upload/:projectId" element={<ProjectForm />} />
        <Route path="/projects" element={<ProjectList />} />  
      </Routes>
      </div>
    </Router>
  );
}

export default App;

{/*}

import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
*/}


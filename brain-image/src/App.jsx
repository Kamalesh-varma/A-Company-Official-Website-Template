import React from 'react'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import Home from './pages/Home'
import About from './pages/About'
import Blog from './pages/Blog'
import Layout from './components/Layout';
import Carrers from './pages/Carrers'
function App(){
  return(
    <Router>
      <div className="app-root">
          <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home/>} />
            <Route path="about" element={<About/>} />
            <Route path="blog" element={<Blog/>} />
            <Route path="carrers" element={<Carrers/>} /> 
          </Route>      
          </Routes>
      </div>
    </Router>
  )

}
export default App
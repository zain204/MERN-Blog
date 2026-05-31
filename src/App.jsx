import {Route,Routes,BrowserRouter} from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Signin from './pages/Signin'
import Dashboard from './pages/Dashboard'
import Signup from './pages/Signup'


function App() {
  

  return (
    <div>
        <BrowserRouter>
          <Routes>
             <Route path='/' element={<Home/>} />
             <Route path='/about' element={<About/>} />
             <Route path='/projects' element={<Projects/>} />
             <Route path='/signin' element={<Signin/>} />
             <Route path='/signup' element={<Signup/>} />
             <Route path='/dashboard' element={<Dashboard/>} />
          </Routes>
        </BrowserRouter>
        </div>
  )
}

export default App

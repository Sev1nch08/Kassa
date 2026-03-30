
import './App.css'
import Analitika from './components/Analitika'
import CreateProducts from'./components/CreateProducts'
import Kassa from './components/Kassa'
import Ombor from './components/Ombor'
import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom'
function App() {


  return (
    <>
    <BrowserRouter>

    <header>
      <NavLink to='kassa'>Kassa</NavLink>
      <NavLink to='/analitika'>Analitika</NavLink>
      <NavLink to='/createProducts'>+Yangi tovarlar</NavLink>
      <NavLink to='/ombor'>Ombor</NavLink>
    </header>
    <Routes>
     <Route path='/' element={<Navigate to="/kassa"/>}></Route>
     <Route path='/analitika' element={<Analitika/>}></Route>
     <Route path='/createProducts' element={<CreateProducts/>}></Route>
     <Route path='/kassa' element={<Kassa/>}></Route>
     <Route path='/ombor' element={<Ombor/>}></Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App

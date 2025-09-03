import { Route, Routes } from 'react-router'
import './App.css'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails'

function App() { 

 

  return (
    <>  
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/product/:name' element={<ProductDetails/>} />
    </Routes> 
    </>
  )
}

export default App

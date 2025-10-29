
import './App.css'
import { Route, Routes } from 'react-router-dom'
import MainLayout from './Layout/MainLayout'
import HomePage from './Pages/HomePage'
import AiGeneratedPage from './Pages/AIResponse';




function App() {
 

  return (
     <Routes>
      <Route path="/" element={<MainLayout/>} >
         <Route index element={<HomePage/>}/>
         <Route path="/ai-generated" element={<AiGeneratedPage/>}/>
          
      </Route>
     </Routes>
  )
}

export default App

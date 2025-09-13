import './App.css'
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import Home from "./pages/Home.jsx";

function App() {

  return (
    <div id="wrapper">
        <BrowserRouter>
            <Routes>
            <Route path='/' element={<Home />} />
            </Routes>
        </BrowserRouter>
    </div>
  )
}

export default App

import { Routes, Route} from 'react-router-dom';

import Profile from '../pages/Profile';
import About from '../pages/About';
import Home from '../pages/Home';
import Proyectos from '../pages/Proyectos';


export default function AppRouter() {
 return (
 <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/profile" element={<Profile />} />
    <Route path="/about" element={<About />} />
    <Route path="/proyectos" element={<Proyectos />} />
   
 </Routes>
 );
}
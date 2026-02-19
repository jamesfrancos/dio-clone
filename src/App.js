import './App.css';
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Home from './pages/Home';
import Login from './pages/login';
import Sign from './pages/sign';
import UserMenu from './pages/userMenu';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />}/>
        <Route path='/sign' element={<Sign />} />
        <Route path='/menu' element={<UserMenu />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

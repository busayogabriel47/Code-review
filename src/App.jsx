
{/*Please always remove all the import that you are not using*/}

import {  Routes, Route} from 'react-router-dom'; 
import Home from './component/Home.jsx'
import Footer from './component/Footer.jsx'
import Navbar from './component/NavBar.jsx'
import './App.css'
import Signup from './component/Signup/Signup.jsx';

function App() {


  return ( 
        <>{/* React Fragment*/}
                <Navbar/>
            {/* Note how i move the Navbar and Footer outside of the Routes*/}
                <Routes>
                    <Route path='/' element={<Home/>}/>
                    {/* Notice how i implemented rout for Signup, do same for signin and other component you wish to add in the future*/}
                    <Route path='/signup' element={<Signup/>}/>
                </Routes>

                <Footer/>
        </>
        
      
  );
}

export default App

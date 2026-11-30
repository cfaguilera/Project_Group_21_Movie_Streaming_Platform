import './App.css';
import HomePage from  './pages/homePage.jsx';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import WebPlayer from './pages/webPlayer.jsx';
import SignUp from './pages/signup.jsx';
import SignIn from './pages/signin.jsx';
import Catalog from './pages/catalog.jsx';
import Search from './pages/search.jsx';
import Questionnaire from './pages/questionaaire.jsx';
import AddReview from './pages/addreview.jsx';

function App() {

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path="/watch/:mov" element={<WebPlayer/>}/>
        <Route path='/signup' element={<SignUp/>}/>
        <Route path='/signin' element={<SignIn/>}/>
        <Route path='/catalog' element={<Catalog/>}/>
        <Route path='/search' element={<Search/>}/>
        <Route path='/questionaaire' element={<Questionnaire/>}/>
        <Route path='/addreview' element={<AddReview/>}/>

      </Routes>
    </BrowserRouter>
      </>
  )
}

export default App;


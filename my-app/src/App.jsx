
import{Routes,Route} from 'react-router-dom'
import MainPage from './pages/MainPage';
import DetailsPage from './pages/DetailsPage';
function App() {
  

  return (
    <>
    <Routes>
      <Route path='/' element={<MainPage />} />
      <Route path='/detils/:id' element={<DetailsPage/>} />  
    </Routes>
    </>
  )
}

export default App

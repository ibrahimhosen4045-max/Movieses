
import './App.css'
import Navber from './conponent/Navber'
import Hero from './conponent/Hero'
import MovieGallary from './conponent/MovieGallary'
import { Toaster } from 'react-hot-toast'
import Topratate from './conponent/Topratate'
import Footer from './conponent/Footer'


function App() {
  

  return (
    <>
      <Navber></Navber>
      <Hero></Hero>
      
        <MovieGallary></MovieGallary>
        <Toaster position='top-right'/>
        <Topratate></Topratate>
        <Footer></Footer>
      
    </>
  )
}

export default App

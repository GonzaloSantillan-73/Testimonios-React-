import './App.css'
import Testimonios from './componentes/Testimonios'

function App() {
  return (
    <div className='principal'>
      <Testimonios
      titulo="Gato"
      imagen="foto.jpg" />
      <Testimonios
      titulo="house"
      imagen="house.jpeg" />
    </div>
  )
}

export default App

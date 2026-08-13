import Nav from '../components/Nav'
import guitarra from '../assets/guitarra.png'

export default function Home() {
  return (
    <>
      <Nav />
      <p>Ola, esse e um projeto de teste</p>
      <img src={guitarra} alt="Imagem de teste" width="200" />
    </>
  )
}

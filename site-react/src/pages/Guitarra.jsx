import Nav from '../components/Nav'
import guitarra from '../assets/guitarra.png'

export default function Guitarra() {
  return (
    <>
      <Nav />
      <section className="venda">
        <span className="badge">🔥 OFERTA RELÂMPAGO 🔥</span>
        <h1>A GUITARRA QUE VAI MUDAR SUA VIDA MUSICAL!</h1>
        <p className="subtitulo">
          Telecaster Premium Off-White — Som, estilo e presença de palco em um instrumento só.
        </p>

        <img className="foto-guitarra" src={guitarra} alt="Guitarra Telecaster à venda" />

        <div className="precos">
          <span className="de">De R$ 6.999,00</span>
          <span className="por">R$ 3.499,00</span>
        </div>

        <ul className="vantagens">
          <li>🎸 Captadores de alta fidelidade — tom quente e potente em qualquer estilo</li>
          <li>✨ Acabamento premium com hardware banhado a ouro</li>
          <li>🪵 Braço em madeira nobre, afinação perfeita nota após nota</li>
          <li>🚚 Frete grátis para todo o Brasil</li>
          <li>🔒 Garantia de 2 anos e 7 dias para devolução sem burocracia</li>
        </ul>

        <a className="cta" href="#">QUERO ESSA GUITARRA AGORA</a>
        <p className="urgencia">
          ⚡ Restam apenas 2 unidades neste modelo — a oferta pode acabar a qualquer momento!
        </p>

        <p className="depoimento">
          "Comprei sem pensar duas vezes e foi a melhor decisão musical da minha vida.
          O som é simplesmente absurdo!" — Cliente satisfeito
        </p>
      </section>
    </>
  )
}

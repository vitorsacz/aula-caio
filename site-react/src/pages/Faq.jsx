import { Link } from 'react-router-dom'
import Nav from '../components/Nav'

const perguntas = [
  {
    q: 'Qual o prazo de entrega?',
    a: 'O envio é feito em até 24h após a confirmação do pagamento, com frete grátis para todo o Brasil. Prazo médio de entrega: 5 a 10 dias úteis.',
    open: true,
  },
  {
    q: 'A guitarra vem com garantia?',
    a: 'Sim! São 2 anos de garantia contra defeitos de fabricação, além de 7 dias para troca ou devolução sem burocracia.',
  },
  {
    q: 'Serve para iniciantes ou só para profissionais?',
    a: 'As duas coisas! O braço fino e a afinação estável facilitam a vida de quem está começando, enquanto os captadores de alta fidelidade entregam o tom que os profissionais exigem.',
  },
  {
    q: 'Posso parcelar o pagamento?',
    a: 'Sim, parcelamos em até 12x no cartão de crédito, sem juros nas primeiras 6 parcelas.',
  },
  {
    q: 'A guitarra vem com case ou capa?',
    a: 'Sim, toda guitarra é enviada com capa acolchoada de proteção, sem custo adicional.',
  },
  {
    q: 'Preciso de amplificador para tocar?',
    a: 'Como é uma guitarra elétrica, o som ideal só sai com um amplificador. Mas ela também pode ser tocada "seca" para treino silencioso.',
  },
  {
    q: 'Como faço a manutenção do instrumento?',
    a: 'Recomendamos trocar as cordas a cada 2-3 meses e fazer uma regulagem anual com um luthier de confiança para manter a afinação e a ação das cordas perfeitas.',
  },
  {
    q: 'E se eu me arrepender da compra?',
    a: 'Sem problemas! Você tem 7 dias corridos após o recebimento para solicitar a devolução, com reembolso total.',
  },
]

export default function Faq() {
  return (
    <>
      <Nav />
      <section className="faq">
        <h1>Perguntas Frequentes</h1>
        <p className="subtitulo">
          Tudo o que você precisa saber antes de garantir a sua Telecaster Premium.
        </p>

        {perguntas.map((item) => (
          <details key={item.q} open={item.open}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}

        <Link className="cta cta-final" to="/guitarra">
          AINDA COM DÚVIDAS? VEJA A OFERTA
        </Link>
      </section>
    </>
  )
}

import Nav from '../components/Nav'

const stack = [
  {
    nome: 'React',
    descricao:
      'Biblioteca JavaScript para construir interfaces em componentes reutilizáveis. Cada página deste site (Home, FAQ, Guitarra...) é um componente React independente.',
  },
  {
    nome: 'Vite',
    descricao:
      'Ferramenta de build usada para criar e rodar o projeto. Oferece um servidor de desenvolvimento muito rápido com Hot Module Replacement (atualiza a tela sem recarregar a página).',
  },
  {
    nome: 'React Router',
    descricao:
      'Biblioteca responsável pela navegação entre as páginas (/home, /faq, /guitarra...) sem recarregar o navegador — a chamada Single Page Application (SPA).',
  },
  {
    nome: 'JSX',
    descricao:
      'Sintaxe que mistura HTML com JavaScript, usada para descrever a interface de cada componente de forma declarativa.',
  },
  {
    nome: 'Hooks',
    descricao:
      'Funções como useEffect e useState controlam comportamento e estado dos componentes — por exemplo, o useEffect que faz a tela de entrada redirecionar para a Home após alguns segundos.',
  },
]

export default function Tecnologia() {
  return (
    <>
      <Nav />
      <section className="faq">
        <h1>A Tecnologia por Trás do Site</h1>
        <p className="subtitulo">
          Este site foi construído com React, uma das bibliotecas mais usadas do mundo para
          criar interfaces web modernas.
        </p>

        <details open>
          <summary>O que é o React?</summary>
          <p>
            React é uma biblioteca JavaScript criada pelo Facebook (hoje Meta) para construir
            interfaces de usuário. Em vez de escrever páginas HTML separadas, você monta a tela
            a partir de componentes — pequenos blocos reutilizáveis de código, como o menu de
            navegação ou a lista de perguntas do FAQ.
          </p>
        </details>

        <details>
          <summary>Por que usamos React neste projeto?</summary>
          <p>
            Como o site tem várias páginas com o mesmo menu e o mesmo visual (fonte, cores,
            animações), o React permite reaproveitar esse código em um único componente
            (<code>Nav.jsx</code>) em vez de repetir o HTML em cada arquivo, além de facilitar simular um
            deploy real, como o da Vercel.
          </p>
        </details>

        {stack.map((item) => (
          <details key={item.nome}>
            <summary>{item.nome}</summary>
            <p>{item.descricao}</p>
          </details>
        ))}

        <details>
          <summary>Como o projeto está organizado?</summary>
          <p>
            Cada página vive em <code>src/pages</code> (Home, Caio, Vitor, Apartdado, Guitarra,
            FAQ e esta própria página de Tecnologia), o menu compartilhado fica em{' '}
            <code>src/components/Nav.jsx</code>, e as rotas são definidas em{' '}
            <code>src/App.jsx</code> usando o React Router.
          </p>
        </details>
      </section>
    </>
  )
}

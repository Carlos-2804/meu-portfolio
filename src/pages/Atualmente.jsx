import styles from './Pagina.module.css';

function Atualmente() {
  return (
    <div className={styles.container}>
      <div className={styles.cabecalho}>
        <h1>Eu Atualmente</h1>
        <p>Meus estudos, rotina e interesses no momento.</p>
      </div>
      <div className={styles.textoSimples}>
        <p>
          Ultimamente, estou bastante focado nos meus estudos em geral, aprendendo tecnologias
          modernas como React, JavaScript, HTML e CSS. No meu tempo livre, gosto de jogar com os meus amigos, ver videos sobre assuntos que realmente me interessam, sobre tecnologia, programação e desenvolvimento de software. Além disso, estou sempre buscando novos desafios e oportunidades para crescer como desenvolvedor e expandir meus conhecimentos na área de tecnologia. Pretendo atua na area de Inteligência Artificial, Desenvolvimento de Software e Desenvolvimento Web, claro, sempre buscando aprender e me aprimorar para me tornar um profissional cada vez mais completo e capacitado, pois ainda tenho minhas dificuldades, coisas que me impedem de avançar, mas estou sempre buscando superar esses obstáculos e me tornar um desenvolvedor cada vez melhor.
        </p>
      </div>
    </div>
  );
}

export default Atualmente;
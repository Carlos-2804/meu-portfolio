import styles from './Pagina.module.css';

function Futuro() {
  return (
    <div className={styles.container}>
      <div className={styles.cabecalho}>
        <h1>Como Vai Ser Minha Vida no Futuro</h1>
        <p>Meus objetivos pessoais e profissionais para os próximos anos.</p>
      </div>
      <div className={styles.textoSimples}>
        <p>
          Nos próximos anos, pretendo concluir minha formação, atuar como desenvolvedor(a) de
          software e conquistar minha independência financeira. Também tenho o objetivo de viajar,
          conhecer novas culturas e continuar evoluindo tanto pessoal quanto profissionalmente.
        </p>
      </div>
    </div>
  );
}

export default Futuro;
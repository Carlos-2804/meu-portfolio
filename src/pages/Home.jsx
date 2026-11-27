import styles from './Pagina.module.css';

function Home() {
  return (
    <div className={styles.container}>
      <div className={styles.cabecalho}>
        <h1>Minha História</h1>
        <p>Um pouco sobre de onde vim e minha trajetória até aqui.</p>
      </div>
      <div className={styles.textoSimples}>
        <p>
          Olá! Meu nome é Carlos Eduardo. Nasci em 28 de Abril de 2008 e cresci em Belém do Pará, onde desenvolvi desde cedo
          curiosidade por tecnologia e aprendizado contínuo. Durante minha infância e adolescência,
          sempre adorei jogar video games e saber o que acontecia por trás das coisas, o que me motivou a ingressar na área
          de desenvolvimento e construir esta aplicação.
        </p>
      </div>
    </div>
  );
}

export default Home;
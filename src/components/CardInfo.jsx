import styles from './CardInfo.module.css';

function CardInfo({ imagem, titulo, categoria, descricao }) {
  return (
    <div className={styles.card}>
      <img src={imagem} alt={titulo} className={styles.imagem} />
      <span className={styles.categoria}>{categoria}</span>
      <h3 className={styles.titulo}>{titulo}</h3>
      <p className={styles.descricao}>{descricao}</p>
    </div>
  );
}

export default CardInfo;
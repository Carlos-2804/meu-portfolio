import CardInfo from '../components/CardInfo';
import styles from './Pagina.module.css';
import foto1 from '../assets/foto1.jpg';
import foto2 from '../assets/foto2.jpg';
import foto3 from '../assets/foto3.jpg';

function Familia() {
  return (
    <div className={styles.container}>
      <div className={styles.cabecalho}>
        <h1>Minha Família</h1>
        <p>As pessoas mais importantes da minha vida.</p>
      </div>

      <div className={styles.gradeCards}>
        <CardInfo
          imagem={foto1}
          categoria="Parente"
          titulo="Meu Pai"
          descricao="Sempre me apoia em todas as minhas escolhas e estudos."
        />
        <CardInfo
          imagem={foto2}
          categoria="Parente"
          titulo="Minha Mãe"
          descricao="Companheira de todos os momentos e grande fonte de apoio."
        />
        <CardInfo
          imagem={foto3}
          categoria="Parente"
          titulo="Minha Irmã"
          descricao="A melhor irmã de todos os tempos, muito inteligente e humilde."
        />
      </div>
    </div>
  );
}

export default Familia;
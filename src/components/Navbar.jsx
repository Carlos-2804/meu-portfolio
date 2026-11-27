import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>Sobre Mim</div>
      <ul className={styles.links}>
        <li><Link to="/">Minha História</Link></li>
        <li><Link to="/atualmente">Eu Atualmente</Link></li>
        <li><Link to="/futuro">Futuro</Link></li>
        <li><Link to="/familia">Minha Família</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
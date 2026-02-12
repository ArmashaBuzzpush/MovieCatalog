import styles from './Header.module.css';
import { Link } from 'react-router-dom';
import cinemaSearch from '../../assets/кинопоиск.svg';

const Header = () => {
    return (
        <div className={styles.header}>
            <nav className={styles.nav}>
                <ul>
                    <img src={cinemaSearch} alt='cinema search logo' />
                </ul>
                <ul>
                    <Link to='/main' className={styles.p}>Главная</Link>
                </ul>
                <ul>
                    <Link to='/contact' className={styles.p}>Контакты</Link>
                </ul>
            </nav>
        </div>
    );
};

export default Header;
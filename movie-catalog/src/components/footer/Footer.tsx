import styles from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <p>© 2003 — 2026, Кинопоиск 18+</p>
            <div className={styles.linksContainer}>
                <a href="#">
                    <p>Телепрограмма</p>
                </a>
                <a href="#">
                    <p>Музыка</p>
                </a>
                <a href="#">
                    <p>Афиша</p>
                </a>
                <a href="#">
                    <p>Книги</p>
                </a>
            </div>
            <p>Проект компании <a href='https://yandex.ru/all' style={{ textDecoration: "none", color: "gray" }}>Яндекс</a></p>
        </footer>
    );
};

export default Footer;
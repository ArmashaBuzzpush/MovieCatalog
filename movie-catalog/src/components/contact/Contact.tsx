import styles from './Contact.module.css';
import { RiVkFill } from "react-icons/ri";
import { FaTelegramPlane } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";

const Contact = () => {
    return (
        <div className={styles.contactContainer}>
            <div className={styles.iconsContainer}>
                <RiVkFill />
                <FaTelegramPlane />
                <FaYoutube />
                <FaTiktok />
            </div>
            <div className={styles.textContainer}>
                <p>Вакансии</p>
                <p>Реклама</p>
                <p>Соглашение</p>
                <p>Правила рекомендаций</p>
                <p>Справка</p>
                <p>Блог</p>
                <p>Кинопоиск PRO</p>
                <p>Предложения</p>
                <p>Все фильмы</p>
                <p>Все сериалы</p>
            </div>
        </div>
    );
};

export default Contact;
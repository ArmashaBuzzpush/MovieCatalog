import styles from './Main.module.css';
import sorrentino from '../../assets/Sorrentino.webp';
import shelter from '../../assets/shelter.webp';
import zootopia from '../../assets/zootopia.webp';

const Main = () => {
    const imgList = [
        { src: sorrentino, alt: 'Соррентино', children: 'Что смотреть дома: Итальянский Соррентино', id: 1 },
        { src: shelter, alt: 'Убежище', children: 'Что смотреть в кино: Убежище', id: 2 },
        { src: zootopia, alt: 'Зверополис', children: 'Что смотреть дома? Зверополис-2', id: 3 }
    ];

    return (
        <div className={styles.container}>
            <main className={styles.main}>
                <div className={styles.textContainer}>
                    <h1>Выбор редакции</h1>
                    <p style={{ fontSize: "23px" }}>Все материалы</p>
                </div>
                <div className={styles.imgContainer}>
                    {imgList.map(img => (
                        <div key={img.id} className={styles.card}>
                            <img src={img.src} alt={img.alt} className={styles.img} />
                            <h4>{img.children}</h4>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default Main;
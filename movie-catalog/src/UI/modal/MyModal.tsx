import styles from './MyModal.module.css';
import type { IModalProps } from '../../interface/IModalProps';

const MyModal = ({ children, visible, setVisible }: IModalProps) => {
    const rootClasses = [styles.modal];
    if (visible) {
        rootClasses.push(styles.active);
    }
    return (
        <div className={rootClasses.join(" ")} onClick={() => setVisible(false)}>
            <div className={styles.container} onClick={e => e.stopPropagation()}>{children}</div>
        </div>
    );
};

export default MyModal;
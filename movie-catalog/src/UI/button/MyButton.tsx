import type { IButtonProps } from '../../interface/IButtonProps';
import styles from './MyButton.module.css';

const MyButton = ({ children, type, onClick }: IButtonProps) => {
    return <button type={type} onClick={onClick} className={styles.btn}>{children}</button>
};

export default MyButton;
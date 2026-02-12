import styles from './MyInput.module.css';
import type { IInputProps } from '../../interface/IInputProps';

const MyInput = ({ name, onChange, placeholder, type, value }: IInputProps) => {
    return <input
        placeholder={placeholder}
        onChange={onChange}
        name={name}
        value={value}
        className={styles.input}
        type={type} />
};

export default MyInput;
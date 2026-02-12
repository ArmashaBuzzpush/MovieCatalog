export interface IButtonProps {
    children: string;
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    type: 'button' | 'submit' | 'reset';
}
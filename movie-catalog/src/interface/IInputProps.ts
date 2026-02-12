export interface IInputProps {
    placeholder?: string,
    name: string,
    value: string,
    type: string,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
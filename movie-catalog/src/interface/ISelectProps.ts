export interface ISelectProps {
    defaultOption: string;
    value: string;
    options: Array<{ value: string, name: string }>;
    onChange: (value: string) => void;
}
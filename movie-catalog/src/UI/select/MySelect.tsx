import type { ChangeEvent } from "react";
import type { ISelectProps } from "../../interface/ISelectProps";

const MySelect = ({ defaultOption, value, options, onChange }: ISelectProps) => {
    return (
        <select value={value} onChange={(e: ChangeEvent<HTMLSelectElement>) => onChange(e.target.value)}>
            <option value="" disabled>{defaultOption}</option>
            {
                options.map(option => (
                    <option key={option.name} value={option.value}>{option.name}</option>
                ))
            }
        </select>
    );
};

export default MySelect;
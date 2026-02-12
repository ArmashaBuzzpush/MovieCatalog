import type { IComment } from "./IComment";

export interface ICommentProps {
    comment: IComment;
    onDelete: (id: string) => void;
    onEdit: (comment: IComment) => void;
    isEdit: boolean;
    onEditChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    editValue: string;
    onUpdate: (id: string, text: string) => void;
    onCancel: () => void;
}
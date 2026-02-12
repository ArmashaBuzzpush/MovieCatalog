import type { IComment } from "./IComment";

export interface ICommentsProps {
    comments: IComment[];
    movieId: string;
    onDeleteComment: (id: string) => void;
    onEditComment: (comment: IComment) => void;
    onAddComment: (movieId: string, text: string) => void;
    onCancel: () => void;
    onEditChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onUpdateComment: (id: string, text: string) => void;
    editingCommentId: string | null;
    editValue: string;
}
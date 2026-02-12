import type { IComment } from "./IComment";
import type { IMovies } from "./IMovies";

export interface IMovieProps {
    movies: IMovies,
    onDelete: (id: string) => void;
    onEdit: (movie: IMovies) => void;
    editValue: { title: string, body: string };
    isEdit?: boolean;
    onEditChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onCancel: () => void;
    onUpdate: (id: string) => void;

    comments: IComment[];
    onAddComment: (id: string, text: string) => void;
    onDeleteComment: (id: string) => void;
    editCommentValue: string;
    editingCommentId: string | null;
    onEditCommentChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onUpdateComment: (id: string, text: string) => void;
    onCommentEditCancel: () => void;
    onEditComment: (comment: IComment) => void;
};
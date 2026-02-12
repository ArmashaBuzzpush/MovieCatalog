import type { ICommentsProps } from '../../interface/ICommentsProps';
import MyButton from '../../UI/button/MyButton';
import MyInput from '../../UI/input/MyInput';
import styles from './Comments.module.css';
import Comment from './comment/Comment';
import { useState, type FormEvent } from 'react';

const Comments = ({
    comments,
    movieId,
    onDeleteComment,
    onEditComment,
    onAddComment,
    onCancel,
    onEditChange,
    onUpdateComment,
    editingCommentId,
    editValue
}: ICommentsProps) => {
    const movieComments = comments.filter(comment => comment.movieId === movieId);

    const [newCommentText, setNewCommentText] = useState<string>("");

    const handleAddComment = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (newCommentText.trim() !== "") {
            onAddComment(movieId, newCommentText);
            setNewCommentText("");
        }
    };

    return (
        <div className={styles.container}>
            <h3 className={styles.title}>Комментарии</h3>
            <form onSubmit={handleAddComment}>
                <MyInput
                    type='text'
                    name='text'
                    value={newCommentText}
                    onChange={e => setNewCommentText(e.target.value)}
                    placeholder='Добавить комментарий'
                />
                <MyButton type='submit' children='Отправить' />
            </form>
            {movieComments.length === 0 ? (
                <p style={{ padding: "10px" }}>
                    <i>Комментариев пока нет</i>
                </p>
            ) : (
                <div>
                    {movieComments.map(com => (
                        <Comment
                            comment={com}
                            onDelete={onDeleteComment}
                            onEdit={onEditComment}
                            key={com.id}
                            onCancel={onCancel}
                            onEditChange={onEditChange}
                            onUpdate={onUpdateComment}
                            isEdit={editingCommentId === com.id}
                            editValue={editValue}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Comments;
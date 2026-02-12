import type { IMovieProps } from "../../interface/IMovieProps";
import MyButton from "../../UI/button/MyButton";
import MyInput from "../../UI/input/MyInput";
import Comments from "../comments/Comments";

const Movies = ({
    movies,
    onDelete,
    onEdit,
    editValue,
    isEdit,
    onEditChange,
    onCancel,
    onUpdate,
    comments,
    onAddComment,
    onCommentEditCancel,
    onDeleteComment,
    onEditComment,
    onEditCommentChange,
    onUpdateComment,
    editCommentValue,
    editingCommentId,

}: IMovieProps) => {
    if (isEdit) {
        return (
            <div>
                <h3 style={{ textAlign: "center", marginBottom: "10px" }}>Редактировать фильм</h3>
                <MyInput
                    name="title"
                    onChange={onEditChange}
                    type="text"
                    value={editValue.title}
                />
                <MyInput
                    name="body"
                    type="text"
                    value={editValue.body}
                    onChange={onEditChange}
                />
                <MyButton type="button" children="Сохранить" onClick={() => onUpdate(movies.id)} />
                <MyButton type="button" children="Отмена" onClick={onCancel} />
            </div>
        );
    };

    return (
        <>
            <div className="movies" key={movies.id}>
                <h2>{movies.title}</h2>
                <p>{movies.body}</p>
            </div>
            <div>
                <MyButton
                    type="button"
                    children="Удалить"
                    onClick={() => onDelete(movies.id)}
                />
                <MyButton
                    type="button"
                    children="Редактировать"
                    onClick={() => onEdit(movies)}
                />
            </div>
            <Comments
                comments={comments}
                editValue={editCommentValue}
                editingCommentId={editingCommentId}
                onAddComment={onAddComment}
                onCancel={onCommentEditCancel}
                onDeleteComment={onDeleteComment}
                onEditChange={onEditCommentChange}
                onEditComment={onEditComment}
                onUpdateComment={onUpdateComment}
                movieId={movies.id}
            />
        </>
    );
};

export default Movies;
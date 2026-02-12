import { MovieAPIService } from "../../components/api/endpoints/movie.api";
import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import type { IMovies } from "../../interface/IMovies";
import Movies from "../../components/movies/Movies";
import type { IComment } from "../../interface/IComment";
import { CommentAPIService } from "../../components/api/endpoints/comments.api";
import MyInput from "../../UI/input/MyInput";
import MySelect from "../../UI/select/MySelect";
import MyButton from "../../UI/button/MyButton";
import MyModal from "../../UI/modal/MyModal";
import { useSortedMovies } from "../../hooks/useSortedMovies";

const Data = () => {
    const [movies, setMovies] = useState<IMovies[]>([]);
    const [editingMovieId, setEditingMovieId] = useState<string | null>(null);
    const [comments, setComments] = useState<IComment[]>([]);
    const [commentValue, setCommentValue] = useState<string>("");
    const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [selected, setSelected] = useState<string>("");
    const [modal, setModal] = useState<boolean>(false);
    const sorted = useSortedMovies(movies, selected);
    const [editValue, setEditValue] = useState({
        title: "",
        body: ""
    });
    const [change, setChange] = useState({
        title: "",
        body: ""
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const movieResponse = await MovieAPIService.getAllMovies();
                const commentResponse = await CommentAPIService.getAllComments();

                if (movieResponse) {
                    const data = Object.keys(movieResponse).map(value => {
                        return {
                            id: value,
                            ...movieResponse[value]
                        };
                    });

                    setMovies(data);
                } else {
                    setMovies([]);
                }

                if (commentResponse) {
                    const data = Object.keys(commentResponse).map(value => {
                        return {
                            id: value,
                            ...commentResponse[value]
                        };
                    });
                    setComments(data);
                } else {
                    setComments([]);
                }
            } catch (error) {
                console.error("Error when getting data:", error);
            }
        }

        fetchData();
    }, []);

    const onDeleteMovie = async (id: string) => {
        try {
            await MovieAPIService.deleteMovie(id);
            setMovies(
                movies.filter(movie => {
                    return movie.id !== id;
                }),
            );
        } catch (error) {
            console.error("Error when deleting movie:", error);
        }
    };

    const startEdit = (movie: IMovies) => {
        setEditingMovieId(movie.id);
        setEditValue({ title: movie.title, body: movie.body });
    };

    const onEditChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setEditValue(prev => {
            return {
                ...prev,
                [name]: value,
            };
        });
    };

    const onUpdateMovie = async (id: string) => {
        try {
            const updateData = {
                title: editValue.title,
                body: editValue.body,
            }
            await MovieAPIService.updateMovie(id, updateData);
            setMovies(
                movies.map(movie => {
                    return movie.id === id
                        ? { ...movie, title: editValue.title, body: editValue.body }
                        : movie;
                }),
            );
            setEditingMovieId(null);
        } catch (error) {
            console.error("Error when updating movie:", error);
        }
    };

    const onCancelEdit = () => {
        setEditingMovieId(null);
    };

    const onAddComment = async (movieId: string, text: string) => {
        const commentData = {
            text: text,
            movieId: movieId
        };

        const commentId = await CommentAPIService.createComment(commentData);

        const newComment: IComment = {
            id: commentId,
            text: text,
            movieId: movieId
        }

        setComments([...comments, newComment]);
    };

    const onCommentEditCancel = () => {
        setEditingCommentId(null);
        setCommentValue("");
    };

    const onDeleteComment = async (id: string) => {
        try {
            await CommentAPIService.deleteComment(id);
            setComments(
                comments.filter(comment => {
                    comment.id !== id;
                }),
            );
        } catch (error) {
            console.error("Error when deleting comment", error);
        }
    };

    const onEditComment = (comment: IComment) => {
        setEditingCommentId(comment.id);
        setCommentValue(comment.text);
    };

    const onEditCommentChange = (e: ChangeEvent<HTMLInputElement>) => {
        setCommentValue(e.target.value);
    };

    const onUpdateComment = async (id: string, text: string) => {
        try {
            const comment = comments.find(com => com.id === id);
            if (!comment) {
                throw new Error("Comment not found");
            }

            const commentData = {
                movieId: comment.movieId,
                text: text
            };

            await CommentAPIService.updateComment(id, commentData);

            setComments(
                comments.map(comment => {
                    return comment.id === id ? { ...comment, text: text } : comment;
                }),
            );
            setEditingCommentId(null);
            setCommentValue("");
        } catch (error) {
            console.error("Error when updating comment", error);
        }
    };

    const sortMovies = (sort: string) => {
        setSelected(sort);
    };

    const onChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setChange(prev => {
            return {
                ...prev,
                [name]: value
            };
        });
    };

    const addNewMovie = async (e: FormEvent<HTMLFormElement>) => {
        try {
            e.preventDefault();
            const movieData = {
                body: change.body,
                title: change.title
            };

            const movieId = await MovieAPIService.createMovie(movieData);

            const newMovie: IMovies = {
                id: movieId,
                title: change.title,
                body: change.body
            };

            setMovies([...movies, newMovie]);

            setChange({
                title: "",
                body: ""
            });

            setModal(!modal);
        } catch (error) {
            console.error("Error when creating movie:", error);
        }
    };

    const searchMovies = () => {
        if (searchQuery.trim() === "") {
            return sorted;
        }

        const query = searchQuery.toLowerCase();

        const filtered = sorted.filter(movie => {
            const title = movie.title.toLowerCase().includes(query);
            const body = movie.body.toLowerCase().includes(query);

            return title || body;
        });

        return filtered;
    };

    const filteredMovies = useMemo(() => searchMovies(), [searchMovies]);

    return (
        <>
            <MyButton
                children="Создать фильм"
                type="button"
                onClick={() => setModal(!modal)}
            />
            <MyModal setVisible={setModal} visible={modal}>
                <h2 style={{ textAlign: "center" }}>Создать фильм</h2>
                <form onSubmit={addNewMovie}>
                    <MyInput
                        name="title"
                        type="text"
                        placeholder="Введите заголовок"
                        value={change.title}
                        onChange={onChange}
                    />
                    <MyInput
                        name="body"
                        type="text"
                        placeholder="Введите описание"
                        value={change.body}
                        onChange={onChange}
                    />
                    <MyButton type="submit" children="Отправить" />
                </form>
            </MyModal>

            <h2>Фильмы</h2>
            <div>
                <MyInput
                    name="search"
                    type="text"
                    value={searchQuery}
                    placeholder="Поиск"
                    onChange={(e: ChangeEvent<HTMLInputElement>) =>
                        setSearchQuery(e.target.value)
                    }
                />
                <MySelect
                    defaultOption="Сортировка по..."
                    onChange={sortMovies}
                    options={[
                        { name: "Сортировка по названию", value: "title" },
                        { name: "Сортировка по описанию", value: "body" }
                    ]}
                    value={selected}
                />
            </div>
            {filteredMovies.length === 0 ? (
                <div>Фильмов не обнаружено</div>
            ) : (
                filteredMovies.map((movie, index) => (
                    <Movies
                        onDelete={onDeleteMovie}
                        onEdit={startEdit}
                        movies={movie}
                        key={index}
                        editValue={editValue}
                        onEditChange={onEditChange}
                        isEdit={editingMovieId === movie.id}
                        onUpdate={onUpdateMovie}
                        onCancel={onCancelEdit}
                        comments={comments}
                        editCommentValue={commentValue}
                        editingCommentId={editingCommentId}
                        onAddComment={onAddComment}
                        onCommentEditCancel={onCommentEditCancel}
                        onDeleteComment={onDeleteComment}
                        onEditComment={onEditComment}
                        onEditCommentChange={onEditCommentChange}
                        onUpdateComment={onUpdateComment}
                    />
                ))
            )}
        </>
    );
};

export default Data;
import {useEffect, useState} from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';

type Comment = {
    id: number;
    content: string;
    createdAt: string;
    user:{
        id: number;
        name: string;
        username: string;
        profileImageUrl: string | null;
    }
};

function Feed() {

    const navigate = useNavigate();
    const [comments, setComments] = useState<Comment[]>([]);
    const [content, setContent] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);

    async function loadComments() {
        try {
            setLoading(true);
            const response = await api.get('/feed');
            setComments(response.data.data);
        } catch (error: any) {
           if (error.response?.status === 401 || error.response?.status === 403) {
                localStorage.removeItem("access_token");
                navigate("/login");
                return;
            }
            setMessage(error.response?.data?.message || "Error al cargar comentarios");
        }finally {
            setLoading(false);
        }
    }

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setMessage("");

        if (!content.trim()) {
        setMessage("El comentario no puede estar vacío");
        return;
        }

        try {
        await api.post("/feed", {
            content: content.trim()
        });

        setContent("");
        await loadComments();
        } catch (error: any) {
        if (error.response?.status === 401 || error.response?.status === 403) {
            localStorage.removeItem("access_token");
            navigate("/login");
            return;
        }

        setMessage(error.response?.data?.error || "Error al crear comentario");
        }
    }

    useEffect(() => {
        loadComments();
    }, []);

  return (
    <section className="card">
        <h1>Feed de comentarios</h1>

        <form onSubmit={handleSubmit}>
            <label>Nuevo comentario</label>
            <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Escribe tu comentario..."
                maxLength={500}
            />
            <button type="submit">Publicar</button>
        </form>
        {message && <p className="message">{message}</p>}

        <hr />

        {loading ? (
            <p>Cargando comentarios...</p>
        ) : comments.length === 0 ? (
            <p>No hay comentarios aún. Sé el primero en comentar.</p>
        ) : (
            <div className="comment-list">
                {comments.map((comment) => (
                    <article className="comment" key={comment.id}>
                    <div className="comment-header">

                            <img
                            className="comment-avatar"
                            src={comment.user.profileImageUrl || "https://i.pravatar.cc/150?img=21"}
                            alt="Foto de perfil"
                            />

                        <strong>{comment.user.name}</strong>
                        <span>@{comment.user.username}</span>
                    </div>

                    <p>{comment.content}</p>

                    <small>
                        {new Date(comment.createdAt).toLocaleString()}
                    </small>
                    </article>
                ))}
                </div>
            )}
        </section>

        );
}

export default Feed;
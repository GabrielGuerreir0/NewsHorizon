// NoticiaPage.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./NoticiaPage.css";

function NoticiaPage() {
  const { id } = useParams(); // pega o id da URL
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/articles/id/${id}`
        );
        setArticle(response.data);
      } catch (err) {
        console.error("Erro ao buscar artigo:", err);
        setError("Não foi possível carregar a notícia.");
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [id]);

  if (loading) return <p>Carregando notícia...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!article) return <p>Notícia não encontrada.</p>;

  return (
    <div className="noticia-page">
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Voltar
      </button>
      <h1>{article.title}</h1>
      <h3>{article.subtitle}</h3>
      <img
        src={article.coverImageUrl}
        alt={article.title}
        className="noticia-image"
      />
      <p className="noticia-meta">
        Autor: {article.author.name} | Categoria: {article.category.name} |
        Views: {article.views}
      </p>
      <div className="noticia-content">
        {article.content.split("\n").map((line, idx) => (
          <p key={idx}>{line}</p>
        ))}
      </div>
      <div className="noticia-tags">
        <strong>Tags:</strong>{" "}
        {article.tags.map((tag) => (
          <span key={tag.id} className="tag">
            {tag.name}
          </span>
        ))}
      </div>
      <p className="noticia-dates">
        Publicado em: {new Date(article.publishedAt).toLocaleString()} |
        Atualizado em: {new Date(article.updatedAt).toLocaleString()}
      </p>
    </div>
  );
}

export default NoticiaPage;

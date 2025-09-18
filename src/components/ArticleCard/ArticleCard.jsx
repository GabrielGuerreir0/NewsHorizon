// ArticleCard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./ArticleCard.css";

function ArticleCard({ article, onEdit, onDelete }) {
  const navigate = useNavigate();

  const handleDoubleClick = () => {
    navigate(`/noticia/${article.id}`);
  };

  return (
    <div className="article-card" onDoubleClick={handleDoubleClick}>
      <img
        src={article.coverImageUrl}
        alt={article.title}
        className="article-image"
      />
      <div className="article-content">
        <h3 className="article-title">{article.title}</h3>
        <p className="article-description">{article.subtitle}</p>
      </div>
      <div className="card-actions">
        <button className="edit-button" onClick={() => onEdit(article)}>
          📝
        </button>
        <button className="delete-button" onClick={() => onDelete(article.id)}>
          🗑️
        </button>
      </div>
    </div>
  );
}

export default ArticleCard;

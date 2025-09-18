import React from "react";
import "./NewsDashboard.css";
import MiniCard from "../MiniCard/MiniCard";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { useNavigate } from "react-router-dom";

const NewsDashboard = ({ articles }) => {
  const navigate = useNavigate();

  if (!articles || articles.length === 0) {
    return <div>Carregando notícias...</div>;
  }

  const featuredArticle = articles[0];
  const otherArticles = articles.slice(1, 5);

  const formattedDate = format(
    new Date(featuredArticle.publishedAt),
    "d MMM. yyyy",
    {
      locale: ptBR,
    }
  );

  const handleFeaturedClick = () => {
    navigate(`/noticia/${featuredArticle.id}`);
  };

  return (
    <div className="news-dashboard-container">
      {/* Coluna da Esquerda: Destaque com sobreposição */}
      <div
        className="featured-article-wrapper"
        onDoubleClick={handleFeaturedClick}
        style={{ cursor: "pointer" }}
      >
        <div className="featured-article-content">
          <h2>{featuredArticle.title}</h2>
          <p>{featuredArticle.subtitle}</p>
          <div className="featured-article-footer">
            <span className="date">{formattedDate}</span>
          </div>
        </div>

        <img
          src={featuredArticle.coverImageUrl}
          alt={featuredArticle.title}
          className="featured-article-image"
        />
      </div>

      {/* Coluna da Direita: Lista de MiniCards */}
      <div className="articles-list">
        {otherArticles.map((article) => (
          <MiniCard
            key={article.id}
            id={article.id} // enviar id para o MiniCard
            img={article.coverImageUrl}
            titulo={article.title}
            descricao={article.subtitle}
          />
        ))}
      </div>
    </div>
  );
};

export default NewsDashboard;

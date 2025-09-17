import "./NewsDashboard.css";
import MiniCard from "../MiniCard/MiniCard";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

const NewsDashboard = ({ articles }) => {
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

  return (
    <div className="news-dashboard-container">
      {/* Coluna da Esquerda: Destaque com sobreposição */}
      <div className="featured-article-wrapper">
        {/* A caixa de texto agora vem PRIMEIRO no HTML */}
        <div className="featured-article-content">
          <h2>{featuredArticle.title}</h2>
          <p>{featuredArticle.subtitle}</p>
          <div className="featured-article-footer">
            <span className="date">{formattedDate}</span>
          </div>
        </div>

        {/* A imagem agora é um elemento <img> separado */}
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

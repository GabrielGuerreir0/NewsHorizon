import "./HomeAll.css";
import NewsCard from "../../components/NewsCard/NewsCard";
import axios from "axios";
import { useEffect, useState } from "react";
import NewsDashboard from "../../components/NewsDashboard/NewsDashboard";
import SectionTitle from "../../components/SectionTitle/SectionTitle";

function HomeAll() {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await axios.post(
          "http://localhost:3000/api/articles",
          {}
        );
        setArticles(response.data.data);
      } catch (err) {
        console.error("Erro ao buscar artigos:", err);
        setError(
          "Não foi possível carregar as notícias. Tente novamente mais tarde"
        );
      } finally {
        setIsLoading(false);
      }
    };
    fetchArticles();
  }, []);

  if (isLoading) {
    return (
      <div className="home-container">
        <h1>Carregando notícias...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className="home-container">
        <h1>Erro</h1>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="home-container">
      <NewsDashboard articles={articles} />
      <SectionTitle title="Esportes" link="" />
      <section className="esportes">
        {articles.slice(0, 3).map((article) => (
          <NewsCard
            key={article.id}
            img={article.coverImageUrl}
            titulo={article.title}
            descricao={article.subtitle}
            autor={article.author.name}
          />
        ))}
      </section>

      <SectionTitle title="Economia" link="" />
      <section className="economia">
        {articles.slice(3, 6).map((article) => (
          <NewsCard
            key={article.id}
            img={article.coverImageUrl}
            titulo={article.title}
            descricao={article.subtitle}
            autor={article.author.name}
          />
        ))}
      </section>
    </div>
  );
}

export default HomeAll;

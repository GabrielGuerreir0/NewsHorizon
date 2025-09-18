import "./IndustriaPage.css";
import NewsCard from "../../components/NewsCard/NewsCard";
import axios from "axios";
import { useEffect, useState } from "react";
import NewsDashboard from "../../components/NewsDashboard/NewsDashboard";

function IndustriaPage() {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchArticles = async (body = { category: "industria" }) => {
    setIsLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:3000/api/articles",
        body
      );
      setArticles(response.data.data || []);
    } catch (err) {
      console.error("Erro ao buscar artigos:", err);
      setError("Não foi possível carregar as notícias.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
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

      {articles.map((article, index) =>
        index % 3 === 0 ? (
          <section key={index} className="esportes">
            {articles.slice(index, index + 3).map((a) => (
              <NewsCard
                key={a.id}
                id={a.id}
                img={a.coverImageUrl}
                titulo={a.title}
                descricao={a.content}
                autor={a.author.name}
              />
            ))}
          </section>
        ) : null
      )}
    </div>
  );
}

export default IndustriaPage;

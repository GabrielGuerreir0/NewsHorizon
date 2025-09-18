import "./HomeAll.css";
import NewsCard from "../../components/NewsCard/NewsCard";
import axios from "axios";
import { useEffect, useState } from "react";
import NewsDashboard from "../../components/NewsDashboard/NewsDashboard";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import { useLocation } from "react-router-dom";

function HomeAll() {
  const location = useLocation();
  const searchTerm = location.state?.q || "";
  const categoryFilter = location.state?.category || "";

  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchArticles = async (body = {}) => {
    setIsLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:3000/api/articles",
        body
      );
      console.log(response.data.data);
      setArticles(response.data.data || []);
    } catch (err) {
      console.error(err);
      setError("Não foi possível carregar as notícias.");
    } finally {
      setIsLoading(false);
    }
  };

  // --- Carrega todos os artigos inicialmente ---
  useEffect(() => {
    fetchArticles();
  }, []);

  // --- Recarrega se houver filtros via location.state ---
  useEffect(() => {
    if (searchTerm || categoryFilter) {
      const body = {};
      if (searchTerm) body.q = searchTerm;
      if (categoryFilter) body.category = categoryFilter;
      fetchArticles(body);
    }
  }, [searchTerm, categoryFilter]);

  if (isLoading)
    return (
      <div className="home-container">
        <h1>Carregando notícias...</h1>
      </div>
    );

  if (error)
    return (
      <div className="home-container">
        <h1>Erro</h1>
        <p>{error}</p>
      </div>
    );

  // --- Se estiver buscando, mostra apenas artigos de 3 em 3 ---
  if (searchTerm || categoryFilter) {
    return (
      <div className="home-container">
        <NewsDashboard articles={articles} />
        {articles.map((article, index) =>
          index % 3 === 0 ? (
            <section key={index} className="search-results">
              {articles.slice(index, index + 3).map((a) => (
                <NewsCard
                  key={a.id}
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

  // --- Caso padrão (sem search), mantém Sections por categoria ---
  return (
    <div className="home-container">
      <NewsDashboard articles={articles} />

      <SectionTitle title="Esportes" link="esportes" />
      <section className="esportes">
        {articles
          .filter((a) => a.category?.slug === "esporte")
          .slice(0, 3)
          .map((article) => (
            <NewsCard
              key={article.id}
              img={article.coverImageUrl}
              titulo={article.title}
              descricao={article.content}
              autor={article.author.name}
            />
          ))}
      </section>

      <SectionTitle title="Economia" link="/economia" />
      <section className="economia">
        {articles
          .filter((a) => a.category?.slug === "economia")
          .slice(0, 3)
          .map((article) => (
            <NewsCard
              key={article.id}
              id={article.id}
              img={article.coverImageUrl}
              titulo={article.title}
              descricao={article.content}
              autor={article.author.name}
            />
          ))}
      </section>
    </div>
  );
}

export default HomeAll;

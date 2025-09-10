import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";

// Você pode criar um componente separado para o card do artigo
const ArticleCard = ({ article }) => (
  <div style={{ border: "1px solid #ccc", padding: "16px", margin: "16px 0" }}>
    <h2>{article.title}</h2>
    <p>{article.subtitle}</p>
    <p>Categoria: {article.Category.name}</p>
    {/* Adicione um Link para a página de detalhes do artigo aqui */}
  </div>
);

function SearchResultsPage() {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchParams] = useSearchParams();

  // Pegamos os parâmetros 'q' (busca) e 'category' da URL
  const query = searchParams.get("q");
  const category = searchParams.get("category");

  useEffect(() => {
    const fetchArticles = async () => {
      setIsLoading(true);
      try {
        const body = {
          q: query,
          category: category,
        };
        const response = await axios.post(
          "http://localhost:3000/api/articles",
          body
        );
        setArticles(response.data.data);
      } catch (error) {
        console.error("Erro ao buscar artigos:", error);
        setArticles([]); // Limpa os artigos em caso de erro
      } finally {
        setIsLoading(false);
      }
    };

    fetchArticles();
  }, [query, category]); // O useEffect roda de novo se 'q' ou 'category' mudar

  if (isLoading) {
    return <div>Carregando resultados...</div>;
  }

  return (
    <div className="search-results-container">
      <h1>Resultados da Busca</h1>
      {articles.length > 0 ? (
        articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))
      ) : (
        <p>Nenhum artigo encontrado para sua busca.</p>
      )}
    </div>
  );
}

export default SearchResultsPage;

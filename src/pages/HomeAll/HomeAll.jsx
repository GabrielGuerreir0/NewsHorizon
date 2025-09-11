import "./HomeAll.css";
import NewsCard from "../../components/NewsCard/NewsCard";
import Messi from "../../assets/Messi 1.png";
import axios from "axios";
import { useEffect, useState } from "react";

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
      <h1>Esportes</h1>
      <div className="esportes">
        {articles.map((article) => (
          <NewsCard
            key={article.id}
            img={article.coverImageUrl}
            titulo={article.title}
            descricao={article.subtitle}
            autor={article.author.name}
          />
        ))}
      </div>

      {/* <NewsCard
        img={Messi}
        titulo="Messi se emociona e chora no possível último jogo na Argentina pela
        seleção"
        descricao="Oito vezes melhor do mundo e campeão da última Copa do
                Mundo pela Argentina, Lionel Messi caminha para o fim de sua carreira e
                faz, nesta quinta-feira (9), o jogo que pode ser o seu último em solo
                argentino pela seleção albiceleste."
        autor="Cleber Silva"
      /> */}
    </div>
  );
}

export default HomeAll;

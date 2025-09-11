import "./NewsCard.css";

import Vetor from "../../assets/Vector.png";

const NewsCard = ({ img, titulo, descricao, autor }) => {
  return (
    <div className="NewsCard">
      <div className="img-container">
        <img className="NewsCard-img" src={img} alt="imagem da noticia" />
      </div>

      <div className="NewsCard-content">
        <h2>{titulo}</h2>
        <p>{descricao}</p>
      </div>

      <span className="NewsCard-author">
        <img src={Vetor} alt="Ícone de autor" />
        {autor}
      </span>
    </div>
  );
};

export default NewsCard;

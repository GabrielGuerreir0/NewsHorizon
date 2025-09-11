import "./NewsCard.css";

import Vetor from "../../assets/Vector.png";

const NewsCard = ({ img, titulo, descricao, autor, categoria }) => {
  return (
    <div className="NewsCard">
      <img src={img} alt="imagem da noticia" />
      <h2>{titulo}</h2>
      <p>{descricao}</p>
      <span>
        <img src={Vetor} alt="Ícone de imagem" />
        {autor}
      </span>
    </div>
  );
};

export default NewsCard;

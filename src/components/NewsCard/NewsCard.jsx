// NewsCard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import Vetor from "../../assets/Vector.png";
import "./NewsCard.css";

const NewsCard = ({ id, img, titulo, descricao, autor }) => {
  const navigate = useNavigate();

  const handleDoubleClick = () => {
    navigate(`/noticia/${id}`);
  };

  return (
    <div className="NewsCard" onDoubleClick={handleDoubleClick}>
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

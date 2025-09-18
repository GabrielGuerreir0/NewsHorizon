// MiniCard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./MiniCard.css";

const MiniCard = ({ id, img, titulo, descricao }) => {
  const navigate = useNavigate();

  const handleReadMore = (e) => {
    e.preventDefault();
    navigate(`/noticia/${id}`);
  };

  return (
    <div className="minicard-container">
      <img src={img} alt="imagem da noticia" />
      <div>
        <h4>{titulo}</h4>
        <p className="truncate-text">{descricao}</p>
        <a href={`/noticia/${id}`} onClick={handleReadMore}>
          Ler mais...
        </a>
      </div>
    </div>
  );
};

export default MiniCard;

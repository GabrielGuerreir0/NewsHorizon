import "./MiniCard.css";

const MiniCard = ({ img, titulo, descricao, link }) => {
  return (
    <div className="minicard-container">
      <img src={img} alt="imagem da noticia" />
      <div>
        <h4>{titulo}</h4>
        <p className="truncate-text">{descricao}</p>
        <a href={link}>Ler mais...</a>
      </div>
    </div>
  );
};

export default MiniCard;

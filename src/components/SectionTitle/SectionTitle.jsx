import "./SectionTitle.css";
import Seta from "../../assets/Seta.png";

const SectionTitle = ({ title, link }) => {
  return (
    <div className="secao-titulo">
      <h2>{title}</h2>
      <span>
        <a href={link}>Mais ... </a>
        <img src={Seta} alt="Ver Mais" />
      </span>
    </div>
  );
};

export default SectionTitle;

// ArticleFormModal.jsx
import React, { useState, useEffect } from "react";
import "./ArticleFormModal.css";

function ArticleFormModal({ isOpen, onClose, onSave, articleToEdit }) {
  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    content: "",
    slug: "",
    coverImageUrl: "",
    status: "draft",
    tagSlugs: "",
    categorySlug: "",
  });

  useEffect(() => {
    if (articleToEdit) {
      setFormData({
        title: articleToEdit.title || "",
        subtitle: articleToEdit.subtitle || "",
        content: articleToEdit.content || "",
        slug: articleToEdit.slug || "",
        coverImageUrl: articleToEdit.coverImageUrl || "",
        status: articleToEdit.status || "draft",
        tagSlugs: (articleToEdit.tagSlugs || []).join(", "),
        categorySlug: articleToEdit.categorySlug || "",
      });
    } else {
      setFormData({
        title: "",
        subtitle: "",
        content: "",
        slug: "",
        coverImageUrl: "",
        status: "draft",
        tagSlugs: "",
        categorySlug: "",
      });
    }
  }, [articleToEdit, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      tagSlugs: formData.tagSlugs.split(",").map((tag) => tag.trim()),
    };
    onSave(payload);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{articleToEdit ? "Editar Artigo" : "Criar Artigo"}</h2>
        <form onSubmit={handleSubmit}>
          <input
            name="title"
            placeholder="Título"
            value={formData.title}
            onChange={handleChange}
            required
          />
          <input
            name="subtitle"
            placeholder="Subtítulo"
            value={formData.subtitle}
            onChange={handleChange}
          />
          <textarea
            name="content"
            placeholder="Conteúdo"
            value={formData.content}
            onChange={handleChange}
            required
          />
          <input
            name="slug"
            placeholder="Slug"
            value={formData.slug}
            onChange={handleChange}
            required
          />
          <input
            name="coverImageUrl"
            placeholder="URL da imagem"
            value={formData.coverImageUrl}
            onChange={handleChange}
          />
          <input
            name="categorySlug"
            placeholder="Categoria"
            value={formData.categorySlug}
            onChange={handleChange}
          />
          <input
            name="tagSlugs"
            placeholder="Tags (separadas por vírgula)"
            value={formData.tagSlugs}
            onChange={handleChange}
          />
          <select name="status" value={formData.status} onChange={handleChange}>
            <option value="draft">Rascunho</option>
            <option value="published">Publicado</option>
          </select>

          <div className="modal-buttons">
            <button type="button" className="cancel" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="ok">
              {articleToEdit ? "Salvar" : "Criar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ArticleFormModal;

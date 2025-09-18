import React, { useState, useEffect } from "react";
import axios from "axios";
import "./ArticleEditModal.css";

function ArticleEditModal({ isOpen, onClose, articleToEdit, onUpdated }) {
  const getInitialFormState = () => ({
    title: "",
    subtitle: "",
    content: "",
    status: "draft",
    tagSlugs: "",
    categorySlug: "",
  });

  const [form, setForm] = useState(getInitialFormState());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (articleToEdit) {
      setForm({
        title: articleToEdit.title || "",
        subtitle: articleToEdit.subtitle || "",
        content: articleToEdit.content || "",
        status: articleToEdit.status || "draft",
        tagSlugs: articleToEdit.tags?.map((tag) => tag.slug).join(", ") || "",
        categorySlug: articleToEdit.category?.slug || "",
      });
    } else {
      setForm(getInitialFormState());
    }
  }, [articleToEdit, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!articleToEdit?.id) {
      alert("ID do artigo não encontrado.");
      return;
    }

    setLoading(true);

    try {
      // Converte tags string para array
      const tagsArray = form.tagSlugs
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const payload = {
        title: form.title,
        subtitle: form.subtitle,
        content: form.content,
        status: form.status,
        tagSlugs: tagsArray,
        categorySlug: form.categorySlug || null,
      };

      const token = localStorage.getItem("token");
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      };

      const response = await axios.patch(
        `http://localhost:3000/api/admin/articles/${articleToEdit.id}`,
        payload,
        config
      );

      onUpdated(response.data);
      onClose();
    } catch (error) {
      console.error(
        "Erro ao atualizar artigo:",
        error.response?.data || error.message
      );
      alert(
        error.response?.data?.error ||
          error.message ||
          "Erro ao atualizar artigo."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <form className="modal-content" onSubmit={handleSubmit}>
        <h3>Editar Artigo</h3>

        <div className="form-group">
          <label>Título</label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Subtítulo</label>
          <input
            name="subtitle"
            value={form.subtitle}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Conteúdo</label>
          <textarea
            name="content"
            value={form.content}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Categoria (slug)</label>
          <input
            name="categorySlug"
            value={form.categorySlug}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Tags (separadas por vírgula)</label>
          <input
            name="tagSlugs"
            value={form.tagSlugs}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Status</label>
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="draft">Rascunho</option>
            <option value="published">Publicado</option>
            <option value="archived">Arquivado</option>
          </select>
        </div>

        <div className="modal-buttons">
          <button type="button" onClick={onClose} className="cancel-button">
            Cancelar
          </button>
          <button type="submit" className="save-button" disabled={loading}>
            {loading ? "Atualizando..." : "Atualizar"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ArticleEditModal;

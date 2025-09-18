import React, { useState, useEffect, useCallback } from "react";
import ArticleCard from "../../components/ArticleCard/ArticleCard";
import ArticleFormModal from "../../components/ArticleFormModal/ArticleFormModal";
import axios from "axios";
import "./MyPublishPage.css";
const apiClient = axios.create({
  baseURL: "http://localhost:3000/api/admin",
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

function MyPublishPage() {
  const [articles, setArticles] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [articleToEdit, setArticleToEdit] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const timerId = setTimeout(() => setDebouncedSearchTerm(searchTerm), 500);
    return () => clearTimeout(timerId);
  }, [searchTerm]);

  const fetchArticles = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.get("/articles", {
        params: { q: debouncedSearchTerm },
      });
      setArticles(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      console.error("Erro ao buscar artigos:", err);
      setError("Não foi possível carregar os artigos.");
    } finally {
      setLoading(false);
    }
  }, [debouncedSearchTerm]);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  const handleOpenCreateModal = useCallback(() => {
    setArticleToEdit(null);
    setIsModalOpen(true);
  }, []);

  const handleOpenEditModal = useCallback((article) => {
    setArticleToEdit(article);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => setIsModalOpen(false), []);

  const handleSaveArticle = useCallback(
    async (formData) => {
      try {
        if (articleToEdit) {
          const patchPayload = {
            title: formData.title,
            subtitle: formData.subtitle,
            content: formData.content,
            status: formData.status,
            tagSlugs: formData.tagSlugs,
            categorySlug: formData.categorySlug,
          };
          await apiClient.patch(`/articles/${articleToEdit.id}`, patchPayload);
        } else {
          await apiClient.post("/articles", formData);
        }

        fetchArticles();
        handleCloseModal();
      } catch (err) {
        console.error(
          "Erro ao salvar artigo:",
          err.response?.data || err.message
        );
        alert(
          `Erro ao salvar: ${
            err.response?.data?.message || "Verifique o console."
          }`
        );
      }
    },
    [articleToEdit, fetchArticles, handleCloseModal]
  );

  const handleDeleteArticle = useCallback(
    async (id) => {
      if (window.confirm("Tem certeza que deseja deletar este artigo?")) {
        try {
          await apiClient.delete(`/articles/${id}`);
          fetchArticles();
        } catch (err) {
          console.error("Erro ao deletar o artigo:", err);
        }
      }
    },
    [fetchArticles]
  );

  const renderContent = () => {
    if (loading) return <p>Carregando artigos...</p>;
    if (error) return <p style={{ color: "red" }}>{error}</p>;
    if (articles.length === 0) return <p>Nenhum artigo encontrado.</p>;

    return articles.map((article) => (
      <ArticleCard
        key={article.id}
        article={article}
        onEdit={handleOpenEditModal}
        onDelete={handleDeleteArticle}
      />
    ));
  };

  return (
    <div className="my-publish-page">
      <div className="header-row">
        <button className="create-button" onClick={handleOpenCreateModal}>
          Criar novo artigo +
        </button>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Pesquisar..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      <div className="articles-list">{renderContent()}</div>

      <ArticleFormModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveArticle}
        articleToEdit={articleToEdit}
      />
    </div>
  );
}

export default MyPublishPage;

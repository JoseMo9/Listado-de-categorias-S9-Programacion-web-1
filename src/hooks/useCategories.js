import { useEffect, useState } from "react";

export const CATEGORIES_API_URL = "https://api.escuelajs.co/api/v1/categories";

export function useCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCategories = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(CATEGORIES_API_URL);
      if (!res.ok) {
        throw new Error("Error al obtener las categorías");
      }
      const data = await res.json();
      console.log("Categorías obtenidas desde la API:", data);
      setCategories(data);
    } catch (err) {
      console.error("Error en fetchCategories:", err);
      setError("No se pudo cargar el listado de categorías.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return {
    categories,
    loading,
    error,
    reload: fetchCategories,
  };
}

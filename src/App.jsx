import React from "react";
import CategoriesList from "./components/CategoriesList.jsx";
import { useCategories } from "./hooks/useCategories.js";

function App() {
  const { categories, loading, error, reload } = useCategories();

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8">
      <main className="max-w-5xl mx-auto">
        <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
            Categorías de productos
          </h1>
          <button
            onClick={reload}
            className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium bg-sky-600 text-white hover:bg-sky-700 shadow-sm"
          >
            Recargar
          </button>
        </header>

        <section className="bg-slate-50 border border-slate-200 rounded-xl p-4 md:p-6 shadow-sm">
          {loading && (
            <p className="text-sm text-slate-600">Cargando categorías...</p>
          )}

          {error && (
            <p className="text-sm text-red-600 mb-2">
              {error} Intenta recargar nuevamente.
            </p>
          )}

          {!loading && !error && (
            <CategoriesList categories={categories} />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;

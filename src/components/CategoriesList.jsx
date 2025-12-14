import React from "react";

function CategoriesList({ categories }) {
  if (!categories || categories.length === 0) {
    return (
      <p className="text-sm text-slate-500">
        No hay categorías para mostrar.
      </p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-4">
      {categories.map((category) => (
        <article
          key={category.id}
          className="bg-white rounded-xl shadow-sm overflow-hidden border border-slate-100 hover:shadow-md transition-shadow"
        >
          <div className="aspect-video bg-slate-100 overflow-hidden">
            {category.image ? (
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">
                Sin imagen
              </div>
            )}
          </div>
          <div className="p-3">
            <h3 className="text-sm font-semibold text-slate-800">
              {category.name}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              ID: <span className="font-mono">{category.id}</span>
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

export default CategoriesList;

import React, { useState } from "react";
import ProviderForm from "./components/ProviderForm.jsx";
import ProviderTable from "./components/ProviderTable.jsx";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import Swal from "sweetalert2";

function App() {
  const [providers, setProviders] = useLocalStorage("proveedores", []);
  const [editingProvider, setEditingProvider] = useState(null);

  const handleSave = (providerData) => {
    if (editingProvider) {
      const updated = providers.map((p) =>
        p.id === editingProvider.id ? { ...providerData, id: p.id } : p
      );
      setProviders(updated);
      setEditingProvider(null);

      Swal.fire("Actualizado", "Proveedor actualizado correctamente", "success");
    } else {
      const newProvider = {
        ...providerData,
        id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      };
      setProviders([...providers, newProvider]);

      Swal.fire("Creado", "Proveedor registrado correctamente", "success");
    }
  };

  const handleEdit = (provider) => {
    setEditingProvider(provider);
  };

  const handleCancelEdit = () => {
    setEditingProvider(null);
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: "¿Eliminar proveedor?",
      text: "Esta acción no se puede deshacer",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#e11d48",
    }).then((result) => {
      if (result.isConfirmed) {
        const filtered = providers.filter((p) => p.id !== id);
        setProviders(filtered);

        Swal.fire("Eliminado", "Proveedor eliminado exitosamente", "success");
      }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-indigo-100 flex items-start md:items-center justify-center py-10 px-4">
      <div className="w-full max-w-5xl bg-white/80 backdrop-blur rounded-3xl shadow-[0_18px_60px_rgba(15,23,42,0.18)] border border-white/60 p-6 md:p-8">
        <header className="mb-6 md:mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
              Gestor de Proveedores
            </h1>
            <p className="text-slate-500 mt-1 text-sm md:text-base max-w-xl">
              Formularios para almacenar proveedores.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-2 border border-indigo-100">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-medium text-indigo-700">
              Datos almacenados en Local Storage
            </span>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)]">
          <ProviderForm
            onSave={handleSave}
            editingProvider={editingProvider}
            cancelEdit={handleCancelEdit}
          />

          <ProviderTable
            providers={providers}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </div>
  );
}

export default App;

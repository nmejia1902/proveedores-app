import { useEffect, useState } from "react";
import Swal from "sweetalert2";

const initialForm = {
  nombre: "",
  contacto: "",
  telefono: "",
  email: "",
  direccion: "",
};

export default function ProviderForm({
  onSave,
  editingProvider,
  cancelEdit,
}) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (editingProvider) {
      setForm(editingProvider);
    } else {
      setForm(initialForm);
    }
  }, [editingProvider]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    if (!form.nombre.trim()) {
      Swal.fire("Error", "El nombre es obligatorio", "error");
      return false;
    }
    if (!form.contacto.trim()) {
      Swal.fire("Error", "La persona de contacto es obligatoria", "error");
      return false;
    }
    if (!form.telefono.trim()) {
      Swal.fire("Error", "El teléfono es obligatorio", "error");
      return false;
    }

    const telRegex = /^[0-9]{8,}$/;
    if (!telRegex.test(form.telefono.trim())) {
      Swal.fire(
        "Error",
        "El teléfono debe contener al menos 8 dígitos numéricos",
        "error"
      );
      return false;
    }

    if (!form.email.trim()) {
      Swal.fire("Error", "El correo es obligatorio", "error");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      Swal.fire("Error", "El correo no tiene un formato válido", "error");
      return false;
    }

    if (!form.direccion.trim()) {
      Swal.fire("Error", "La dirección es obligatoria", "error");
      return false;
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSave(form);
    setForm(initialForm);
  };

  const fieldBase =
    "w-full rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400/70 focus:border-indigo-300 transition";

  return (
    <div className="bg-white/90 rounded-3xl border border-slate-100 shadow-sm p-5 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-900">
          {editingProvider ? "Editar proveedor" : "Registrar proveedor"}
        </h2>
        <span className="text-[11px] uppercase tracking-wide text-slate-400">
          Formulario
        </span>
      </div>

      <form className="grid gap-4" onSubmit={handleSubmit}>
        {/* Nombre */}
        <div className="space-y-1">
          <label className="block text-xs font-medium text-slate-600">
            Nombre del proveedor <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            name="nombre"
            className={fieldBase}
            value={form.nombre}
            onChange={handleChange}
            placeholder="Proveedor XYZ"
          />
        </div>

        {/* Contacto y Teléfono */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="block text-xs font-medium text-slate-600">
              Persona de contacto <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              name="contacto"
              className={fieldBase}
              value={form.contacto}
              onChange={handleChange}
              placeholder="Juan Pérez"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-medium text-slate-600">
              Teléfono <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              name="telefono"
              className={fieldBase}
              value={form.telefono}
              onChange={handleChange}
              placeholder="98765432"
            />
          </div>
        </div>

        {/* Email */}
        <div className="space-y-1">
          <label className="block text-xs font-medium text-slate-600">
            Correo electrónico <span className="text-rose-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            className={fieldBase}
            value={form.email}
            onChange={handleChange}
            placeholder="correo@empresa.com"
          />
        </div>

        {/* Dirección */}
        <div className="space-y-1">
          <label className="block text-xs font-medium text-slate-600">
            Dirección <span className="text-rose-500">*</span>
          </label>
          <textarea
            name="direccion"
            className={`${fieldBase} min-h-[70px] resize-none`}
            value={form.direccion}
            onChange={handleChange}
            placeholder="Col. Centro, Calle Principal, Local #5"
          />
        </div>

        <div className="flex justify-end gap-2 pt-1">
          {editingProvider && (
            <button
              type="button"
              onClick={cancelEdit}
              className="px-4 py-2.5 rounded-full text-xs font-medium text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition"
            >
              Cancelar
            </button>
          )}
          <button
            type="submit"
            className="px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide bg-gradient-to-r from-indigo-500 to-indigo-600 text-white shadow-md hover:shadow-lg hover:from-indigo-600 hover:to-indigo-700 transition"
          >
            {editingProvider ? "Guardar cambios" : "Guardar proveedor"}
          </button>
        </div>
      </form>
    </div>
  );
}

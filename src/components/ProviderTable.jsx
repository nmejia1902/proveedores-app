export default function ProviderTable({ providers, onEdit, onDelete }) {
  if (providers.length === 0) {
    return (
      <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-3xl border border-dashed border-slate-200 shadow-inner flex flex-col items-center justify-center px-6 py-10 text-center">
        <div className="mb-3 text-slate-400 text-4xl">📂</div>
        <p className="text-sm font-medium text-slate-700">
          Aún no hay proveedores registrados
        </p>
        <p className="text-xs text-slate-500 mt-1 max-w-xs">
          Completa el formulario de la izquierda para agregar el primer
          proveedor al sistema.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white/90 rounded-3xl border border-slate-100 shadow-sm flex flex-col h-full">
      <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-slate-100">
        <h2 className="text-sm font-semibold text-slate-900">
          Proveedores registrados
        </h2>
        <span className="text-[11px] text-slate-400">
          Total: {providers.length}
        </span>
      </div>

      <div className="overflow-x-auto px-3 pb-4 pt-1">
        <table className="min-w-full text-xs md:text-sm">
          <thead>
            <tr className="bg-slate-50/80">
              <th className="px-3 md:px-4 py-2.5 text-left font-semibold text-slate-500 uppercase tracking-wide text-[10px] md:text-[11px]">
                Nombre
              </th>
              <th className="px-3 md:px-4 py-2.5 text-left font-semibold text-slate-500 uppercase tracking-wide text-[10px] md:text-[11px]">
                Contacto
              </th>
              <th className="px-3 md:px-4 py-2.5 text-left font-semibold text-slate-500 uppercase tracking-wide text-[10px] md:text-[11px]">
                Teléfono
              </th>
              <th className="px-3 md:px-4 py-2.5 text-left font-semibold text-slate-500 uppercase tracking-wide text-[10px] md:text-[11px]">
                Correo
              </th>
              <th className="px-3 md:px-4 py-2.5 text-left font-semibold text-slate-500 uppercase tracking-wide text-[10px] md:text-[11px]">
                Dirección
              </th>
              <th className="px-3 md:px-4 py-2.5 text-right font-semibold text-slate-500 uppercase tracking-wide text-[10px] md:text-[11px]">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {providers.map((prov, idx) => (
              <tr
                key={prov.id}
                className={
                  idx % 2 === 0
                    ? "bg-white hover:bg-indigo-50/40 transition"
                    : "bg-slate-50/60 hover:bg-indigo-50/40 transition"
                }
              >
                <td className="px-3 md:px-4 py-2 align-top">
                  <div className="font-medium text-slate-900 text-xs md:text-sm">
                    {prov.nombre}
                  </div>
                  <div className="text-[11px] text-slate-400 md:hidden">
                    {prov.contacto}
                  </div>
                </td>
                <td className="px-3 md:px-4 py-2 align-top text-slate-700">
                  {prov.contacto}
                </td>
                <td className="px-3 md:px-4 py-2 align-top text-slate-700">
                  {prov.telefono}
                </td>
                <td className="px-3 md:px-4 py-2 align-top text-slate-700">
                  <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-[11px] md:text-xs text-slate-700">
                    {prov.email}
                  </span>
                </td>
                <td className="px-3 md:px-4 py-2 align-top text-slate-600 max-w-[150px] md:max-w-none">
                  <span className="line-clamp-2 md:line-clamp-3">
                    {prov.direccion}
                  </span>
                </td>
                <td className="px-3 md:px-4 py-2 align-top text-right whitespace-nowrap">
                  <button
                    onClick={() => onEdit(prov)}
                    className="mr-1.5 md:mr-2 text-[11px] md:text-xs px-3 py-1.5 rounded-full bg-amber-400/90 text-slate-900 font-medium hover:bg-amber-500 shadow-sm transition"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => onDelete(prov.id)}
                    className="text-[11px] md:text-xs px-3 py-1.5 rounded-full bg-rose-500 text-white font-medium hover:bg-rose-600 shadow-sm transition"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

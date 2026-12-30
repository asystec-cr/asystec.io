import { integrationCatalog } from '~/shared/data/integrations-catalog.mjs';

const groups = [
  { status: 'nativa', title: 'Conexiones documentadas en producto', description: 'Funciones existentes con manual propio. El administrador confirma requisitos y configuración.' },
  { status: 'condicional', title: 'Implementaciones que requieren confirmar disponibilidad', description: 'Hay evidencia de código o diseño implementado; no son una garantía de activación, permisos ni disponibilidad para cada empresa.' },
  { status: 'custom', title: 'Integración a medida', description: 'Se define el contrato y se prueba según cada operación.' },
  { status: 'unverified', title: 'No disponibles como conectores estándar verificados', description: 'No anunciamos estas conexiones como nativas. Consultá el alcance antes de contratar.' },
];

const IntegrationCatalog = () => (
  <section
    id="fichas-integraciones"
    aria-labelledby="titulo-fichas-integraciones"
    className="border-t border-neutral-200 bg-neutral-50 text-neutral-950 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
  >
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
      <p className="font-semibold text-emerald-800 dark:text-emerald-300">Inventario de conexiones revisadas</p>
      <h2 id="titulo-fichas-integraciones" className="mt-2 text-3xl font-bold">Qué conecta cada integración y qué hace falta</h2>
      <p className="mt-3 max-w-4xl text-neutral-700 dark:text-slate-200">
        Revisión de Factura Pro, Asystec POS y Cobros Pro (diciembre de 2026). Distinguimos funciones documentadas,
        implementaciones cuya disponibilidad debe confirmarse, y trabajos a medida. Las referencias de proveedores
        explican sus requisitos; no acreditan una alianza ni la activación en Asystec.
      </p>
      <p className="mt-2 text-sm text-neutral-600 dark:text-slate-300">
        No se requiere compartir contraseñas ni tokens para una consulta comercial. Cada empresa autoriza su conexión.
      </p>
      {groups.map((group) => (
        <div key={group.status} className="mt-9">
          <h3 className="text-xl font-semibold">{group.title}</h3>
          <p className="mt-1 text-sm text-neutral-600 dark:text-slate-300">{group.description}</p>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {integrationCatalog.filter((item) => item.status === group.status).map((item) => (
              <details key={item.key} className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-950">
                <summary className="min-h-[44px] cursor-pointer rounded-md py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700">
                  <span className="font-semibold text-neutral-950 dark:text-white">{item.title}</span>
                  <span className="block text-sm text-neutral-600 dark:text-slate-300">{item.products} · {item.label}</span>
                </summary>
                <dl className="mt-3 space-y-3 text-sm">
                  <div><dt className="font-semibold">Qué conecta</dt><dd>{item.connect}</dd></div>
                  <div><dt className="font-semibold">Qué datos mueve y qué no</dt><dd>{item.data}</dd></div>
                  <div><dt className="font-semibold">Requisitos y límites</dt><dd>{item.requirements}</dd></div>
                  <div><dt className="font-semibold">Quién coordina</dt><dd>{item.owner}</dd></div>
                </dl>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
                  <a className="inline-flex min-h-[44px] items-center font-semibold text-blue-700 underline dark:text-blue-300" href={item.link.url}>{item.link.label}</a>
                  {item.reference && (
                    <a className="inline-flex min-h-[44px] items-center font-semibold text-blue-700 underline dark:text-blue-300"
                      href={item.reference.url} target="_blank" rel="noopener noreferrer">{item.reference.label}</a>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      ))}
      <div className="mt-8 rounded-xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-800 dark:bg-slate-800">
        <h3 className="text-lg font-semibold">Cómo evaluar tu conexión</h3>
        <p className="mt-2">Indicá el sistema origen y destino, qué dato debe viajar, frecuencia, permisos y quién confirmará el resultado.
          Primero comprobamos un escenario con datos de prueba; no realizamos cobros, envíos ni cambios de configuración durante una consulta comercial.</p>
        <a className="mt-2 inline-flex min-h-[44px] items-center font-semibold text-blue-700 underline dark:text-blue-300" href="/contact#coordinar-demo">
          Coordinar diagnóstico de integración
        </a>
      </div>
    </div>
  </section>
);
export default IntegrationCatalog;

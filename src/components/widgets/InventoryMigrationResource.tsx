import Link from 'next/link';
import { productDemoHref } from '~/shared/marketing/demo-contact.mjs';

const filename = 'plantilla-guia-migracion-inventario-asystec.xlsx';
const downloadHref = `/recursos/${filename}`;
const jumpHref = '#plantilla-inventario';
const location = 'inventory_migration_resource';

export const InventoryMigrationJump = () => (
  <aside className="border-b border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/60">
    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-3 md:px-6">
      <p className="text-sm font-medium text-neutral-800 dark:text-emerald-100">Recurso gratuito: Excel para preparar catálogo e inventario.</p>
      <a
        href={jumpHref}
        className="text-sm font-semibold text-emerald-800 underline underline-offset-4 dark:text-emerald-300"
        data-analytics-event="cta_navigation"
        data-analytics-label="Ver plantilla de inventario"
        data-analytics-location={location}
        data-analytics-type="jump"
      >
        Ver plantilla y descargar
      </a>
    </div>
  </aside>
);

const InventoryMigrationResource = ({ migrationGuide }: { migrationGuide: boolean }) => (
  <section id="plantilla-inventario" aria-labelledby="plantilla-inventario-title" className="scroll-mt-28 border-y border-neutral-200 bg-neutral-50 py-12 text-neutral-950 dark:border-slate-800 dark:bg-slate-900 dark:text-white md:py-16">
    <div className="mx-auto max-w-5xl px-4 md:px-6">
      <div className="rounded-xl border border-emerald-200 bg-white p-5 shadow-sm dark:border-emerald-800 dark:bg-slate-950 sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">Descarga gratuita · Excel editable</p>
        <h2 id="plantilla-inventario-title" className="mt-3 text-2xl font-bold md:text-3xl">Plantilla guía para migrar inventario</h2>
        <p className="mt-3 max-w-3xl text-base leading-7 text-neutral-700 dark:text-slate-300">
          Organizá hasta 50 productos por instalación, conservá códigos con ceros iniciales y compará existencias de origen con el conteo físico. Incluye tres ejemplos ficticios, campos fiscales para completar con datos verificados y una lista de siete comprobaciones antes de migrar. Podés agregar filas.
        </p>
        <div className="mt-5 grid gap-3 text-sm sm:grid-cols-3">
          {['Instrucciones y checklist', 'Catálogo y conteo', 'Datos fiscales por código'].map((item) => (
            <div key={item} className="rounded-md border border-neutral-200 p-3 font-medium dark:border-slate-700">{item}</div>
          ))}
        </div>
        <p className="mt-5 rounded-md bg-amber-50 p-4 text-sm leading-6 text-amber-950 dark:bg-amber-950/40 dark:text-amber-100">
          Es una hoja de preparación, <strong>no el importador oficial</strong>. Para importar en Asystec POS, descargá la plantilla de tu versión, mapeá la información y revisá el análisis de filas antes de aplicar. No uses los ejemplos para emitir comprobantes ni sobrescribás existencias o precios sin validar.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={downloadHref}
            download={filename}
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-neutral-950 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
            data-analytics-event="cta_download"
            data-analytics-label="Descargar plantilla guía inventario"
            data-analytics-location={location}
            data-analytics-type="xlsx"
          >
            Descargar Excel (.xlsx)
          </a>
          <Link
            href={productDemoHref('asystec-pos')}
            className="inline-flex min-h-12 items-center justify-center rounded-md border border-neutral-300 px-5 py-3 text-sm font-semibold transition hover:border-emerald-600 dark:border-slate-600"
            data-analytics-event="cta_demo"
            data-analytics-label="Coordinar demo POS desde plantilla"
            data-analytics-location={location}
            data-analytics-type="secondary"
          >
            Coordinar demo de Asystec POS
          </Link>
        </div>
        <p className="mt-3 text-sm text-neutral-600 dark:text-slate-400">Descarga directa, sin nombre, correo, teléfono ni registro.</p>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm">
          <Link
            href={migrationGuide ? '/guias/alternativas-excel-inventario' : '/guias/como-migrar-sistema-pos'}
            className="font-medium text-emerald-800 underline underline-offset-4 dark:text-emerald-300"
            data-analytics-event="cta_navigation"
            data-analytics-label="Ver guía de inventario y migración"
            data-analytics-location={location}
            data-analytics-type="guide"
          >
            {migrationGuide ? 'Guía para reemplazar Excel' : 'Guía para migrar de POS'}
          </Link>
          <a
            href="https://asystec.gitbook.io/pos/guias-operativas/catalog-and-inventory"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-emerald-800 underline underline-offset-4 dark:text-emerald-300"
            data-analytics-event="cta_navigation"
            data-analytics-label="Documentación catálogo e inventario POS"
            data-analytics-location={location}
            data-analytics-type="docs"
          >
            Documentación de catálogo e inventario
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default InventoryMigrationResource;

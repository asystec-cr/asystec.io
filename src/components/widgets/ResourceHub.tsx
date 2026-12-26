import Link from 'next/link';
import { otherDocumentation, productResources, sharedResources } from '~/shared/data/resource-hub.data';

type ResourceLinkProps = {
  href: string;
  label: string;
  kind?: 'navigation' | 'demo' | 'support';
};

const linkClass =
  'inline-flex min-h-11 items-center rounded-md px-1 py-2 text-sm font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:underline dark:text-blue-300';

function ResourceLink({ href, label, kind = 'navigation' }: ResourceLinkProps) {
  const attributes = {
    'data-analytics-event': kind === 'demo' ? 'cta_demo' : 'cta_navigation',
    'data-analytics-label': label,
    'data-analytics-location': 'resource_hub',
    'data-analytics-type': kind,
    className: linkClass,
  };

  if (href.startsWith('https://')) {
    return <a href={href} target="_blank" rel="noopener noreferrer" {...attributes}>{label} <span aria-hidden="true">↗</span></a>;
  }

  return <Link href={href} {...attributes}>{label}</Link>;
}

export default function ResourceHub() {
  return (
    <section id="recursos" aria-labelledby="recursos-title" className="mt-12 scroll-mt-28 border-t border-gray-200 pt-10 dark:border-slate-700">
      <h2 id="recursos-title" className="font-heading text-3xl font-bold tracking-tight">Recursos y ayuda por producto</h2>
      <p className="mt-3 max-w-3xl">
        Si ya usás un sistema, buscá su documentación o pedí soporte. Si estás evaluándolo, empezá con una guía y prepará una demo.
        Las guías de evaluación no sustituyen un manual de operación ni confirman la configuración de tu instalación. Al pedir soporte o una demo, indicá el producto y la versión si la conocés; no compartás contraseñas ni datos sensibles.
      </p>
      <ResourceLink href="#articulos" label="Volver a artículos del blog" />
      <nav aria-label="Elegir recurso por producto" className="my-5 flex flex-wrap gap-x-4 gap-y-1">
        {productResources.map(({ id, name }) => (
          <ResourceLink key={id} href={'#recursos-' + id} label={name} />
        ))}
      </nav>
      <div className="grid gap-4 sm:grid-cols-2">
        {productResources.map((item) => (
          <article id={'recursos-' + item.id} key={item.id} className="scroll-mt-28 rounded-xl border border-gray-200 p-5 dark:border-slate-700">
            <h3 className="text-lg font-bold">{item.name}</h3>
            <p className="mt-2 text-sm">{item.description}</p>
            <ul className="mt-3">
              <li><ResourceLink href={item.guide.href} label={item.guide.label} /></li>
              {item.documentation && <li><ResourceLink href={item.documentation.href} label={item.documentation.label} /></li>}
              {!item.documentation && <li className="mt-2 text-sm">Para instrucciones específicas de tu versión, consultá soporte.</li>}
              <li><ResourceLink href="/contact#soporte" label={'Pedir soporte de ' + item.name} kind="support" /></li>
              <li><ResourceLink href={item.productHref} label={'Conocer ' + item.name} /></li>
              <li><ResourceLink href={item.demo.href} label={item.demo.label} kind="demo" /></li>
            </ul>
          </article>
        ))}
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <section className="rounded-xl border border-gray-200 p-5 dark:border-slate-700" aria-labelledby="ayuda-general-title">
          <h3 id="ayuda-general-title" className="font-bold">Ayuda general y estado de servicios</h3>
          <p className="mt-2 text-sm">El estado se consulta en la página de monitoreo; no garantiza el funcionamiento de cada instalación ni de todos los productos.</p>
          <ul className="mt-2">
            {sharedResources.map(({ href, label }) => <li key={href}><ResourceLink href={href} label={label} kind={href.includes('#soporte') ? 'support' : 'navigation'} /></li>)}
          </ul>
        </section>
        <section className="rounded-xl border border-gray-200 p-5 dark:border-slate-700" aria-labelledby="otros-sistemas-title">
          <h3 id="otros-sistemas-title" className="font-bold">Otros sistemas</h3>
          <p className="mt-2 text-sm">La documentación de JRestaurante es independiente de Restaurante Pro. Indicá el producto y versión al pedir ayuda.</p>
          <ul className="mt-2">
            {otherDocumentation.map(({ href, label }) => <li key={href}><ResourceLink href={href} label={label} kind={href.includes('#soporte') ? 'support' : 'navigation'} /></li>)}
          </ul>
        </section>
      </div>
    </section>
  );
}

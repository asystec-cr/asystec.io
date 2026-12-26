import { supportProducts, supportWhatsAppHref } from '~/shared/data/support-directory.mjs';

const linkClass = 'inline-flex min-h-[44px] items-center rounded-md font-semibold text-blue-700 underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 dark:text-blue-300';

export const ContactIntents = () => (
  <nav aria-label="Elegí el tipo de ayuda" className="border-b border-gray-200 bg-white dark:border-slate-700 dark:bg-slate-950">
    <div className="mx-auto grid max-w-6xl gap-3 px-4 py-5 sm:grid-cols-2 sm:px-6">
      <a href="#soporte" className="rounded-xl border-2 border-blue-700 p-4 text-blue-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 dark:border-blue-400 dark:text-blue-200">
        <span className="block text-lg font-bold">Ya soy cliente · Necesito soporte</span>
        <span className="mt-1 block text-sm">Acceso, errores, documentación y estado de los sistemas.</span>
      </a>
      <a href="#coordinar-demo" className="rounded-xl border border-gray-300 p-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 dark:border-slate-600">
        <span className="block text-lg font-bold">Quiero conocer o contratar un producto</span>
        <span className="mt-1 block text-sm text-gray-700 dark:text-slate-300">Demo, cotización, implementación e integraciones.</span>
      </a>
    </div>
  </nav>
);

export default function SupportDirectory() {
  return (
    <section id="soporte" aria-labelledby="soporte-title" className="scroll-mt-32 border-t border-gray-200 bg-blue-50 py-12 dark:border-slate-700 dark:bg-slate-900">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-semibold text-blue-800 dark:text-blue-300">Ayuda técnica · Clientes existentes</p>
        <h2 id="soporte-title" className="mt-2 text-3xl font-bold">Soporte para clientes</h2>
        <p className="mt-3 max-w-3xl leading-7 text-gray-700 dark:text-slate-300">
          No necesitás pasar por ventas ni completar la solicitud de demo. Elegí tu producto o el canal general.
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <article className="rounded-xl border border-gray-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-950">
            <h3 className="text-xl font-bold">Canal general de soporte</h3>
            <a className="btn btn-primary mt-3 min-h-[44px]" href={supportWhatsAppHref()} target="_blank" rel="noopener noreferrer">Abrir WhatsApp para soporte</a>
            <p className="mt-3 text-sm text-gray-700 dark:text-slate-300">
              Horario general publicado: lunes a viernes, de 8:00 a 17:00 (Costa Rica); sábados y domingos cerrado.
              Consultá condiciones de atención de tu servicio y feriados. No implica atención humana 24/7 ni plazo garantizado.
            </p>
            <div className="flex flex-wrap gap-x-4"><a className={linkClass} href="/">Consultar información general</a><a className={linkClass} href="/terms">Canales oficiales de Factura Pro (términos)</a></div>
          </article>
          <article className="rounded-xl border border-gray-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-950">
            <h3 className="text-xl font-bold">¿Hay una incidencia de servicio?</h3>
            <p className="mt-2 text-sm">Consultá el portal oficial de estado. No se muestra un indicador en vivo en esta página; si no podés abrir el portal, escribinos.</p>
            <a className={linkClass} href="https://status.asysteccr.com" target="_blank" rel="noopener noreferrer">Consultar estado de los sistemas</a>
          </article>
        </div>
        <h3 className="mt-8 text-xl font-bold">Encontrá ayuda según tu producto</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {supportProducts.map(product => (
            <article key={product.key} className="rounded-xl border border-gray-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-950">
              <h4 className="text-lg font-bold">{product.label}</h4>
              <p className="mt-1 text-sm text-gray-700 dark:text-slate-300">{product.description}</p>
              <ul className="mt-3 space-y-1">
                {product.links.map(link => (
                  <li key={link.href}><a className={linkClass} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a></li>
                ))}
                <li><a className={linkClass} href={supportWhatsAppHref(product.key)} target="_blank" rel="noopener noreferrer">Pedir soporte de {product.label}</a></li>
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-6 rounded-xl border border-gray-200 bg-white p-4 text-sm leading-6 dark:border-slate-700 dark:bg-slate-950">
          Para reportar un caso: indicá producto, módulo, qué estabas intentando hacer, qué ocurrió y cuándo.
          Revisá el mensaje antes de enviarlo desde WhatsApp. Si necesitás enviar una captura, ocultá datos personales.
          Nunca compartás contraseñas, códigos de verificación, certificados ni llaves.
        </p>
      </div>
    </section>
  );
}

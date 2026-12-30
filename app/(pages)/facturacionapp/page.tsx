import CommercialLanding from '~/components/seo/CommercialLanding';
import { facturaProProductPage } from '~/shared/data/products/factura-pro.data';
import { buildPageMetadata } from '~/utils/seo';

export const metadata = buildPageMetadata(facturaProProductPage);

const Page = () => (
  <>
    <CommercialLanding page={facturaProProductPage} />
    <section aria-labelledby="factura-pro-practica" className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <h2 id="factura-pro-practica" className="text-xl font-bold">Practicá tu primer borrador</h2>
      <p className="mt-2">Revisá un ejemplo ficticio antes de emitir, sin guardar ni enviar comprobantes.</p>
      <a className="mt-3 inline-flex min-h-[44px] items-center font-semibold text-blue-700 underline underline-offset-4 dark:text-blue-300" href="/recursos/microtutoriales-asystec.html#borrador">Abrir microtutorial de práctica</a>
      <p className="mt-2"><a className="font-semibold text-blue-700 underline dark:text-blue-300" href="/recursos/uso-por-dispositivo.html#factura">Consultar acceso web según dispositivo</a></p>
    </section>
  </>
);

export default Page;

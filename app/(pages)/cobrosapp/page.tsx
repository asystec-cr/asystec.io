import { productDemoHref } from '~/shared/marketing/demo-contact.mjs';
import CommercialLanding from '~/components/seo/CommercialLanding';
import CobrosAbonoDemo from '~/components/widgets/CobrosAbonoDemo';
import { getPortfolioPage } from '~/shared/data/seo-landings.data';
import { buildPageMetadata } from '~/utils/seo';

const page = getPortfolioPage('cobrosapp');

if (!page) {
  throw new Error('Cobros Pro landing data is missing.');
}

export const metadata = buildPageMetadata(page);

const demoHref = productDemoHref('cobros-pro');
const pageWithDemo = {
  ...page,
  primaryCta: { ...page.primaryCta, href: demoHref },
  finalCta: page.finalCta && { ...page.finalCta, primary: { ...page.finalCta.primary, href: demoHref } },
};

const Page = () => (
  <>
    <CommercialLanding page={pageWithDemo} afterHero={<CobrosAbonoDemo />} />
    <section className="mx-auto max-w-7xl px-4 py-8 md:px-6" aria-labelledby="cobros-dispositivos">
      <h2 id="cobros-dispositivos" className="text-xl font-bold">Acceso web y aplicación móvil</h2>
      <p className="mt-2">Confirmá disponibilidad para tu dispositivo y las funciones de la versión correspondiente.</p>
      <a className="mt-3 inline-flex min-h-[44px] items-center font-semibold text-blue-700 underline dark:text-blue-300" href="/recursos/uso-por-dispositivo.html#cobros">Consultar guía de acceso por dispositivo</a>
    </section>
  </>
);

export default Page;

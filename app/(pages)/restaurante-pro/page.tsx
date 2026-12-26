import CommercialLanding from '~/components/seo/CommercialLanding';
import RestauranteFlowDemo from '~/components/widgets/RestauranteFlowDemo';
import { restauranteProProductPage } from '~/shared/data/products/restaurante-pro.data';
import { buildPageMetadata } from '~/utils/seo';

export const metadata = buildPageMetadata(restauranteProProductPage);

const Page = () => (
  <>
    <CommercialLanding page={restauranteProProductPage} />
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
      <RestauranteFlowDemo />
    </div>
  </>
);

export default Page;

import { notFound } from 'next/navigation';
import CommercialLanding from '~/components/seo/CommercialLanding';
import InventoryMigrationResource, { InventoryMigrationJump } from '~/components/widgets/InventoryMigrationResource';
import { getGuidePage, guidePages } from '~/shared/data/seo-landings.data';
import { buildPageMetadata } from '~/utils/seo';

type PageProps = {
  params: {
    slug: string;
  };
};

export const generateStaticParams = () => guidePages.map(({ slug }) => ({ slug }));

export const generateMetadata = ({ params }: PageProps) => {
  const page = getGuidePage(params.slug);

  if (!page) {
    return {};
  }

  return buildPageMetadata(page);
};

const Page = ({ params }: PageProps) => {
  const page = getGuidePage(params.slug);

  if (!page) {
    notFound();
  }

  const hasInventoryTemplate = ['como-migrar-sistema-pos', 'alternativas-excel-inventario'].includes(params.slug);

  return (
    <>
      {hasInventoryTemplate && <InventoryMigrationJump />}
      <CommercialLanding page={page} />
      {hasInventoryTemplate && <InventoryMigrationResource migrationGuide={params.slug === 'como-migrar-sistema-pos'} />}
    </>
  );
};

export default Page;

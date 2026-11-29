import { useParams } from 'react-router-dom';
import { ScaffoldPage } from '@/components/ui';

/** Scaffolding only — visual project detail will be implemented from Pencil. */
export function PortfolioDetailPage() {
  const { slug } = useParams<{ slug: string }>();

  return (
    <ScaffoldPage
      scaffoldKey="portfolioDetail"
      seoKey="portfolioDetail"
      {...(slug ? { detail: `slug: ${slug}` } : {})}
    />
  );
}

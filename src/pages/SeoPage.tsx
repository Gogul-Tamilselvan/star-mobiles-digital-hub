import SeoPageTemplate from '@/components/SeoPageTemplate';
import { seoPages, getRelatedServices } from '@/data/seoPages';
import { useParams, Navigate } from 'react-router-dom';

const SeoPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const pageData = seoPages.find(p => p.slug === slug);

  if (!pageData) {
    return <Navigate to="/404" replace />;
  }

  const relatedServices = getRelatedServices(pageData.relatedSlugs);

  return (
    <SeoPageTemplate
      title={pageData.title}
      description={pageData.description}
      keywords={pageData.keywords}
      heading={pageData.heading}
      subheading={pageData.subheading}
      content={pageData.content}
      features={pageData.features}
      relatedServices={relatedServices}
    />
  );
};

export default SeoPage;

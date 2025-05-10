import React from 'react';
import { Helmet } from 'react-helmet';
import { getToolMetadata } from '../utils/seoMetadata';

/**
 * SEO Component
 * 
 * Provides structured metadata for search engines including:
 * - Title and meta description tags
 * - Open Graph metadata
 * - Twitter card data
 * - Schema.org structured data (JSON-LD)
 * 
 * @param {Object} props
 * @param {string} props.toolSlug - URL slug of the current tool (e.g., 'merge-pdf')
 * @param {string} props.canonicalPath - Optional override for canonical URL path
 */
const SEO = ({ toolSlug, canonicalPath }) => {
  const metadata = getToolMetadata(toolSlug);
  const currentUrl = `https://bluenotary.us${canonicalPath || (toolSlug ? `/${toolSlug}` : '')}`;
  
  // Create structured data for Schema.org
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: metadata.schema.name,
    description: metadata.schema.description,
    applicationCategory: metadata.schema.applicationCategory,
    operatingSystem: metadata.schema.operatingSystem,
    offers: {
      '@type': 'Offer',
      price: metadata.schema.offers.price,
      priceCurrency: metadata.schema.offers.priceCurrency,
      availability: 'https://schema.org/InStock'
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: metadata.schema.aggregateRating.ratingValue,
      ratingCount: metadata.schema.aggregateRating.ratingCount,
      reviewCount: metadata.schema.aggregateRating.ratingCount,
      bestRating: '5',
      worstRating: '1'
    }
  };

  return (
    <Helmet>
      {/* Basic Metadata */}
      <title>{metadata.title}</title>
      <meta name="description" content={metadata.description} />

      {/* Canonical URL */}
      <link rel="canonical" href={currentUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:title" content={metadata.title} />
      <meta property="og:description" content={metadata.description} />
      <meta property="og:site_name" content="BlueNotary PDF Tools" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={metadata.title} />
      <meta name="twitter:description" content={metadata.description} />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>

      {/* Additional SEO-friendly metadata */}
      <meta name="robots" content="index, follow" />
      <meta name="author" content="BlueNotary" />
    </Helmet>
  );
};

export default SEO;
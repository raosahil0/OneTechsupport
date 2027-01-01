import { Helmet } from "react-helmet-async";
import { siteConfig } from "../../seo/siteConfig";

/**
 * Enterprise SEO Head Component powered by react-helmet-async
 */
export default function SEO({
  title,
  description,
  canonical,
  keywords,
  image = siteConfig.defaultImage,
  type = "website",
  noIndex = false,
  publishedTime,
  modifiedTime,
  children
}) {
  const hasBrandName =
    title &&
    (title.includes(siteConfig.name) ||
      title.includes("S'K ONE") ||
      title.includes("SK ONE") ||
      title.includes("SKONE"));

  const finalTitle = title
    ? hasBrandName
      ? title
      : `${title} | ${siteConfig.name}`
    : siteConfig.name;

  const finalDescription = description || siteConfig.description;
  const finalCanonical = canonical || siteConfig.url;
  const finalImage = image.startsWith("http")
    ? image
    : `${siteConfig.url}${image.startsWith("/") ? "" : "/"}${image}`;

  return (
    <Helmet>
      <html lang={siteConfig.language} />
      <title>{finalTitle}</title>
      <meta name="description" content={finalDescription} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta
        name="robots"
        content={
          noIndex
            ? "noindex, nofollow"
            : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        }
      />
      <link rel="canonical" href={finalCanonical} />
      {!noIndex && (
        <>
          <link rel="alternate" hrefLang="en-IN" href={finalCanonical} />
          <link rel="alternate" hrefLang="x-default" href={finalCanonical} />
        </>
      )}

      {/* Open Graph / Social */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={finalDescription} />
      <meta property="og:url" content={finalCanonical} />
      <meta property="og:image" content={finalImage} />
      {finalImage === siteConfig.defaultImage && (
        <>
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
        </>
      )}
      <meta property="og:image:alt" content={finalTitle} />
      <meta property="og:site_name" content={siteConfig.name} />
      <meta property="og:locale" content="en_IN" />
      {type === "article" && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {type === "article" && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={finalCanonical} />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={finalDescription} />
      <meta name="twitter:image" content={finalImage} />
      <meta name="twitter:image:alt" content={finalTitle} />

      <meta name="theme-color" content="#2563eb" />
      {children}
    </Helmet>
  );
}

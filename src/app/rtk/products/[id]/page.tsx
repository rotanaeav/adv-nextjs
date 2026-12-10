import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import SingleProductCardComponentRTK from "@/components/rtk/SingleProductCardComponentRTK";
import { getProductById } from "@/lib/services/productServerFetch";
import { siteConfig } from "@/lib/site";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    return {
      title: "Product Not Found",
      description: "The requested product could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const description =
    product.description ?? `View details and pricing for ${product.title}.`;
  const productImages = product.thumbnail
    ? [{ url: product.thumbnail, alt: product.title }]
    : product.images?.[0]
      ? [{ url: product.images[0], alt: product.title }]
      : [{ url: siteConfig.ogImage, alt: product.title }];

  return {
    title: product.title,
    description,
    alternates: {
      canonical: `/rtk/products/${id}`,
    },
    openGraph: {
      type: "website",
      title: `${product.title} | ${siteConfig.name}`,
      description,
      url: `/rtk/products/${id}`,
      images: productImages,
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.title} | ${siteConfig.name}`,
      description,
      images: productImages.map((img) => img.url),
    },
  };
}

export default function SingleProductPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<div className="p-6 text-base">Loading ...</div>}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: product.images?.length ? product.images : product.thumbnail,
    category: product.category,
    offers: {
      "@type": "Offer",
      url: `${siteConfig.url}/rtk/products/${id}`,
      priceCurrency: "USD",
      price: product.price,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SingleProductCardComponentRTK id={id} initialProduct={product} />
    </>
  );
}

import AboutClient from "@/app/components/AboutClient";

export const metadata = {
  title: "About SJ Film Production | Best Photography & Videography Studio",
  description:
    "SJ Film Production is a video and photography studio specializing in wedding shoots, product photography, ad films, maternity shoots, and cinematic storytelling across India.",
  
  keywords: [
    "film production Noida",
    "wedding photographer Noida",
    "product photography studio India",
    "ad film production company",
    "maternity shoot studio Noida",
    "cinematic video production India"
  ],

  openGraph: {
    title: "SJ Film Production | Videography & Photography Studio",
    description:
      "We capture weddings, products, films, and stories with cinematic excellence.",
    url: "https://sjfilmproduction.com/about_us",
    siteName: "SJ Film Production",
    images: [
      {
        url: "https://sjfilmproduction.com/SJ LOGO Png.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  alternates: {
    canonical: "https://sjfilmproduction.com/about_us",
  },

};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "SJ Film Production",
  image: "https://sjfilmproduction.com/SJ Logo Png.png",
  "@id": "https://sjfilmproduction.com",
  url: "https://sjfilmproduction.com",
  telephone: "+91-8882766254",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Noida",
    addressCountry: "India",
  },
  description:
    "Creative film production and photography studio in Noida offering wedding, product, maternity, and ad shoots.",
  areaServed: "India",
};

export default function Page() {
    <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
/>
  return <AboutClient />;
}
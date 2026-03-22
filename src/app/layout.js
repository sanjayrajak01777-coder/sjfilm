import "./globals.css";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

export const metadata = {
  metadataBase: new URL("https://sjfilmproduction.com"),

  title: {
    default: "SJ Film Production | Wedding, Product & Film Studio",
    template: "%s | SJ Film Production",
  },

  description:
    "SJ Film Production is a videography, photography and film studio offering wedding shoots, product photography, maternity shoots, and ad film production across India.",

  keywords: [
    "film production Noida",
    "wedding photographer Noida",
    "product photography studio India",
    "ad film production company",
    "maternity shoot Noida",
    "commercial video production India",
  ],

  authors: [{ name: "SJ Film Production" }],
  creator: "SJ Film Production",

  openGraph: {
    title: "SJ Film Production | Creative Studio",
    description:
      "Cinematic wedding shoots, product photography, and ad film production services across India.",
    url: "https://sjfilmproduction.com",
    siteName: "SJ Film Production",
    images: [
      {
        url: "/images/SJ Logo Png.png",
        width: 1200,
        height: 630,
        alt: "SJ Film Production Studio",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "SJ Film Production",
    description:
      "Wedding, product, and ad film production studio based in Noida.",
    images: ["/images/SJ Logo Png.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },

  alternates: {
    canonical: "https://sjfilmproduction.com",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "SJ Film Production",
      url: "https://sjfilmproduction.com",
      telephone: "+91-8882766254",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Noida",
        addressCountry: "India",
      },
      description:
        "Photography and film production studio in Noida specializing in weddings, product shoots, maternity shoots, and ad films.",
      sameAs: [
        "https://www.instagram.com/sjfilmproductionofficial/",
      ],
    }),
  }}
/>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
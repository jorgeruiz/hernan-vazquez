import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: null,
  },
  openGraph: {
    title: "Página no encontrada",
    url: undefined,
  },
}

export default function NotFound() {
  return (
    <section className="min-h-screen bg-navy px-5 lg:px-8 pt-28 pb-24 text-center">
      <div className="max-w-3xl mx-auto">
        <p className="section-label mb-4" style={{ color: "#93c5fd" }}>
          Error 404
        </p>
        <h1 className="heading-display text-3xl md:text-4xl font-bold text-white mb-4">
          Página no encontrada
        </h1>
        <p className="text-blue-100/85 leading-relaxed mb-8">
          La página que busca no existe o cambió de dirección.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center bg-white text-navy font-semibold px-7 py-3 rounded-full cta-primary"
        >
          Volver al inicio
        </Link>
      </div>
    </section>
  )
}

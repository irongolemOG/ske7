import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// We generate static params for standard paths or rely on dynamic rendering
export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const formattedTitle = params.slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  return (
    <main className="min-h-screen bg-slate-50 selection:bg-skeRed/30 selection:text-skeBlue pt-32">
      <Navbar />
      <div className="container mx-auto px-6 max-w-7xl py-20 pb-32 min-h-[60vh] flex flex-col justify-center items-center text-center">
        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white mb-8 border border-gray-200 shadow-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-skeRed animate-pulse" />
          <span className="text-sm font-bold tracking-wide text-skeBlue uppercase">Product Category Details</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-8">{formattedTitle}</h1>
        <p className="text-gray-600 max-w-2xl text-lg mb-12 leading-relaxed font-medium">
          Deep dive into our robust selection of {formattedTitle.toLowerCase()}. We provide industrial-grade, certified materials to ensure maximum performance for your specific applications.
        </p>
        
        <a href="/#contact" className="px-8 py-4 bg-skeRed text-white rounded-full font-bold transition-all hover:scale-105 shadow-md shadow-skeRed/30 hover:shadow-lg hover:shadow-skeRed/40">
          Request Technical Data Sheet
        </a>
      </div>
      <Footer />
    </main>
  );
}

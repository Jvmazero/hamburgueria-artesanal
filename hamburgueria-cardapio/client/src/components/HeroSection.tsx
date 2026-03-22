export default function HeroSection() {
  return (
    <section className="relative h-96 md:h-[500px] overflow-hidden bg-secondary">
      {/* Background Image */}
      <img
        src="https://d2xsxph8kpxj0f.cloudfront.net/310519663464825552/6s7fRecTaCGqYA4vzCtMxo/hero-hamburgueria_33caef7d.png"
        alt="Hero"
        className="w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <h2 className="font-display text-4xl md:text-5xl text-white mb-4 max-w-2xl">
          Hambúrgueres Artesanais de Qualidade Premium
        </h2>
        <p className="text-lg md:text-xl text-white/90 max-w-xl mb-8">
          Ingredientes selecionados, preparados com paixão e servidos com excelência
        </p>
        <a
          href="#cardapio"
          className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-colors"
        >
          Explorar Cardápio
        </a>
      </div>
    </section>
  );
}

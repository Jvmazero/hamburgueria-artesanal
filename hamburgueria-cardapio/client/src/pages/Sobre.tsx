export default function Sobre() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container py-16">
        <h1 className="font-display text-4xl md:text-5xl text-foreground mb-8">
          Sobre Nós
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="font-heading text-2xl text-foreground mb-4">
              Nossa História
            </h2>
            <p className="text-lg text-muted-foreground mb-4">
              Nascemos da paixão por hambúrgueres artesanais de qualidade premium. Desde 2018, 
              preparamos cada hambúrguer com dedicação, utilizando apenas ingredientes selecionados 
              e receitas exclusivas.
            </p>
            <p className="text-lg text-muted-foreground mb-4">
              Nosso objetivo é oferecer uma experiência gastronômica única, onde cada cliente 
              sinta o cuidado e a qualidade em cada mordida.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl text-foreground mb-4">
              Nossa Missão
            </h2>
            <p className="text-lg text-muted-foreground mb-4">
              Criar hambúrgueres artesanais que surpreendem pelo sabor, qualidade e apresentação, 
              oferecendo um serviço de entrega rápido e confiável.
            </p>
            <p className="text-lg text-muted-foreground">
              Acreditamos que um bom hambúrguer é mais que comida – é uma experiência que 
              marca momentos especiais.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-secondary rounded-lg p-8 text-center">
            <div className="text-4xl font-heading text-primary mb-4">+5 anos</div>
            <p className="text-foreground font-heading">De Experiência</p>
          </div>
          <div className="bg-secondary rounded-lg p-8 text-center">
            <div className="text-4xl font-heading text-primary mb-4">+10mil</div>
            <p className="text-foreground font-heading">Clientes Satisfeitos</p>
          </div>
          <div className="bg-secondary rounded-lg p-8 text-center">
            <div className="text-4xl font-heading text-primary mb-4">100%</div>
            <p className="text-foreground font-heading">Ingredientes Frescos</p>
          </div>
        </div>
      </div>
    </div>
  );
}

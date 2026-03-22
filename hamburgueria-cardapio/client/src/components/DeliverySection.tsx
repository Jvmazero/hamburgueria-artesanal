import { Truck, Clock, MapPin, Phone } from 'lucide-react';

export default function DeliverySection() {
  return (
    <section className="py-16 bg-secondary">
      <div className="container">
        <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-12 text-center">
          Informações de Entrega
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Delivery Info */}
          <div className="bg-white rounded-lg p-6 border border-border hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <Truck className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-heading text-lg text-foreground mb-2">Entrega Rápida</h3>
            <p className="text-sm text-muted-foreground">
              Entregamos em até 30 minutos na região central
            </p>
          </div>

          {/* Hours */}
          <div className="bg-white rounded-lg p-6 border border-border hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-heading text-lg text-foreground mb-2">Horário</h3>
            <p className="text-sm text-muted-foreground">
              Segunda a Domingo: 11h às 23h
            </p>
          </div>

          {/* Coverage Area */}
          <div className="bg-white rounded-lg p-6 border border-border hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-heading text-lg text-foreground mb-2">Cobertura</h3>
            <p className="text-sm text-muted-foreground">
              Atendemos toda a região metropolitana
            </p>
          </div>

          {/* Contact */}
          <div className="bg-white rounded-lg p-6 border border-border hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <Phone className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-heading text-lg text-foreground mb-2">Contato</h3>
            <p className="text-sm text-muted-foreground">
              (11) 99999-9999
            </p>
          </div>
        </div>

        {/* Delivery Fee Info */}
        <div className="mt-12 bg-white rounded-lg p-8 border border-border">
          <h3 className="font-heading text-xl text-foreground mb-4">Taxa de Entrega</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Região Central</p>
              <p className="text-2xl font-heading text-primary">R$ 5,00</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-2">Zona Intermediária</p>
              <p className="text-2xl font-heading text-primary">R$ 8,00</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-2">Zona Periférica</p>
              <p className="text-2xl font-heading text-primary">R$ 12,00</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

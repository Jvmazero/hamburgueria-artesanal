import { MapPin, Truck, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { toast } from 'sonner';

export default function Entrega() {
  const [formData, setFormData] = useState({
    street: '',
    number: '',
    neighborhood: '',
    city: '',
    state: '',
    zipCode: '',
    complement: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Endereço salvo com sucesso!');
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="container py-16">
        <h1 className="font-display text-4xl md:text-5xl text-foreground mb-8">
          Entrega
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Map Section */}
          <div>
            <h2 className="font-heading text-2xl text-foreground mb-6">
              Área de Cobertura
            </h2>
            <div className="w-full h-96 bg-secondary rounded-lg overflow-hidden border border-border flex items-center justify-center">
              <iframe
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1976837961576!2d-46.65390872346906!3d-23.561414367490524!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xab35da2f5ca62674!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1711100000000"
              />
            </div>
          </div>

          {/* Address Form */}
          <div>
            <h2 className="font-heading text-2xl text-foreground mb-6">
              Seu Endereço de Entrega
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Rua
                </label>
                <Input
                  type="text"
                  name="street"
                  value={formData.street}
                  onChange={handleChange}
                  placeholder="Nome da rua"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Número
                  </label>
                  <Input
                    type="text"
                    name="number"
                    value={formData.number}
                    onChange={handleChange}
                    placeholder="Número"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Complemento
                  </label>
                  <Input
                    type="text"
                    name="complement"
                    value={formData.complement}
                    onChange={handleChange}
                    placeholder="Apto, sala, etc"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Bairro
                </label>
                <Input
                  type="text"
                  name="neighborhood"
                  value={formData.neighborhood}
                  onChange={handleChange}
                  placeholder="Bairro"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Cidade
                  </label>
                  <Input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Cidade"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Estado
                  </label>
                  <Input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    placeholder="SP"
                    maxLength={2}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  CEP
                </label>
                <Input
                  type="text"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleChange}
                  placeholder="00000-000"
                  required
                />
              </div>

              <Button type="submit" className="w-full">
                Salvar Endereço
              </Button>
            </form>
          </div>
        </div>

        {/* Delivery Info */}
        <div className="bg-secondary rounded-lg p-8 mb-16">
          <h2 className="font-heading text-2xl text-foreground mb-8">
            Informações de Entrega
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Truck className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-heading text-lg text-foreground mb-2">
                  Entrega Rápida
                </h3>
                <p className="text-muted-foreground">
                  Entregamos em até 30 minutos na região central
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-heading text-lg text-foreground mb-2">
                  Horário de Funcionamento
                </h3>
                <p className="text-muted-foreground">
                  Segunda a Domingo: 11h às 23h
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-heading text-lg text-foreground mb-2">
                  Cobertura
                </h3>
                <p className="text-muted-foreground">
                  Atendemos toda a região metropolitana
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Delivery Fees */}
        <div className="bg-white border border-border rounded-lg p-8">
          <h2 className="font-heading text-2xl text-foreground mb-8">
            Taxa de Entrega
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border border-border rounded-lg p-6 text-center">
              <p className="text-sm text-muted-foreground mb-2">Região Central</p>
              <p className="text-3xl font-heading text-primary">R$ 5,00</p>
            </div>
            <div className="border border-border rounded-lg p-6 text-center">
              <p className="text-sm text-muted-foreground mb-2">Zona Intermediária</p>
              <p className="text-3xl font-heading text-primary">R$ 8,00</p>
            </div>
            <div className="border border-border rounded-lg p-6 text-center">
              <p className="text-sm text-muted-foreground mb-2">Zona Periférica</p>
              <p className="text-3xl font-heading text-primary">R$ 12,00</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

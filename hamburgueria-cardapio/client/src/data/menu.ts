export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'burgers' | 'snacks' | 'drinks' | 'desserts';
  image: string;
  badge?: string;
  rating: number;
  reviews: number;
  comments: ReviewComment[];
}

export interface ReviewComment {
  author: string;
  rating: number;
  text: string;
  date: string;
}

export const menuItems: MenuItem[] = [
  // Hambúrgueres
  {
    id: 'burger-1',
    name: 'Classic Burger',
    description: 'Hambúrguer clássico com carne 100% bovina, queijo cheddar derretido, alface fresca, tomate suculento e molho especial.',
    price: 28.90,
    category: 'burgers',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663464825552/6s7fRecTaCGqYA4vzCtMxo/burger-classic_e2d4dc65.png',
    badge: 'Mais Vendido',
    rating: 4.8,
    reviews: 342,
    comments: [
      {
        author: 'João Silva',
        rating: 5,
        text: 'Excelente qualidade! A carne é suculenta e o pão é perfeito.',
        date: '2 dias atrás'
      },
      {
        author: 'Maria Santos',
        rating: 5,
        text: 'Melhor hambúrguer da região, recomendo muito!',
        date: '5 dias atrás'
      },
      {
        author: 'Pedro Costa',
        rating: 4,
        text: 'Muito bom, chegou quente e bem embalado.',
        date: '1 semana atrás'
      }
    ]
  },
  {
    id: 'burger-2',
    name: 'Gourmet Premium',
    description: 'Duplo de carne com queijo suíço, bacon crocante, cebola caramelizada, rúcula fresca e maionese artesanal.',
    price: 42.90,
    category: 'burgers',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663464825552/6s7fRecTaCGqYA4vzCtMxo/burger-gourmet_d6486fa9.png',
    badge: 'Premium',
    rating: 4.9,
    reviews: 218,
    comments: [
      {
        author: 'Ana Paula',
        rating: 5,
        text: 'Que hambúrguer maravilhoso! Ingredientes de primeira qualidade.',
        date: '3 dias atrás'
      },
      {
        author: 'Carlos Mendes',
        rating: 5,
        text: 'Vale cada centavo. Simplesmente perfeito!',
        date: '1 semana atrás'
      }
    ]
  },
  {
    id: 'burger-3',
    name: 'Spicy Fire',
    description: 'Carne grelhada com pimenta, queijo pepper jack, jalapeños, cebola roxa, cilantro fresco e molho picante especial.',
    price: 35.90,
    category: 'burgers',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663464825552/6s7fRecTaCGqYA4vzCtMxo/burger-spicy_ed477baa.png',
    badge: 'Picante',
    rating: 4.6,
    reviews: 156,
    comments: [
      {
        author: 'Roberto Lima',
        rating: 5,
        text: 'Perfeito para quem gosta de comida apimentada!',
        date: '4 dias atrás'
      },
      {
        author: 'Fernanda Rocha',
        rating: 4,
        text: 'Muito bom, mas é bem picante mesmo.',
        date: '1 semana atrás'
      }
    ]
  },
  {
    id: 'burger-4',
    name: 'Bacon Master',
    description: 'Duplo de carne com bacon crocante, queijo americano, cebola caramelizada, bacon jam artesanal e molho especial.',
    price: 45.90,
    category: 'burgers',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663464825552/6s7fRecTaCGqYA4vzCtMxo/burger-bacon-special_86ab30ff.png',
    badge: 'Novo',
    rating: 4.7,
    reviews: 89,
    comments: [
      {
        author: 'Gustavo Alves',
        rating: 5,
        text: 'Que combinação perfeita de sabores!',
        date: '2 dias atrás'
      }
    ]
  },

  // Lanches
  {
    id: 'snack-1',
    name: 'Batata Frita Premium',
    description: 'Batata frita crocante servida com sal temperado e molho especial da casa.',
    price: 12.90,
    category: 'snacks',
    image: 'https://via.placeholder.com/500x500/FFB380/141414?text=Batata+Frita',
    rating: 4.5,
    reviews: 234,
    comments: [
      {
        author: 'Lucas Ferreira',
        rating: 5,
        text: 'Batata crocante e quentinha, excelente!',
        date: '3 dias atrás'
      }
    ]
  },
  {
    id: 'snack-2',
    name: 'Onion Rings',
    description: 'Anéis de cebola empanados e fritos, servidos com molho ranch caseiro.',
    price: 14.90,
    category: 'snacks',
    image: 'https://via.placeholder.com/500x500/FFB380/141414?text=Onion+Rings',
    rating: 4.6,
    reviews: 178,
    comments: [
      {
        author: 'Beatriz Costa',
        rating: 5,
        text: 'Muito crocante e saboroso!',
        date: '1 semana atrás'
      }
    ]
  },
  {
    id: 'snack-3',
    name: 'Chicken Tenders',
    description: 'Tiras de frango empanado e frito, servidas com batata frita e molho barbecue.',
    price: 18.90,
    category: 'snacks',
    image: 'https://via.placeholder.com/500x500/FFB380/141414?text=Chicken+Tenders',
    rating: 4.7,
    reviews: 201,
    comments: [
      {
        author: 'Thiago Mendes',
        rating: 5,
        text: 'Frango macio e suculento, recomendo!',
        date: '5 dias atrás'
      }
    ]
  },
  {
    id: 'snack-4',
    name: 'Cheese Fries',
    description: 'Batata frita coberta com queijo derretido, bacon crocante e cebola roxa.',
    price: 16.90,
    category: 'snacks',
    image: 'https://via.placeholder.com/500x500/FFB380/141414?text=Cheese+Fries',
    rating: 4.8,
    reviews: 289,
    comments: [
      {
        author: 'Patricia Silva',
        rating: 5,
        text: 'Que combinação deliciosa!',
        date: '2 dias atrás'
      }
    ]
  },

  // Bebidas
  {
    id: 'drink-1',
    name: 'Refrigerante 350ml',
    description: 'Refrigerante gelado em diversas opções: Coca-Cola, Sprite, Guaraná.',
    price: 6.90,
    category: 'drinks',
    image: 'https://via.placeholder.com/500x500/FF6B35/FFFFFF?text=Refrigerante',
    rating: 4.4,
    reviews: 412,
    comments: [
      {
        author: 'Marcelo Santos',
        rating: 5,
        text: 'Bem gelado e refrescante!',
        date: '1 dia atrás'
      }
    ]
  },
  {
    id: 'drink-2',
    name: 'Suco Natural',
    description: 'Suco natural de laranja, maçã ou melancia, preparado na hora.',
    price: 9.90,
    category: 'drinks',
    image: 'https://via.placeholder.com/500x500/FF6B35/FFFFFF?text=Suco+Natural',
    rating: 4.7,
    reviews: 156,
    comments: [
      {
        author: 'Juliana Costa',
        rating: 5,
        text: 'Suco fresco e delicioso!',
        date: '3 dias atrás'
      }
    ]
  },
  {
    id: 'drink-3',
    name: 'Milkshake',
    description: 'Milkshake cremoso nos sabores: chocolate, morango, baunilha ou caramelo.',
    price: 13.90,
    category: 'drinks',
    image: 'https://via.placeholder.com/500x500/FF6B35/FFFFFF?text=Milkshake',
    rating: 4.8,
    reviews: 267,
    comments: [
      {
        author: 'Rafael Oliveira',
        rating: 5,
        text: 'Milkshake delicioso e bem servido!',
        date: '5 dias atrás'
      }
    ]
  },
  {
    id: 'drink-4',
    name: 'Cerveja Artesanal',
    description: 'Cerveja artesanal gelada de qualidade premium, diversos estilos disponíveis.',
    price: 11.90,
    category: 'drinks',
    image: 'https://via.placeholder.com/500x500/FF6B35/FFFFFF?text=Cerveja',
    rating: 4.6,
    reviews: 198,
    comments: [
      {
        author: 'Bruno Ferreira',
        rating: 5,
        text: 'Excelente seleção de cervejas!',
        date: '1 semana atrás'
      }
    ]
  },

  // Sobremesas
  {
    id: 'dessert-1',
    name: 'Brownie Chocolate',
    description: 'Brownie quente e fudgy de chocolate belga, servido com sorvete de baunilha.',
    price: 14.90,
    category: 'desserts',
    image: 'https://via.placeholder.com/500x500/8B8B8B/FFFFFF?text=Brownie',
    rating: 4.9,
    reviews: 324,
    comments: [
      {
        author: 'Camila Rocha',
        rating: 5,
        text: 'Que brownie delicioso! Perfeito!',
        date: '2 dias atrás'
      }
    ]
  },
  {
    id: 'dessert-2',
    name: 'Sorvete Artesanal',
    description: 'Sorvete artesanal caseiro em diversos sabores: chocolate, morango, pistache.',
    price: 11.90,
    category: 'desserts',
    image: 'https://via.placeholder.com/500x500/8B8B8B/FFFFFF?text=Sorvete',
    rating: 4.7,
    reviews: 278,
    comments: [
      {
        author: 'Sophia Lima',
        rating: 5,
        text: 'Sorvete cremoso e saboroso!',
        date: '4 dias atrás'
      }
    ]
  },
  {
    id: 'dessert-3',
    name: 'Cheesecake',
    description: 'Cheesecake cremoso com calda de morango fresco, receita tradicional.',
    price: 16.90,
    category: 'desserts',
    image: 'https://via.placeholder.com/500x500/8B8B8B/FFFFFF?text=Cheesecake',
    rating: 4.8,
    reviews: 201,
    comments: [
      {
        author: 'Leonardo Gomes',
        rating: 5,
        text: 'Cheesecake perfeito, muito cremoso!',
        date: '1 semana atrás'
      }
    ]
  },
  {
    id: 'dessert-4',
    name: 'Pudim de Leite Condensado',
    description: 'Pudim caseiro de leite condensado com calda de caramelo crocante.',
    price: 9.90,
    category: 'desserts',
    image: 'https://via.placeholder.com/500x500/8B8B8B/FFFFFF?text=Pudim',
    rating: 4.6,
    reviews: 167,
    comments: [
      {
        author: 'Isabela Martins',
        rating: 5,
        text: 'Pudim delicioso, bem doce!',
        date: '3 dias atrás'
      }
    ]
  }
];

export const categories = [
  { id: 'burgers', name: 'Hambúrgueres', icon: '🍔' },
  { id: 'snacks', name: 'Lanches', icon: '🍟' },
  { id: 'drinks', name: 'Bebidas', icon: '🥤' },
  { id: 'desserts', name: 'Sobremesas', icon: '🍰' }
];

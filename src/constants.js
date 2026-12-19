export const BRAND = {
  name: 'Mármol Premium',
  tagline: 'Encimeras de mármol a medida',
  phone: '+34 600 000 000',
  whatsapp: '+34600000000',
  email: 'info@marmolpremium.es',
  address: 'Calle Ejemplo 123, Madrid, España',
};

export const MATERIALS = [
  {
    id: 'blanco-carrara',
    name: 'Blanco Carrara',
    type: 'marmol',
    description: 'Mármol italiano de vetas grises suaves. Elegancia atemporal para cualquier cocina.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&h=400&fit=crop',
    installed: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=500&fit=crop',
  },
  {
    id: 'crema-marfil',
    name: 'Crema Marfil',
    type: 'marmol',
    description: 'Tonos cálidos y uniformes. Perfecto para ambientes luminosos y acogedores.',
    image: 'https://images.unsplash.com/photo-1615971677499-5467cbab01c0?w=600&h=400&fit=crop',
    installed: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&h=500&fit=crop',
  },
  {
    id: 'negro-marquina',
    name: 'Negro Marquina',
    type: 'marmol',
    description: 'Negro profundo con vetas blancas. Sofisticación y contraste para diseños modernos.',
    image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=600&h=400&fit=crop',
    installed: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=500&fit=crop',
  },
  {
    id: 'calacatta',
    name: 'Calacatta',
    type: 'marmol',
    description: 'Mármol de lujo con vetas doradas y grises. La joya de las cocinas premium.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop',
    installed: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=500&fit=crop',
  },
  {
    id: 'gris-pulpis',
    name: 'Gris Pulpis',
    type: 'marmol',
    description: 'Gris oscuro con vetas claras. Versatilidad y elegancia en un solo material.',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&h=400&fit=crop',
    installed: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&h=500&fit=crop',
  },
  {
    id: 'emperador-oscuro',
    name: 'Emperador Oscuro',
    type: 'marmol',
    description: 'Marrón oscuro con vetas claras. Calidez natural para cocinas con carácter.',
    image: 'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=600&h=400&fit=crop',
    installed: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=500&fit=crop',
  },
  {
    id: 'blanco-macael',
    name: 'Blanco Macael',
    type: 'marmol',
    description: 'Mármol español blanco puro. Luminosidad y limpieza para baños y cocinas.',
    image: 'https://images.unsplash.com/photo-1600566752229-250ed79470f8?w=600&h=400&fit=crop',
    installed: 'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=800&h=500&fit=crop',
  },
  {
    id: 'travertino',
    name: 'Travertino',
    type: 'marmol',
    description: 'Textura única y tonos tierra. Un clásico mediterráneo para espacios con personalidad.',
    image: 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=600&h=400&fit=crop',
    installed: 'https://images.unsplash.com/photo-1600566753376-12c8ab7c5a38?w=800&h=500&fit=crop',
  },
];

export const INSPIRATION_IMAGES = [
  {
    id: 1,
    title: 'Cocina moderna con isla',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=500&fit=crop',
    material: 'Blanco Carrara',
  },
  {
    id: 2,
    title: 'Baño elegante',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=500&fit=crop',
    material: 'Calacatta',
  },
  {
    id: 3,
    title: 'Cocina rústica',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=500&fit=crop',
    material: 'Negro Marquina',
  },
  {
    id: 4,
    title: 'Encimera con fregadero integrado',
    image: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&h=500&fit=crop',
    material: 'Crema Marfil',
  },
  {
    id: 5,
    title: 'Cocina minimalista',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&h=500&fit=crop',
    material: 'Gris Pulpis',
  },
  {
    id: 6,
    title: 'Baño con encimera doble',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=500&fit=crop',
    material: 'Emperador Oscuro',
  },
];

export const PROCESS_STEPS = [
  {
    step: 1,
    title: 'Solicita presupuesto',
    description: 'Completa nuestro formulario con los datos de tu proyecto.',
    icon: 'FileTextOutlined',
  },
  {
    step: 2,
    title: 'Te contactamos',
    description: 'En menos de 48h te enviamos un presupuesto detallado.',
    icon: 'PhoneOutlined',
  },
  {
    step: 3,
    title: 'Medimos',
    description: 'Nuestro equipo toma las medidas exactas en tu hogar.',
    icon: 'ColumnWidthOutlined',
  },
  {
    step: 4,
    title: 'Fabricamos e instalamos',
    description: 'Fabricación a medida e instalación profesional.',
    icon: 'ToolOutlined',
  },
];

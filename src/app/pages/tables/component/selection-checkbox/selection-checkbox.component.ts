import { Component, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { TableModule } from 'primeng/table';
import { TooltipModule } from 'primeng/tooltip';

interface Product {
  id: string;
  code: string;
  name: string;
  description: string;
  category: string;
  quantity: number;
  price: number;
  inventoryStatus: 'INSTOCK' | 'LOWSTOCK' | 'OUTOFSTOCK';
  rating: number;
  createdAt: string;
}

@Component({
  selector: 'app-selection-checkbox',
  imports: [
    TableModule,
    TooltipModule,
    CurrencyPipe,
  ],
  templateUrl: './selection-checkbox.component.html',
  styleUrl: './selection-checkbox.component.css',
  standalone: true
})
export class SelectionCheckboxComponent {
  selectedProducts = signal<Product[]>([]);

  products: Product[] = [

    {
      id: '1000', code: 'f230fh0g3', name: 'Bamboo Watch',
      description: 'Característica: Pulsera de bambú natural hipoalergénico con movimiento de cuarzo japonés. Beneficio: Un reloj ligero y ecológico que combina estilo natural con durabilidad, perfecto para el día a día sin preocuparte por salpicaduras.',
      category: 'Accessories', quantity: 24, price: 65,
      inventoryStatus: 'INSTOCK', rating: 5,
      createdAt: '2025-01-15'
    },
    {
      id: '1001', code: 'nvklal433', name: 'Black Watch',
      description: 'Característica: Caja de acero inoxidable negro con cristal mineral resistente a rayones. Beneficio: Un reloj elegante y sofisticado que se adapta tanto a la oficina como a eventos formales, manteniendo su aspecto impecable por años.',
      category: 'Accessories', quantity: 61, price: 72,
      inventoryStatus: 'OUTOFSTOCK', rating: 4,
      createdAt: '2025-02-10'
    },
    {
      id: '1002', code: 'zz21cz3c1', name: 'Blue Band',
      description: 'Característica: Silicona hipoalergénica de grado médico con cierre de seguridad ajustable. Beneficio: Una pulsera deportiva cómoda y resistente al sudor que no irrita la piel, ideal para entrenamientos intensos y uso diario.',
      category: 'Fitness', quantity: 2, price: 79,
      inventoryStatus: 'LOWSTOCK', rating: 3,
      createdAt: '2025-03-05'
    },
    {
      id: '1003', code: '244wgerg2', name: 'Blue T-Shirt',
      description: 'Característica: Algodón orgánico peinado de 180 g/m² con costuras reforzadas dobles. Beneficio: Una prenda suave al tacto que mantiene su forma y color lavado tras lavado, brindando comodidad durante todo el día sin perder su ajuste original.',
      category: 'Clothing', quantity: 25, price: 29,
      inventoryStatus: 'INSTOCK', rating: 5,
      createdAt: '2025-01-20'
    },
    {
      id: '1004', code: 'h456wer53', name: 'Bracelet',
      description: 'Característica: Acero inoxidable 316L chapado en oro rosa con cierre de mariposa. Beneficio: Un brazalete duradero que conserva su brillo sin oxidarse ni perder color, perfecto para usar a diario sin preocuparte por el desgaste.',
      category: 'Accessories', quantity: 73, price: 15,
      inventoryStatus: 'INSTOCK', rating: 4,
      createdAt: '2025-04-12'
    },
    {
      id: '1005', code: 'av2231fw6', name: 'Brown Purse',
      description: 'Característica: Cuero genuino premium con forro interior de microfibra y 8 compartimentos organizadores. Beneficio: Una cartera espaciosa que mantiene todo organizado y accesible, mientras envejece con un aspecto único que mejora con el paso del tiempo.',
      category: 'Accessories', quantity: 0, price: 120,
      inventoryStatus: 'OUTOFSTOCK', rating: 4,
      createdAt: '2025-02-28'
    },
    {
      id: '1006', code: 'bib36pfvm', name: 'Chakra Bracelet',
      description: 'Característica: 7 piedras semipreciosas auténticas con cuentas de 8 mm ensartadas en elástico resistente. Beneficio: Una pulsera que combina la energía de los siete chakras para promover el equilibrio emocional y espiritual, con un diseño sutil y elegante.',
      category: 'Accessories', quantity: 5, price: 32,
      inventoryStatus: 'LOWSTOCK', rating: 3,
      createdAt: '2025-05-07'
    },
    {
      id: '1007', code: 'mbvjkgip5', name: 'Galaxy Earrings',
      description: 'Característica: Baño de rodio con zirconias cúbicas talladas en estrella y gancho de hipoalergénico. Beneficio: Unos aretes deslumbrantes que brillan como estrellas en la noche, ideales para ocasiones especiales sin causar molestias en pieles sensibles.',
      category: 'Accessories', quantity: 23, price: 34,
      inventoryStatus: 'INSTOCK', rating: 5,
      createdAt: '2025-03-18'
    },
    {
      id: '1008', code: 'vbb124btr', name: 'Game Controller',
      description: 'Característica: Conectividad inalámbrica Bluetooth 5.0 con batería de 1200 mAh recargable y gatillos analógicos Hall Effect. Beneficio: Juega sin interrupciones hasta 40 horas continuas con una precisión milimétrica, eliminando el problema del drift en los joysticks.',
      category: 'Electronics', quantity: 2, price: 99,
      inventoryStatus: 'LOWSTOCK', rating: 4,
      createdAt: '2025-06-01'
    },
    {
      id: '1009', code: 'cm230f032', name: 'Gaming Set',
      description: 'Característica: Teclado mecánico RGB, mouse óptico de 16000 DPI y auriculares con sonido envolvente 7.1. Beneficio: Una experiencia de juego inmersiva y profesional con respuesta táctil instantánea y audio direccional preciso para detectar cada paso del enemigo.',
      category: 'Electronics', quantity: 63, price: 299,
      inventoryStatus: 'INSTOCK', rating: 3,
      createdAt: '2025-04-22'
    },
    {
      id: '1010', code: 'plb34234v', name: 'Gold Phone Case',
      description: 'Característica: Policarbonato rígido con acabado dorado mate y bordes de TPU amortiguador de impactos. Beneficio: Protege tu teléfono de caídas de hasta 2 metros con un estilo lujoso que no se raya ni pierde color con el uso diario.',
      category: 'Accessories', quantity: 0, price: 25,
      inventoryStatus: 'OUTOFSTOCK', rating: 4,
      createdAt: '2025-01-30'
    },
    {
      id: '1011', code: '4920nnc2d', name: 'Green Earbuds',
      description: 'Característica: Controladores dinámicos de 13 mm con cancelación de ruido activa híbrida y resistencia IPX5. Beneficio: Disfruta de un audio cristalino sin ruido ambiental mientras haces ejercicio, sin preocuparte por el sudor o la lluvia ligera.',
      category: 'Electronics', quantity: 1, price: 89,
      inventoryStatus: 'LOWSTOCK', rating: 3,
      createdAt: '2025-05-15'
    },
    {
      id: '1012', code: '250vm23cc', name: 'Green T-Shirt',
      description: 'Característica: Algodón orgánico peinado de 180 g/m² con costuras reforzadas dobles. Beneficio: Una prenda suave al tacto que mantiene su forma y color lavado tras lavado, brindando comodidad durante todo el día sin perder su ajuste original.',
      category: 'Clothing', quantity: 30, price: 49,
      inventoryStatus: 'INSTOCK', rating: 5,
      createdAt: '2025-02-14'
    },
    {
      id: '1013', code: 'fldsmn31b', name: 'Grey T-Shirt',
      description: 'Característica: Mezcla de algodón orgánico con elastano que ofrece elasticidad en cuatro direcciones y secado rápido. Beneficio: Una camiseta versátil que se estira con tus movimientos y vuelve a su forma original, perfecta para viajar o el uso diario activo.',
      category: 'Clothing', quantity: 48, price: 39,
      inventoryStatus: 'INSTOCK', rating: 3,
      createdAt: '2025-03-27'
    },
    {
      id: '1014', code: 'waas1x2as', name: 'Headphones',
      description: 'Característica: Drivers de 40 mm con diafragma de berilio y almohadillas de memory foam con gel refrigerante. Beneficio: Sumérgete en un sonido de alta fidelidad con graves profundos y agudos nítidos, cómodos incluso después de horas de uso sin fatiga auditiva.',
      category: 'Electronics', quantity: 8, price: 175,
      inventoryStatus: 'LOWSTOCK', rating: 5,
      createdAt: '2025-06-10'
    },
    {
      id: '1015', code: 'vb34btbg5', name: 'Light Green T-Shirt',
      description: 'Característica: Tejido de punto suave de 200 g/m² con tratamiento antimicrobiano y protección UV 50+. Beneficio: Mantente fresco y protegido del sol incluso en los días más calurosos, con una tela que evita los malos olores durante todo el día.',
      category: 'Clothing', quantity: 34, price: 49,
      inventoryStatus: 'INSTOCK', rating: 4,
      createdAt: '2025-04-05'
    },
    {
      id: '1016', code: 'k8l6j58jl', name: 'Lime Band',
      description: 'Característica: Silicona hipoalergénica de grado médico con cierre de seguridad ajustable. Beneficio: Una pulsera deportiva cómoda y resistente al sudor que no irrita la piel, ideal para entrenamientos intensos y uso diario.',
      category: 'Fitness', quantity: 12, price: 79,
      inventoryStatus: 'INSTOCK', rating: 3,
      createdAt: '2025-05-20'
    },
    {
      id: '1017', code: 'v435nn85n', name: 'Mini Speakers',
      description: 'Característica: Altavoces estéreo de 10 W RMS con radiador pasivo dual y conexión Bluetooth 5.3 multipunto. Beneficio: Obtén un sonido potente y equilibrado en un formato portátil que puedes llevar a cualquier parte, con sincronización fácil a cualquier dispositivo.',
      category: 'Electronics', quantity: 42, price: 85,
      inventoryStatus: 'INSTOCK', rating: 4,
      createdAt: '2025-01-12'
    },
    {
      id: '1018', code: '09zx9c0zc', name: 'Painted Phone Case',
      description: 'Característica: Policarbonato rígido con impresión UV de alta definición y bordes de TPU amortiguador de impactos. Beneficio: Un diseño artístico único que no se desvanece con el tiempo mientras protege tu teléfono de caídas y raspaduras diarias.',
      category: 'Accessories', quantity: 14, price: 56,
      inventoryStatus: 'INSTOCK', rating: 5,
      createdAt: '2025-06-22'
    },
    {
      id: '1019', code: 'mnb5mb2m5', name: 'Pink Band',
      description: 'Característica: Silicona hipoalergénica de grado médico con cierre de seguridad ajustable. Beneficio: Una pulsera deportiva cómoda y resistente al sudor que no irrita la piel, ideal para entrenamientos intensos y uso diario.',
      category: 'Fitness', quantity: 63, price: 79,
      inventoryStatus: 'INSTOCK', rating: 4,
      createdAt: '2025-02-18'
    },
    {
      id: '1020', code: 'r23fwf2w3', name: 'Pink Purse',
      description: 'Característica: Cuero genuino premium con forro interior de microfibra y 8 compartimentos organizadores. Beneficio: Una cartera espaciosa que mantiene todo organizado y accesible, mientras envejece con un aspecto único que mejora con el paso del tiempo.',
      category: 'Accessories', quantity: 10, price: 110,
      inventoryStatus: 'INSTOCK', rating: 4,
      createdAt: '2025-03-10'
    },
    {
      id: '1021', code: 'pxpzczo23', name: 'Purple Band',
      description: 'Característica: Silicona hipoalergénica de grado médico con cierre de seguridad ajustable. Beneficio: Una pulsera deportiva cómoda y resistente al sudor que no irrita la piel, ideal para entrenamientos intensos y uso diario.',
      category: 'Fitness', quantity: 6, price: 79,
      inventoryStatus: 'LOWSTOCK', rating: 5,
      createdAt: '2025-04-30'
    },
    {
      id: '1022', code: '2c42cb5cm', name: 'Purple Gemstone Necklace',
      description: 'Característica: Amatista natural tallada en forma de pera con cadena de plata esterlina 925 y cierre de langosta. Beneficio: Un collar elegante que realza cualquier atuendo con el brillo único de una gema auténtica, resistente al deslustre y al desgaste diario.',
      category: 'Accessories', quantity: 62, price: 45,
      inventoryStatus: 'INSTOCK', rating: 4,
      createdAt: '2025-05-25'
    },
    {
      id: '1023', code: '5k43kkk23', name: 'Purple T-Shirt',
      description: 'Característica: Algodón orgánico peinado de 180 g/m² con costuras reforzadas dobles. Beneficio: Una prenda suave al tacto que mantiene su forma y color lavado tras lavado, brindando comodidad durante todo el día sin perder su ajuste original.',
      category: 'Clothing', quantity: 2, price: 49,
      inventoryStatus: 'LOWSTOCK', rating: 5,
      createdAt: '2025-01-08'
    },
    {
      id: '1024', code: 'lm2tny2k4', name: 'Shoes',
      description: 'Característica: Suela de caucho termoplástico antideslizante con plantilla de espuma viscoelástica de 15 mm. Beneficio: Camina durante horas sin dolor gracias a una amortiguación superior que se adapta a la forma de tu pie, con tracción segura en cualquier superficie.',
      category: 'Clothing', quantity: 0, price: 64,
      inventoryStatus: 'OUTOFSTOCK', rating: 4,
      createdAt: '2025-06-15'
    },
    {
      id: '1025', code: 'nbm5mv45n', name: 'Sneakers',
      description: 'Característica: Parte superior de malla transpirable con tecnología de amortiguación de aire en talón y punta. Beneficio: Corre y salta con total libertad sintiendo que pisas sobre nubes, mientras tus pies se mantienen frescos y secos durante todo el entrenamiento.',
      category: 'Clothing', quantity: 52, price: 78,
      inventoryStatus: 'INSTOCK', rating: 4,
      createdAt: '2025-02-22'
    },
    {
      id: '1026', code: 'zx23zc42c', name: 'Teal T-Shirt',
      description: 'Característica: Mezcla de algodón orgánico con elastano que ofrece elasticidad en cuatro direcciones y secado rápido. Beneficio: Una camiseta versátil que se estira con tus movimientos y vuelve a su forma original, perfecta para viajar o el uso diario activo.',
      category: 'Clothing', quantity: 18, price: 49,
      inventoryStatus: 'INSTOCK', rating: 5,
      createdAt: '2025-03-14'
    },
    {
      id: '1027', code: 'acvx872g2', name: 'USB Cable',
      description: 'Característica: Trenzado de nylon balístico con conectores reforzados y carga rápida de 65 W Power Delivery. Beneficio: Un cable que soporta más de 10000 flexiones sin romperse y carga tus dispositivos a máxima velocidad, olvídate de cables enredados y rotos.',
      category: 'Electronics', quantity: 0, price: 10,
      inventoryStatus: 'OUTOFSTOCK', rating: 2,
      createdAt: '2025-04-18'
    },
    {
      id: '1028', code: '125nbxc2s', name: 'Wallet',
      description: 'Característica: Cuero genuino premium con forro interior de microfibra y 8 compartimentos organizadores. Beneficio: Una cartera espaciosa que mantiene todo organizado y accesible, mientras envejece con un aspecto único que mejora con el paso del tiempo.',
      category: 'Accessories', quantity: 38, price: 55,
      inventoryStatus: 'INSTOCK', rating: 4,
      createdAt: '2025-05-05'
    },
    {
      id: '1029', code: '7gcnxc873', name: 'Wireless Mouse',
      description: 'Característica: Sensor óptico de 16000 DPI ajustable con 6 botones programables y batería de 800 mAh recargable USB-C. Beneficio: Trabaja con precisión milimétrica durante 70 días con una sola carga, personalizando cada botón para agilizar tus tareas diarias.',
      category: 'Electronics', quantity: 14, price: 45,
      inventoryStatus: 'INSTOCK', rating: 4,
      createdAt: '2025-06-28'
    },
    {
      id: '1030', code: 'ab1234cd5', name: 'Wooden Desk Lamp',
      description: 'Característica: Base de madera de haya natural con brazo articulado de aluminio y luz LED regulable de 3000K a 6000K. Beneficio: Ilumina tu espacio de trabajo con luz cálida o fría según la hora del día, reduciendo la fatiga visual y creando un ambiente acogedor y productivo.',
      category: 'Home & Garden', quantity: 22, price: 89,
      inventoryStatus: 'INSTOCK', rating: 5,
      createdAt: '2025-01-25'
    },
    {
      id: '1031', code: 'ef6789gh0', name: 'Ceramic Mug Set',
      description: 'Característica: Gres artesanal esmaltado con capacidad de 350 ml y base antideslizante de silicona removible. Beneficio: Disfruta de tus bebidas calientes o frías con un acabado suave y elegante que mantiene la temperatura, apto para microondas y lavavajillas sin perder su brillo.',
      category: 'Home & Garden', quantity: 45, price: 35,
      inventoryStatus: 'INSTOCK', rating: 4,
      createdAt: '2025-03-08'
    },
    {
      id: '1032', code: 'ij1234kl5', name: 'Yoga Mat',
      description: 'Característica: Espuma TPE ecológica de 6 mm con superficie antideslizante texturizada y bolsa de transporte incluida. Beneficio: Practica yoga con total estabilidad y comodidad en cualquier superficie, sin que la colchoneta se deslice ni se deforme, enrollable y fácil de llevar.',
      category: 'Sports', quantity: 30, price: 42,
      inventoryStatus: 'INSTOCK', rating: 4,
      createdAt: '2025-04-15'
    },
    {
      id: '1033', code: 'mn6789op0', name: 'Running Shoes',
      description: 'Característica: Mediasuela de espuma EVA con placa de fibra de carbono y suela exterior de caucho Continental. Beneficio: Correrás más rápido y con menos esfuerzo gracias al retorno de energía de la fibra de carbono, con un agarre superior incluso en superficies mojadas.',
      category: 'Sports', quantity: 18, price: 129,
      inventoryStatus: 'LOWSTOCK', rating: 5,
      createdAt: '2025-05-30'
    },
    {
      id: '1034', code: 'qr1234st5', name: 'Dumbbell Set',
      description: 'Característica: Fundición de hierro recubierta de goma vulcanizada con agarre ergonómico cromado antideslizante. Beneficio: Entrena en casa sin molestar a los vecinos gracias al recubrimiento de goma que amortigua el impacto, con un agarre cómodo que evita callos y ampollas.',
      category: 'Sports', quantity: 7, price: 89,
      inventoryStatus: 'LOWSTOCK', rating: 4,
      createdAt: '2025-06-05'
    },
    {
      id: '1035', code: 'uv6789wx0', name: 'Cookbook - Italian Cuisine',
      description: 'Característica: 250 recetas tradicionales italianas con fotografías paso a paso y papel couché de 150 g/m². Beneficio: Domina la cocina italiana desde tu casa con instrucciones claras y fotos inspiradoras, desde pastas caseras hasta postres emblemáticos explicados al detalle.',
      category: 'Books', quantity: 55, price: 28,
      inventoryStatus: 'INSTOCK', rating: 5,
      createdAt: '2025-02-05'
    },
    {
      id: '1036', code: 'yz1234ab5', name: 'Mystery Novel Collection',
      description: 'Característica: Colección de 5 novelas de suspenso en edición de bolsillo con papel libre de ácido y cubierta con relieve texturizado. Beneficio: Sumérgete en tramas fascinantes durante horas de lectura continua con un libro ligero y cómodo de sostener, perfecto para llevar a todas partes.',
      category: 'Books', quantity: 40, price: 45,
      inventoryStatus: 'INSTOCK', rating: 3,
      createdAt: '2025-04-01'
    },
    {
      id: '1037', code: 'cd6789ef0', name: 'Organic Green Tea',
      description: 'Característica: Hojas enteras de té verde Sencha orgánico certificado cosechadas en primavera y envasadas al vacío en bolsa termosellable con cierre hermético. Beneficio: Un té suave y aromático con alto contenido de antioxidantes que preserva su frescura y sabor por más tiempo, perfecto para comenzar el día con energía natural.',
      category: 'Food & Beverages', quantity: 100, price: 15,
      inventoryStatus: 'INSTOCK', rating: 4,
      createdAt: '2025-01-30'
    },
    {
      id: '1038', code: 'gh1234ij5', name: 'Dark Chocolate Box',
      description: 'Característica: Chocolate belga 70% cacao orgánico relleno de ganache artesanal, presentado en caja metálica con 12 piezas individuales y separadores de papel reciclado. Beneficio: Un placer indulgente sin culpa con alto contenido de cacao antioxidante y bajo en azúcar, ideal para regalar o consentirte en cualquier momento.',
      category: 'Food & Beverages', quantity: 65, price: 22,
      inventoryStatus: 'INSTOCK', rating: 5,
      createdAt: '2025-03-22'
    },
    {
      id: '1039', code: 'kl6789mn0', name: 'Stapler & Staple Set',
      description: 'Característica: Cuerpo de metal recubierto de goma con capacidad para 20 hojas y sistema de carga frontal con indicador de grapas restantes y base antideslizante. Beneficio: Engrapa sin esfuerzo con un diseño ergonómico que reduce la fatiga de la mano, ideal para oficinas con alto volumen de documentos por su recarga rápida y segura.',
      category: 'Office Supplies', quantity: 80, price: 12,
      inventoryStatus: 'INSTOCK', rating: 3,
      createdAt: '2025-05-12'
    },
    {
      id: '1040', code: 'op1234qr5', name: 'Notebook - Lined',
      description: 'Característica: Tapa dura forrada en tela con cierre elástico, 240 páginas de papel de 100 g/m² sin ácido, resistente a la sangría de tinta y con cinta marcapáginas de doble cara. Beneficio: Escribe y dibuja sin que la tinta traspase las hojas, con un cuaderno duradero que soporta el uso diario y mantiene tus ideas organizadas para siempre.',
      category: 'Office Supplies', quantity: 120, price: 8,
      inventoryStatus: 'INSTOCK', rating: 4,
      createdAt: '2025-06-18'
    },
    {
      id: '1041', code: 'st6789uv0', name: 'Building Blocks Set',
      description: 'Característica: 500 piezas de plástico ABS no tóxico compatibles con las principales marcas, con caja organizadora con separadores ajustables y guía de construcción ilustrada a todo color para 10 modelos diferentes. Beneficio: Horas de diversión educativa que estimulan la creatividad y la motricidad fina, con piezas seguras y fáciles de guardar que mantienen todo ordenado al terminar de jugar.',
      category: 'Toys', quantity: 28, price: 55,
      inventoryStatus: 'INSTOCK', rating: 5,
      createdAt: '2025-02-28'
    },
    {
      id: '1042', code: 'wx1234yz5', name: 'Puzzle - 1000 Pieces',
      description: 'Característica: 1000 piezas de cartón reciclado de 2 mm con acabado mate antirreflejo, impresión de alta definición con tintas vegetales y póster guía a tamaño real incluido. Beneficio: Una actividad relajante y desafiante para compartir en familia o en solitario, con piezas que encajan perfectamente y una imagen nítida que facilita el armado sin reflejos molestos.',
      category: 'Toys', quantity: 35, price: 18,
      inventoryStatus: 'INSTOCK', rating: 4,
      createdAt: '2025-04-20'
    },
    {
      id: '1043', code: 'ab6789cd0', name: 'Moisturizing Face Cream',
      description: 'Característica: Fórmula con ácido hialurónico triple peso molecular, vitamina C estabilizada y manteca de karité orgánica, en envase de vidrio opaco con bomba dosificadora sellada al vacío que preserva la integridad de los activos y evita la contaminación por contacto con el aire. Beneficio: Una hidratación profunda de 48 horas que ilumina, reafirma y protege la barrera cutánea desde la primera aplicación, con textura ligera de absorción rápida que no deja sensación grasa y es apta para todo tipo de piel, incluso las más sensibles.',
      category: 'Health & Beauty', quantity: 50, price: 32,
      inventoryStatus: 'INSTOCK', rating: 5,
      createdAt: '2025-01-18'
    },
    {
      id: '1044', code: 'ef1234gh5', name: 'Vitamin C Serum',
      description: 'Característica: Concentración de 20% de vitamina C pura estabilizada con ferúlico y vitamina E, en envase gotero de vidrio ámbar con protección UV y pipeta de precisión que evita la oxidación del activo. Beneficio: Un cutis más luminoso, uniforme y joven con reducción visible de manchas y líneas finas en solo 4 semanas, con una fórmula potente pero suave que no irrita ni sensibiliza la piel.',
      category: 'Health & Beauty', quantity: 42, price: 28,
      inventoryStatus: 'INSTOCK', rating: 4,
      createdAt: '2025-03-12'
    },
    {
      id: '1045', code: 'ij6789kl0', name: 'Car Phone Mount',
      description: 'Característica: Brazo de aleación de aluminio con base de ventosa de gel de nano adhesivo reutilizable y cabezal de sujeción con mordazas de silicona acolchadas ajustables en un solo clic, compatible con cualquier teléfono de 4 a 7 pulgadas. Beneficio: Conduce con total seguridad viendo el GPS sin quitar la vista de la carretera, con un soporte firme que no vibra ni se cae ni siquiera en los baches, y se instala en segundos sin dejar residuos pegajosos.',
      category: 'Automotive', quantity: 33, price: 19,
      inventoryStatus: 'INSTOCK', rating: 4,
      createdAt: '2025-05-08'
    },
    {
      id: '1046', code: 'mn1234op5', name: 'Microfiber Cleaning Cloth Set',
      description: 'Característica: Paño de microfibra de 300 g/m² con fibras split de 0.3 micras divididas en 8 hilos por fibra, borde sellado con láser para evitar deshilachados y sin productos químicos añadidos, lavable hasta 500 ciclos sin perder efectividad. Beneficio: Una limpieza impecable sin rayones ni pelusas en cualquier superficie desde vidrios y pantallas hasta pintura automotriz, atrapando el polvo y la suciedad en las fibras en lugar de moverlos de un lado a otro.',
      category: 'Automotive', quantity: 70, price: 14,
      inventoryStatus: 'INSTOCK', rating: 3,
      createdAt: '2025-06-30'
    },
    {
      id: '1047', code: 'qr6789st0', name: 'Smart Water Bottle',
      description: 'Característica: Aislamiento de doble pared de acero inoxidable con revestimiento de cobre al vacío, capacidad de 650 ml, tapa con infusor de frutas integrado y LED inteligente que recuerda hidratarte cada hora, compatible con todas las posavasos de coche estándar. Beneficio: Mantén tu agua helada hasta por 24 horas o tu café caliente por 12. Di adiós a las botellas sudorosas en tu bolso y disfruta de la temperatura perfecta en cualquier lugar, mientras el recordatorio inteligente te ayuda a cumplir tu meta diaria de hidratación sin esfuerzo.',
      category: 'Fitness', quantity: 20, price: 38,
      inventoryStatus: 'INSTOCK', rating: 4,
      createdAt: '2025-02-10'
    },
    {
      id: '1048', code: 'uv1234wx5', name: 'Bluetooth Speaker',
      description: 'Característica: Altavoz portátil con drivers duales de neodimio de 15 W y radiador pasivo personalizado, carcasa de silicona resistente a golpes con certificación IP67 de resistencia al agua y al polvo, batería de 5000 mAh que también funciona como power bank para cargar tu teléfono. Beneficio: Lleva tu música a cualquier parte con un sonido potente y envolvente que llena la habitación, sin miedo a la arena, el agua o los golpes. Con 20 horas de autonomía y la posibilidad de cargar tu móvil, es el compañero perfecto para playa, montaña o fiesta en casa.',
      category: 'Electronics', quantity: 15, price: 65,
      inventoryStatus: 'INSTOCK', rating: 5,
      createdAt: '2025-04-25'
    },
    {
      id: '1049', code: 'yz6789ab0', name: 'Canvas Backpack',
      description: 'Característica: Lona de algodón encerado impermeable con refuerzos de cuero genuino en las esquinas, compartimento acolchado para laptop de hasta 15.6 pulgadas, bolsillo oculto antirrobo en la espalda y hebillas de latón macizo con cierre magnético. Beneficio: Una mochila que combina estilo vintage con funcionalidad moderna, protegiendo tu equipo electrónico de la lluvia y los golpes mientras mantiene tus objetos de valor seguros y organizados. Su diseño atemporal mejora con el uso y te acompaña durante años sin pasar de moda.',
      category: 'Clothing', quantity: 26, price: 49,
      inventoryStatus: 'INSTOCK', rating: 4,
      createdAt: '2025-06-08'
    }
  ];
}

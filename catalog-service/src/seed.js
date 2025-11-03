import Product from './models/Product.js';

export const seedProducts = async () => {
  const count = await Product.count();
  if (count > 0) return;

  await Product.bulkCreate([
    {
      nome: 'Camisa Flamengo 2025',
      descricao: 'Camisa oficial do Flamengo, temporada 2025.',
      preco: 299.9,
      esporte: 'Futebol',
      estoque: 20,
      imagem_url: 'https://th.bing.com/th/id/R.7708f3301c432d70974ef8defdec80d1?rik=kbfMtR%2bJNHjh6Q&pid=ImgRaw&r=0'
    },
    {
      nome: 'Camisa Lakers 2025',
      descricao: 'Camisa oficial do Los Angeles Lakers, edição 2025.',
      preco: 349.9,
      esporte: 'Basquete',
      estoque: 15,
      imagem_url: 'https://tse4.mm.bing.net/th/id/OIP.agmLz6qbjSt9_WU6YJv5EwHaJQ?rs=1&pid=ImgDetMain&o=7&rm=3'
    },
    {
      nome: 'Camisa Ferrari F1 2025',
      descricao: 'Camisa oficial Ferrari Formula 1, coleção 2025.',
      preco: 499.9,
      esporte: 'Automobilismo',
      estoque: 10,
      imagem_url: 'https://tse4.mm.bing.net/th/id/OIP.C8RiuqIr80uCAHdS-0UPigHaHa?rs=1&pid=ImgDetMain&o=7&rm=3'
    }
  ]);

  console.log('Produtos padrão inseridos no Catalog DB');
};

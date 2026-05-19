import { Lead, MessageTemplate, DashboardStats, Goal, User } from '../types';

export const mockUser: User = {
  id: '1',
  name: 'João Silva',
  email: 'joao@exemplo.com',
  plan: 'free',
  trialDaysLeft: 4,
  trialStarted: '2024-01-01',
};

export const mockStats: DashboardStats = {
  messagesSentToday: 0,
  messagesTotalMonth: 0,
  repliesReceived: 0,
  responseRate: 0,
  clientsClosed: 0,
  savedLeads: 0,
  hotLeads: 0,
  opportunities: 0,
};

export const mockGoals: Goal[] = [
  { id: '1', label: 'Mensagens enviadas hoje', current: 0, target: 50, type: 'messages' },
  { id: '2', label: 'Respostas recebidas', current: 0, target: 200, type: 'replies' },
  { id: '3', label: 'Clientes fechados', current: 0, target: 15, type: 'clients' },
];

export const mockLeads: Lead[] = [
  {
    id: '1',
    name: 'Barbearia do Zé',
    phone: '(44) 99801-2345',
    whatsapp: '5544998012345',
    address: 'Rua das Flores, 123 - Centro',
    city: 'Maringá',
    category: 'Barbearia',
    rating: 4.2,
    reviewCount: 18,
    hasWebsite: false,
    hasInstagram: true,
    instagram: '@barbearia_ze',
    instagramFollowers: 210,
    lastInstagramPost: '4 meses atrás',
    photos: 2,
    score: 'hot',
    scoreLabel: 'Lead Quente',
    opportunity: 'Alta chance de conversão',
    status: 'new',
    isFavorite: false,
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Restaurante Sabor Caseiro',
    phone: '(44) 3222-5678',
    whatsapp: '5544322256780',
    address: 'Av. Colombo, 456 - Zona 07',
    city: 'Maringá',
    category: 'Restaurante',
    rating: 4.7,
    reviewCount: 89,
    hasWebsite: false,
    hasInstagram: false,
    photos: 5,
    score: 'hot',
    scoreLabel: 'Lead Quente',
    opportunity: 'Empresa sem presença digital',
    status: 'sent',
    isFavorite: true,
    contactedAt: '2024-01-14',
    createdAt: '2024-01-14',
  },
  {
    id: '3',
    name: 'Academia FitLife',
    phone: '(44) 99955-3210',
    whatsapp: '5544999553210',
    address: 'Rua Pioneiro, 789 - Jardim Alvorada',
    city: 'Maringá',
    category: 'Academia',
    rating: 3.8,
    reviewCount: 42,
    hasWebsite: true,
    website: 'fitlife.com.br',
    hasInstagram: true,
    instagram: '@fitlife_maringa',
    instagramFollowers: 890,
    lastInstagramPost: '2 meses atrás',
    photos: 8,
    score: 'medium',
    scoreLabel: 'Lead Médio',
    opportunity: 'Instagram abandonado há 2 meses',
    status: 'replied',
    isFavorite: false,
    contactedAt: '2024-01-13',
    notes: 'Mostrou interesse em melhorar o Instagram',
    createdAt: '2024-01-13',
  },
  {
    id: '4',
    name: 'Adega do Vinho Bom',
    phone: '(44) 3025-1234',
    whatsapp: '5544302512340',
    address: 'Rua Iguaçu, 321 - Centro',
    city: 'Sarandi',
    category: 'Adega',
    rating: 4.5,
    reviewCount: 31,
    hasWebsite: false,
    hasInstagram: false,
    photos: 1,
    score: 'hot',
    scoreLabel: 'Lead Quente',
    opportunity: 'Nenhuma presença digital detectada',
    status: 'interested',
    isFavorite: true,
    contactedAt: '2024-01-12',
    notes: 'Quer criar site e Instagram. Retornar na segunda.',
    createdAt: '2024-01-12',
  },
  {
    id: '5',
    name: 'Clínica Odonto Sorrir',
    phone: '(44) 3222-9876',
    whatsapp: '5544322298760',
    address: 'Av. Mauá, 654 - Zona 01',
    city: 'Maringá',
    category: 'Odontologia',
    rating: 4.9,
    reviewCount: 156,
    hasWebsite: true,
    website: 'odonto-sorrir.com.br',
    hasInstagram: true,
    instagram: '@odonto_sorrir',
    instagramFollowers: 2100,
    lastInstagramPost: '3 dias atrás',
    photos: 24,
    score: 'cold',
    scoreLabel: 'Lead Frio',
    opportunity: 'Presença digital ativa',
    status: 'no_interest',
    isFavorite: false,
    createdAt: '2024-01-11',
  },
  {
    id: '6',
    name: 'Pizzaria Don Mario',
    phone: '(43) 3324-5678',
    whatsapp: '5543332456780',
    address: 'Rua Sergipe, 99 - Centro',
    city: 'Londrina',
    category: 'Pizzaria',
    rating: 4.1,
    reviewCount: 67,
    hasWebsite: false,
    hasInstagram: true,
    instagram: '@pizzaria_don_mario',
    instagramFollowers: 340,
    lastInstagramPost: '6 meses atrás',
    photos: 3,
    score: 'hot',
    scoreLabel: 'Lead Quente',
    opportunity: 'Instagram abandonado, sem site',
    status: 'new',
    isFavorite: false,
    createdAt: '2024-01-15',
  },
  {
    id: '7',
    name: 'Salão Beleza & Arte',
    phone: '(44) 99701-5432',
    whatsapp: '5544997015432',
    address: 'Rua Mandacaru, 234 - Zona 08',
    city: 'Maringá',
    category: 'Salão de Beleza',
    rating: 4.4,
    reviewCount: 28,
    hasWebsite: false,
    hasInstagram: true,
    instagram: '@beleza_arte_mga',
    instagramFollowers: 520,
    lastInstagramPost: '3 meses atrás',
    photos: 4,
    score: 'hot',
    scoreLabel: 'Lead Quente',
    opportunity: 'Alta chance de conversão',
    status: 'client',
    isFavorite: true,
    contactedAt: '2024-01-10',
    notes: 'Fechou contrato! Site + Instagram R$1.200',
    createdAt: '2024-01-10',
  },
  {
    id: '8',
    name: 'Pet Shop Amigo Fiel',
    phone: '(44) 3228-6543',
    whatsapp: '5544322865430',
    address: 'Rua Duque de Caxias, 456',
    city: 'Maringá',
    category: 'Pet Shop',
    rating: 3.9,
    reviewCount: 22,
    hasWebsite: false,
    hasInstagram: false,
    photos: 0,
    score: 'hot',
    scoreLabel: 'Lead Quente',
    opportunity: 'Nenhuma presença digital detectada',
    status: 'new',
    isFavorite: false,
    createdAt: '2024-01-15',
  },
  {
    id: '9',
    name: 'Farmácia Popular Saúde',
    phone: '(44) 3321-7890',
    whatsapp: '5544332178900',
    address: 'Av. Herval, 789 - Centro',
    city: 'Sarandi',
    category: 'Farmácia',
    rating: 4.6,
    reviewCount: 203,
    hasWebsite: true,
    website: 'farmaciaPopularsaude.com.br',
    hasInstagram: true,
    instagram: '@farmacia_popular_saude',
    instagramFollowers: 3400,
    lastInstagramPost: '1 semana atrás',
    photos: 15,
    score: 'cold',
    scoreLabel: 'Lead Frio',
    opportunity: 'Presença digital razoável',
    status: 'no_interest',
    isFavorite: false,
    createdAt: '2024-01-11',
  },
  {
    id: '10',
    name: 'Mecânica do Zinho',
    phone: '(44) 99822-3456',
    whatsapp: '5544998223456',
    address: 'Rua Industrial, 1200 - Zona Industrial',
    city: 'Maringá',
    category: 'Mecânica',
    rating: 4.3,
    reviewCount: 54,
    hasWebsite: false,
    hasInstagram: false,
    photos: 2,
    score: 'hot',
    scoreLabel: 'Lead Quente',
    opportunity: 'Alta chance de conversão',
    status: 'sent',
    isFavorite: false,
    contactedAt: '2024-01-14',
    createdAt: '2024-01-14',
  },
  {
    id: '11',
    name: 'Lanchonete Rápida',
    phone: '(44) 3229-1234',
    whatsapp: '5544322912340',
    address: 'Rua Espírito Santo, 345',
    city: 'Maringá',
    category: 'Lanchonete',
    rating: 3.5,
    reviewCount: 11,
    hasWebsite: false,
    hasInstagram: false,
    photos: 1,
    score: 'medium',
    scoreLabel: 'Lead Médio',
    opportunity: 'Possível oportunidade',
    status: 'new',
    isFavorite: false,
    createdAt: '2024-01-15',
  },
  {
    id: '12',
    name: 'Studio Fotografia Arte',
    phone: '(43) 99633-4567',
    whatsapp: '5543996334567',
    address: 'Rua Florianópolis, 67 - Centro',
    city: 'Londrina',
    category: 'Fotografia',
    rating: 4.8,
    reviewCount: 37,
    hasWebsite: false,
    hasInstagram: true,
    instagram: '@studio_arte_foto',
    instagramFollowers: 1200,
    lastInstagramPost: '1 mês atrás',
    photos: 6,
    score: 'medium',
    scoreLabel: 'Lead Médio',
    opportunity: 'Site ausente, Instagram parado',
    status: 'new',
    isFavorite: false,
    createdAt: '2024-01-15',
  },
];

export const mockTemplates: MessageTemplate[] = [
  {
    id: '1',
    name: 'Proposta de Site',
    content: `Olá {nome}! 👋

Vi que sua {nicho} em {cidade} ainda não possui um site profissional, e acredito que isso pode estar fazendo vocês perderem clientes diariamente.

Trabalho criando sites modernos para empresas da sua região, ajudando a aumentar a confiança e atrair mais clientes pelo Google. 🚀

Posso te mostrar um exemplo feito especialmente para sua {nicho}?

Teria 5 minutos para bater um papo?`,
    createdAt: '2024-01-01',
    usageCount: 89,
  },
  {
    id: '2',
    name: 'Presença Digital Fraca',
    content: `Oi {nome}! Tudo bem? 😊

Notei que a {nicho} de vocês em {cidade} tem um ótimo potencial, mas a presença digital poderia estar trabalhando muito mais a seu favor.

Com um site otimizado + Instagram ativo, negócios como o seu costumam aumentar o movimento em até 40%.

Já ajudei outras empresas em {cidade} a conseguir novos clientes todo mês pela internet. Posso mostrar como? 📈`,
    createdAt: '2024-01-02',
    usageCount: 54,
  },
  {
    id: '3',
    name: 'Instagram Abandonado',
    content: `Olá {nome}! 👋

Vi o Instagram da {nicho} de vocês e percebi que faz um tempo que não tem postagens novas.

Instagram ativo é uma das formas mais eficientes de atrair clientes em {cidade} hoje em dia – especialmente com os reels!

Tenho uma estratégia específica para {nicho} que tem dado resultados incríveis. Posso te apresentar? 🎯`,
    createdAt: '2024-01-03',
    usageCount: 41,
  },
  {
    id: '4',
    name: 'Follow-up',
    content: `Oi {nome}! Sou eu de novo. 😄

Só queria saber se tiveram a chance de pensar na proposta que mandei sobre o site para a {nicho} de vocês.

Essa semana tenho uma abertura na agenda para {cidade} e posso já mostrar um layout pronto para vocês! 

Tem interesse?`,
    createdAt: '2024-01-04',
    usageCount: 28,
  },
];

export const nicheOptions = [
  'Academia', 'Adega', 'Advocacia', 'Agropecuária', 'Arquitetura',
  'Auto Elétrica', 'Barbearia', 'Borracharia', 'Buffet', 'Clínica',
  'Conserto Eletrônico', 'Consultório', 'Contabilidade', 'Dentista',
  'Distribuidora', 'Escola', 'Estética', 'Farmácia', 'Fotografia',
  'Hotel', 'Imobiliária', 'Lanchonete', 'Lavanderia', 'Loja de Roupas',
  'Mecânica', 'Mercearia', 'Odontologia', 'Panificadora', 'Pet Shop',
  'Pizzaria', 'Restaurante', 'Salão de Beleza', 'Sorveteria', 'Supermercado',
  'Vidraçaria'
];

export const cityOptions = [
  // Acre
  'Rio Branco', 'Cruzeiro do Sul', 'Sena Madureira', 'Tarauacá', 'Feijó',
  // Alagoas
  'Maceió', 'Arapiraca', 'Palmeira dos Índios', 'Rio Largo', 'Penedo', 'União dos Palmares', 'São Miguel dos Campos', 'Delmiro Gouveia',
  // Amapá
  'Macapá', 'Santana', 'Laranjal do Jari', 'Oiapoque', 'Porto Grande',
  // Amazonas
  'Manaus', 'Parintins', 'Itacoatiara', 'Manacapuru', 'Coari', 'Tefé', 'Tabatinga', 'Maués', 'Humaitá', 'Eirunepé',
  // Bahia
  'Salvador', 'Feira de Santana', 'Vitória da Conquista', 'Camaçari', 'Itabuna', 'Juazeiro', 'Lauro de Freitas', 'Ilhéus', 'Jequié', 'Barreiras', 'Alagoinhas', 'Porto Seguro', 'Simões Filho', 'Teixeira de Freitas', 'Paulo Afonso', 'Luís Eduardo Magalhães', 'Eunápolis', 'Serrinha', 'Cruz das Almas', 'Santo Antônio de Jesus',
  // Ceará
  'Fortaleza', 'Caucaia', 'Juazeiro do Norte', 'Maracanaú', 'Sobral', 'Crato', 'Itapipoca', 'Maranguape', 'Iguatu', 'Quixadá', 'Pacatuba', 'Canindé', 'Russas', 'Crateús', 'Aquiraz',
  // Distrito Federal
  'Brasília', 'Ceilândia', 'Taguatinga', 'Plano Piloto', 'Samambaia', 'Águas Claras', 'Gama', 'Sobradinho', 'Recanto das Emas', 'Santa Maria',
  // Espírito Santo
  'Vitória', 'Vila Velha', 'Cariacica', 'Serra', 'Linhares', 'Cachoeiro de Itapemirim', 'Colatina', 'Guarapari', 'São Mateus', 'Aracruz',
  // Goiás
  'Goiânia', 'Aparecida de Goiânia', 'Anápolis', 'Rio Verde', 'Luziânia', 'Águas Lindas de Goiás', 'Valparaíso de Goiás', 'Trindade', 'Formosa', 'Novo Gama', 'Catalão', 'Jataí', 'Senador Canedo', 'Itumbiara', 'Caldas Novas',
  // Maranhão
  'São Luís', 'Imperatriz', 'São José de Ribamar', 'Timon', 'Caxias', 'Codó', 'Paço do Lumiar', 'Açailândia', 'Bacabal', 'Balsas',
  // Mato Grosso
  'Cuiabá', 'Várzea Grande', 'Rondonópolis', 'Sinop', 'Tangará da Serra', 'Cáceres', 'Sorriso', 'Lucas do Rio Verde', 'Barra do Garças', 'Alta Floresta',
  // Mato Grosso do Sul
  'Campo Grande', 'Dourados', 'Três Lagoas', 'Corumbá', 'Ponta Porã', 'Naviraí', 'Nova Andradina', 'Aquidauana', 'Sidrolândia', 'Paranaíba',
  // Minas Gerais
  'Belo Horizonte', 'Uberlândia', 'Contagem', 'Juiz de Fora', 'Betim', 'Montes Claros', 'Ribeirão das Neves', 'Uberaba', 'Governador Valadares', 'Ipatinga', 'Sete Lagoas', 'Divinópolis', 'Santa Luzia', 'Ibirité', 'Poços de Caldas', 'Patos de Minas', 'Pouso Alegre', 'Teófilo Otoni', 'Barbacena', 'Sabará', 'Varginha', 'Conselheiro Lafaiete', 'Lavras', 'Itabira', 'Muriaé', 'Araguari', 'Ituiutaba', 'Passos', 'Coronel Fabriciano', 'Nova Lima',
  // Pará
  'Belém', 'Ananindeua', 'Santarém', 'Marabá', 'Parauapebas', 'Castanhal', 'Abaetetuba', 'Cametá', 'Bragança', 'Altamira', 'Tucuruí', 'Marituba',
  // Paraíba
  'João Pessoa', 'Campina Grande', 'Santa Rita', 'Patos', 'Bayeux', 'Sousa', 'Cajazeiras', 'Cabedelo', 'Guarabira',
  // Paraná
  'Curitiba', 'Londrina', 'Maringá', 'Ponta Grossa', 'Cascavel', 'São José dos Pinhais', 'Foz do Iguaçu', 'Colombo', 'Guarapuava', 'Paranaguá', 'Araucária', 'Toledo', 'Apucarana', 'Pinhais', 'Campo Largo', 'Almirante Tamandaré', 'Umuarama', 'Piraquara', 'Sarandi', 'Fazenda Rio Grande', 'Cambé', 'Paranavaí', 'Francisco Beltrão', 'Cianorte', 'Rolândia', 'Campo Mourão', 'Pato Branco', 'Castro', 'Telêmaco Borba', 'União da Vitória', 'Irati', 'Cornélio Procópio', 'Medianeira', 'Dois Vizinhos', 'Marechal Cândido Rondon', 'Arapongas', 'Ibiporã', 'Wenceslau Braz', 'Bandeirantes', 'Ivaiporã', 'Jacarezinho', 'Laranjeiras do Sul',
  // Pernambuco
  'Recife', 'Caruaru', 'Olinda', 'Petrolina', 'Paulista', 'Jaboatão dos Guararapes', 'Gravatá', 'Garanhuns', 'Santa Cruz do Capibaribe', 'Cabo de Santo Agostinho', 'Camaragibe', 'Vitória de Santo Antão', 'Abreu e Lima',
  // Piauí
  'Teresina', 'Parnaíba', 'Picos', 'Piripiri', 'Floriano', 'Campo Maior',
  // Rio de Janeiro
  'Rio de Janeiro', 'São Gonçalo', 'Duque de Caxias', 'Nova Iguaçu', 'Niterói', 'Belford Roxo', 'Campos dos Goytacazes', 'São João de Meriti', 'Petrópolis', 'Volta Redonda', 'Magé', 'Itaboraí', 'Macaé', 'Mesquita', 'Cabo Frio', 'Nilópolis', 'Angra dos Reis', 'Nova Friburgo', 'Barra Mansa', 'Teresópolis',
  // Rio Grande do Norte
  'Natal', 'Mossoró', 'Parnamirim', 'São Gonçalo do Amarante', 'Macaíba', 'Ceará-Mirim', 'Caicó', 'Currais Novos', 'Açu',
  // Rio Grande do Sul
  'Porto Alegre', 'Caxias do Sul', 'Pelotas', 'Canoas', 'Santa Maria', 'Gravataí', 'Viamão', 'Novo Hamburgo', 'São Leopoldo', 'Rio Grande', 'Alvorada', 'Passo Fundo', 'Sapucaia do Sul', 'Uruguaiana', 'Santa Cruz do Sul', 'Cachoeirinha', 'Bagé', 'Bento Gonçalves', 'Erechim', 'Sapiranga', 'Montenegro', 'Lajeado', 'Santa Rosa', 'Farroupilha', 'Santo Ângelo', 'Alegrete', 'Ijuí', 'Cachoeira do Sul', 'Vacaria', 'Santana do Livramento',
  // Rondônia
  'Porto Velho', 'Ji-Paraná', 'Ariquemes', 'Vilhena', 'Cacoal', 'Rolim de Moura', 'Guajará-Mirim',
  // Roraima
  'Boa Vista', 'Rorainópolis', 'Caracaraí',
  // Santa Catarina
  'Florianópolis', 'Joinville', 'Blumenau', 'São José', 'Criciúma', 'Chapecó', 'Itajaí', 'Jaraguá do Sul', 'Palhoça', 'Balneário Camboriú', 'Biguaçu', 'Camboriú', 'Brusque', 'Tubarão', 'Caçador', 'Concórdia', 'Lages', 'São Bento do Sul', 'Araranguá', 'Navegantes', 'Mafra', 'Canoinhas', 'Gaspar', 'Imbituba', 'Tijucas',
  // São Paulo
  'São Paulo', 'Guarulhos', 'Campinas', 'São Bernardo do Campo', 'Santo André', 'Osasco', 'São José dos Campos', 'Ribeirão Preto', 'Sorocaba', 'Mauá', 'Santos', 'Mogi das Cruzes', 'São José do Rio Preto', 'Diadema', 'Jundiaí', 'Carapicuíba', 'Piracicaba', 'Bauru', 'Itaquaquecetuba', 'São Vicente', 'Franca', 'Guarujá', 'Limeira', 'Taubaté', 'Suzano', 'Praia Grande', 'Taboão da Serra', 'Sumaré', 'Barueri', 'Embu das Artes', 'Caçapava', 'São Carlos', 'Araraquara', 'Cotia', 'Americana', 'Marília', 'Presidente Prudente', 'Indaiatuba', 'Araçatuba', 'Hortolândia', 'São Caetano do Sul', 'Jacareí', 'Itapevi', 'Itu', 'Ourinhos', 'Botucatu', 'Pindamonhangaba', 'Aparecida', 'Araras', 'São João da Boa Vista', 'Catanduva', 'Itapecerica da Serra', 'Santana de Parnaíba', 'Sertãozinho', 'Valinhos', 'Rio Claro', 'Cubatão', 'Birigui', 'Cajamar', 'Guaratinguetá', 'Votuporanga', 'Leme', 'Bragança Paulista', 'Ribeirão Pires', 'Santo André', 'Votorantim', 'Ferraz de Vasconcelos',
  // Sergipe
  'Aracaju', 'Nossa Senhora do Socorro', 'Lagarto', 'Itabaiana', 'São Cristóvão', 'Estância', 'Tobias Barreto',
  // Tocantins
  'Palmas', 'Araguaína', 'Gurupi', 'Porto Nacional', 'Paraíso do Tocantins',
];

export const chartData = [
  { name: 'Seg', mensagens: 8, respostas: 2 },
  { name: 'Ter', mensagens: 15, respostas: 4 },
  { name: 'Qua', mensagens: 12, respostas: 3 },
  { name: 'Qui', mensagens: 20, respostas: 7 },
  { name: 'Sex', mensagens: 18, respostas: 5 },
  { name: 'Sáb', mensagens: 25, respostas: 8 },
  { name: 'Dom', mensagens: 23, respostas: 6 },
];

export const nicheStatsData = [
  { nicho: 'Barbearia', taxa: 38, leads: 24 },
  { nicho: 'Restaurante', taxa: 29, leads: 41 },
  { nicho: 'Academia', taxa: 32, leads: 18 },
  { nicho: 'Salão', taxa: 41, leads: 29 },
  { nicho: 'Mecânica', taxa: 25, leads: 33 },
  { nicho: 'Pet Shop', taxa: 35, leads: 17 },
];

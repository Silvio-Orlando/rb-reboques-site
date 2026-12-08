/**
 * Conteúdo do site da RB Reboques & Soldas.
 * O site não mostra valores: os preços ficam só na aplicação de orçamento.
 */

/**
 * Endereço da aplicação de orçamento (gera o PDF).
 * Padrão: https://rbreboques.lauds.tech/ . Para trocar sem mexer no código, defina VITE_ORCAMENTO_URL
 * no .env ou nas Build Variables do Coolify.
 */
const URL_APP = import.meta.env.VITE_ORCAMENTO_URL || "https://rbreboques.lauds.tech/";

export const EMPRESA = {
  nome: "RB Reboques & Soldas",
  razaoSocial: "RB Reboques Carretinhas e Soldas LTDA - ME",
  telefone: "(47) 99221-3580",
  whatsapp: "5547992213580", // só números, com DDI e DDD
  email: "rbengatesecarretinhas@gmail.com",
  endereco: "Rua Werner Duwe, 1429, Fundos",
  bairroCidade: "Badenfurt, Blumenau - SC",
  cep: "89070-700",
  instagram: "", // ex.: "https://instagram.com/rbreboques" (vazio = oculto)
};

export const enderecoCompleto = `${EMPRESA.endereco} – ${EMPRESA.bairroCidade}, CEP ${EMPRESA.cep}`;
export const mapsBusca = encodeURIComponent(`${EMPRESA.endereco}, ${EMPRESA.bairroCidade}, ${EMPRESA.cep}`);
export const linkMaps = `https://www.google.com/maps/search/?api=1&query=${mapsBusca}`;
export const linkTelefone = `tel:+${EMPRESA.whatsapp}`;
export const linkWhatsApp = (texto = "Olá! Vim pelo site da RB Reboques & Soldas e gostaria de mais informações.") =>
  `https://wa.me/${EMPRESA.whatsapp}?text=${encodeURIComponent(texto)}`;

export const ORCAMENTO_URL = URL_APP || linkWhatsApp("Olá! Vim pelo site e gostaria de fazer um orçamento.");

export const SERVICOS = [
  {
    id: "engates",
    icon: "hitch",
    titulo: "Engates",
    resumo: "Engates para carros, SUVs, pick-ups, utilitários e caminhões, com instalação e revisão.",
    itens: [
      ["Engate fixo", "Engate com bola fixa, acompanha tomada."],
      ["Engate reforçado para pick-up e utilitários", "Estrutura reforçada para cargas maiores."],
      ["Engate removível", "Bola desmontável: some quando você não está rebocando."],
      ["Engate para caminhão", "Engate de alta capacidade para caminhões."],
      ["Revisão e reaperto de engate", "Inspeção da fixação, da solda e da parte elétrica."],
    ],
  },
  {
    id: "carretinhas",
    icon: "trailer",
    titulo: "Carretinhas",
    resumo: "Fabricação própria em 8 medidas, entregues com a documentação para o primeiro emplacamento.",
    itens: [
      ["8 medidas", "De 1,30 x 1,00 m até 3,00 x 1,40 m, na versão padrão ou reforçada."],
      ["Iluminação em LED", "Sistema elétrico completo com lanternas de LED."],
      ["Pneus aro 13 e feixe de molas", "Rodagem firme para o dia a dia e para viagens."],
      ["Assoalho tratado", "Madeira de pinus tratado ou compensado naval."],
      ["Documentação inclusa", "Nota fiscal necessária para o primeiro emplacamento."],
    ],
  },
  {
    id: "pecas",
    icon: "parts",
    titulo: "Peças e acessórios",
    resumo: "Reposição para o seu engate e a sua carretinha, com a peça certa para cada modelo.",
    itens: [
      ["Munheca, bola e chapa de engate", "Acoplamento e fixação da carretinha."],
      ["Tomadas macho e fêmea", "Ligação da sinalização entre o veículo e a carretinha."],
      ["Lanternas e luz de placa em LED", "Sinalização traseira mais visível e econômica."],
      ["Feixe de molas", "Feixes de 4 e 5 lâminas."],
      ["Paralamas", "Paralamas de plástico ou de ferro."],
    ],
  },
  {
    id: "manutencao",
    icon: "wrench",
    titulo: "Manutenção e reforma",
    resumo: "Deixe sua carretinha segura, regular e com cara de nova, da revisão à reforma completa.",
    itens: [
      ["Revisão geral", "Check-up da estrutura, rodagem, engate e sinalização."],
      ["Amortecedores, embuchamento e rolamentos", "Rodagem silenciosa, firme e sem folga."],
      ["Suspensão e feixe de molas", "Troca ou reforço do feixe, jumelos e grampos."],
      ["Elétrica, assoalho e laterais", "Lanternas, chicote, troca de assoalho e grades."],
      ["Pintura e reforma completa", "Tratamento anticorrosivo, pintura e reforma numa só entrega."],
    ],
  },
  {
    id: "solda",
    icon: "flame",
    titulo: "Serviços de solda",
    resumo: "Solda com acabamento profissional, corte, prensa, dobra e fabricação sob medida.",
    itens: [
      ["Solda MIG", "Aço carbono para estruturas, chassis e peças em geral."],
      ["Solda oxigênio", "Solda oxiacetilênica para peças e reparos."],
      ["Corte com maçarico", "Corte de chapas e perfis metálicos."],
      ["Prensa e dobradeira de chapa", "Serviços em peças, componentes e chapas."],
      ["Reparos e fabricação sob medida", "Trincas, suportes, racks, bagageiros e estruturas."],
    ],
  },
];

/** Medidas das carretinhas, em metros (comprimento x largura). */
export const CARRETINHAS = [
  { id: "130x100", c: 1.3, l: 1.0, nome: "Compacta", uso: "Bagagem, camping e pequenas cargas." },
  { id: "160x100", c: 1.6, l: 1.0, nome: "Prática", uso: "Mais espaço sem perder a praticidade." },
  { id: "180x120", c: 1.8, l: 1.2, nome: "Dia a dia", uso: "Viagens, compras e materiais." },
  { id: "200x120", c: 2.0, l: 1.2, nome: "Padrão", uso: "A medida mais procurada, para uso geral.", destaque: true },
  { id: "200x120r", c: 2.0, l: 1.2, nome: "Reforçada", uso: "Mesma medida, com estrutura para cargas pesadas.", reforcada: true },
  { id: "220x130", c: 2.2, l: 1.3, nome: "Média", uso: "Mudanças e materiais de obra." },
  { id: "250x140", c: 2.5, l: 1.4, nome: "Grande", uso: "Cargas volumosas." },
  { id: "300x140", c: 3.0, l: 1.4, nome: "Extra", uso: "A maior da linha, para cargas longas e pesadas." },
];

export const CARRETINHA_INCLUI = [
  "Sistema elétrico com iluminação em LED",
  "Pneus remold novos, aro 13",
  "Suspensão com feixe de molas",
  "Assoalho em pinus tratado ou compensado naval",
  "Documentação para o primeiro emplacamento",
];

export const PASSOS = [
  ["Escolha os serviços", "Selecione engates, carretinhas, peças, manutenção ou solda, com a quantidade de cada item."],
  ["Informe seus dados", "Nome, telefone e veículo. Se quiser, deixe uma observação."],
  ["Receba o PDF", "O orçamento sai na hora, em PDF, sem compromisso. É só enviar pelo WhatsApp."],
];

export const FAQ = [
  ["Como faço um orçamento?", "Pela nossa aplicação de orçamento online: você escolhe os itens, informa nome, telefone e veículo e baixa o PDF na hora. Se preferir, fale com a gente pelo WhatsApp."],
  ["Quais são as formas de pagamento?", "À vista no Pix ou em dinheiro. No cartão de crédito ou débito, há o acréscimo dos juros da maquininha."],
  ["Por quanto tempo vale o orçamento?", "O orçamento vale por 10 dias a partir da data em que foi gerado."],
  ["A carretinha já sai emplacada?", "Ela sai com a documentação fiscal para o primeiro emplacamento. Os custos do emplacamento e da placa padrão Mercosul ficam por conta do cliente, que pode usar o despachante de sua preferência."],
  ["Quais engates vocês fazem?", "Engate fixo, reforçado para pick-up e utilitários, removível e para caminhão. Também fazemos a revisão e o reaperto do engate que você já tem."],
  ["Fazem manutenção de carretinha?", "Sim: revisão geral, amortecedores, feixe de molas, embuchamento, rolamentos, elétrica, assoalho, pintura ou a reforma completa."],
];

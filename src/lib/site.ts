// Conteúdo da Academia Fire Up. Mudou preço, horário ou FAQ: edite aqui.

export const EMAIL = "academiafireup@gmail.com";
export const PHONE_DISPLAY = "(12) 98225-6204";

export const ADDRESS =
  "Rod. Dr. Manoel Hipólito do Rêgo, 1927 — Praia do Arrastão / Olaria, São Sebastião, SP";

export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Rod.+Dr.+Manoel+Hipolito+do+Rego+1927+Sao+Sebastiao";

export const CAPACITY = 400;

export const HOURS = [
  { when: "Segunda a sexta", time: "5h às 22h" },
  { when: "Sábado, domingo e feriado", time: "8h às 14h" },
] as const;

/** Horário em minutos desde 0h, por dia da semana (0 = domingo). Feriados não entram no cálculo. */
export const OPENING = {
  weekday: { open: 5 * 60, close: 22 * 60 },
  weekend: { open: 8 * 60, close: 14 * 60 },
} as const;

export type PlanId = "mensal" | "anual";

export const PLANS = [
  {
    id: "mensal",
    name: "Mensal",
    price: 169.9,
    unit: "/mês",
    summary: "Sem fidelidade. Cancela quando quiser e usa o saldo de dias até o fim do ciclo.",
  },
  {
    id: "anual",
    name: "Anual",
    price: 139.9,
    unit: "/mês",
    summary: "Contrato de 12 meses. Se cancelar antes, paga multa de 10% do saldo restante.",
  },
] as const satisfies readonly { id: PlanId; name: string; price: number; unit: string; summary: string }[];

export const PAYMENT =
  "Pix automático ou cartão de crédito recorrente. Na recepção também vale dinheiro, débito e crédito.";

export const FEATURES = [
  "Musculação",
  "Professor na sala em todos os turnos",
  "Treino montado no app CloudGym, com aviso no WhatsApp",
  "Sala kids para quem treina com criança",
  "Rampas no térreo e banheiro adaptado",
  "Recepção com catraca, loja e café",
] as const;

export const SPACES = [
  {
    src: "/fireup/fachada.jpg",
    title: "Fachada",
    copy: "Volume laranja, iluminação cênica e vagas na frente da casa.",
  },
  {
    src: "/fireup/recepcao.jpg",
    title: "Recepção",
    copy: "Catraca, loja e café. Chega, registra e treina.",
  },
  {
    src: "/fireup/banheiros.jpg",
    title: "Banheiros",
    copy: "Masculino, feminino e acessível, com rampa e sanitário adaptado.",
  },
  {
    src: "/fireup/sala-kids.jpg",
    title: "Sala kids",
    copy: "Espaço para a criança enquanto você treina.",
  },
  {
    src: "/fireup/vestiario.jpg",
    title: "Área molhada",
    copy: "Pias, secadores e jardim vertical no fluxo do vestiário.",
  },
] as const;

export const FAQ_TAGS = ["Planos", "Pagamento", "Horário", "Casa"] as const;

export const FAQ = [
  {
    tag: "Planos",
    q: "Quanto custa?",
    a: "Mensal: R$ 169,90. Anual: R$ 139,90 por mês.",
  },
  {
    tag: "Planos",
    q: "Qual a diferença do mensal para o anual?",
    a: "Mensal: sem fidelidade de 12 meses. Cancela quando quiser e usa o saldo de dias até o fim do ciclo. Anual: contrato de 12 meses. Pode cancelar, com multa de 10% do saldo restante.",
  },
  {
    tag: "Planos",
    q: "A academia tem limite de alunos?",
    a: "Sim. A capacidade é de 400 matrículas. Quem está matriculado treina à vontade, sem restrição de horário nem de dias na semana. Quando as vagas acabam, a gestão avalia se abre vaga nova. Se não abrir, entra lista de espera por ordem de cadastro.",
  },
  {
    tag: "Pagamento",
    q: "Qual a forma de pagamento?",
    a: "Pix automático (assinatura) ou cartão de crédito recorrente. Na recepção também vale dinheiro, débito e crédito.",
  },
  {
    tag: "Pagamento",
    q: "O que é Pix automático?",
    a: "Funciona como débito automático do banco. No dia do vencimento cobra da conta, sem pedir chave ou QR Code todo mês. Cancelamento pelo atendimento, na recepção ou no app do banco. Avise a academia.",
  },
  {
    tag: "Pagamento",
    q: "O que é recorrência no cartão?",
    a: "Assinatura no crédito: todo mês cai a mensalidade. Cancelamento pelo WhatsApp ou na recepção.",
  },
  {
    tag: "Horário",
    q: "Qual é o horário?",
    a: "Segunda a sexta: 5h às 22h. Sábado, domingo e feriado: 8h às 14h. O atendimento online segue o mesmo horário.",
  },
  {
    tag: "Casa",
    q: "Como fica o treino?",
    a: "No questionário de matrícula alinhamos o objetivo. O treino sobe no app CloudGym e você é avisado no WhatsApp quando estiver pronto. Em todos os horários tem professor na sala.",
  },
  {
    tag: "Casa",
    q: "Quais modalidades?",
    a: "Por enquanto, musculação. O terraço, com cerca de 400 m² no piso superior, está nos planos da casa.",
  },
  {
    tag: "Casa",
    q: "Tem acessibilidade?",
    a: "Sim. Rampas no térreo e banheiros adaptados para cadeirantes.",
  },
] as const;

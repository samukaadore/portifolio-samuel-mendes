import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa6";
import {
  SiExpo,
  SiGooglemaps,
  SiMapbox,
  SiMeta,
  SiOpenai,
  SiOpenstreetmap,
  SiResend,
  SiWaze,
  SiWhatsapp,
} from "react-icons/si";

/** Logo em arquivo (public/integrations) ou ícone do react-icons. */
export type IntegrationLogo =
  | { src: string; fit?: "contain" | "cover"; wide?: boolean }
  | { icon: IconType; color: string };

export type Integration = {
  name: string;
  logo: IntegrationLogo;
  description: string;
  tags?: string[];
};

const file = (name: string, fit: "contain" | "cover" = "cover") => ({
  src: `/integrations/${name}`,
  fit,
});

export const OSTAPECHEM = {
  name: "OstaPechem",
  role: "CTO",
  title: "Plataforma de logística de entregas",
  description:
    "Sistema completo de uma operação de motoboys em Santa Catarina: escala e vagas, despacho em tempo real, repasse, cobrança e atendimento. O pedido nasce no iFood, na 99Food ou no PDV da loja, cai no despacho, vai para o motoboy certo e o status volta sozinho para a origem.",
  chips: ["React", "TypeScript", "Node.js", "Supabase", "React Native"],
  apps: [
    { name: "Painel da equipe", detail: "Despacho, escala, repasse e chat" },
    { name: "App do motoboy", detail: "PWA, Android e versão nativa em Expo" },
    { name: "Painel do estabelecimento", detail: "Pedidos, rotas e equipe da loja" },
    { name: "Dashboard analítico", detail: "BI e CRM comercial" },
    { name: "Backend + API pública", detail: "Express, webhooks e documentação" },
  ],
} as const;

/** O caminho do pedido, da origem até o status voltar. */
export const ORDER_FLOW = [
  {
    title: "Entrada",
    detail: "Webhook, polling ou API: cada parceiro fala de um jeito.",
  },
  {
    title: "Normalização",
    detail: "Tudo vira um pedido único, sem duplicar em reenvio.",
  },
  {
    title: "Despacho",
    detail: "Endereço no mapa, rota calculada e motoboy definido.",
  },
  {
    title: "Entrega",
    detail: "Código do cliente conferido direto no iFood e na 99Food.",
  },
  {
    title: "Retorno",
    detail: "Saiu, chegou, entregou: o parceiro é avisado na ordem certa.",
  },
] as const;

export const ORDER_INTEGRATIONS: Integration[] = [
  {
    name: "iFood",
    logo: file("ifood.png", "contain"),
    description:
      "Pedido completo por eventos, com confirmação de leitura. Cada passo do motoboy volta para o iFood, a entrega é validada com o código do cliente e dá para chamar o entregador do próprio iFood.",
    tags: ["OAuth", "Eventos", "Logistics", "Shipping"],
  },
  {
    name: "99Food",
    logo: file("99food.jpg"),
    description:
      "Pedidos por webhook assinado, autorização loja a loja, aviso de saída com previsão de chegada e baixa com o código do cliente.",
    tags: ["Webhook assinado", "Token por loja"],
  },
  {
    name: "Anota AI",
    logo: file("anota-ai.png"),
    description:
      "Webhooks de pedido criado, atualizado e cancelado. Na volta, o status avança no painel da loja com OAuth de parceiro.",
    tags: ["Webhook", "OAuth"],
  },
  {
    name: "Saipos",
    logo: file("saipos.svg"),
    description:
      "API de logística no padrão Open Delivery: o PDV solicita a entrega e recebe cada evento assinado e em ordem.",
    tags: ["Open Delivery", "HMAC-SHA256"],
  },
  {
    name: "Cardápio Web",
    logo: file("cardapio-web.svg", "contain"),
    description:
      "O webhook avisa, a fila busca o pedido inteiro na API e devolve despacho e entrega, com nova tentativa quando há instabilidade.",
    tags: ["Webhook", "Fila"],
  },
  {
    name: "MultiPedidos",
    logo: file("multipedidos.png", "contain"),
    description:
      "Webhooks separados para pedidos, status e NFC-e, com chave e token próprios por estabelecimento.",
    tags: ["Webhook", "NFC-e"],
  },
  {
    name: "Takeat",
    logo: file("takeat.png"),
    description:
      "Sincronização das comandas de delivery com o repasse: motoboy identificado, distância medida e preço calculado.",
    tags: ["REST", "Sincronização"],
  },
  {
    name: "Hubzy",
    logo: file("hubzy.png"),
    description:
      "Parceira que consome a API pública da plataforma: envia o pedido com a chave da loja e ele entra no despacho.",
    tags: ["API pública"],
  },
];

export const INTEGRATION_GROUPS: { title: string; items: Integration[] }[] = [
  {
    title: "Pagamentos",
    items: [
      {
        name: "Efí Bank",
        logo: file("efi.png", "contain"),
        description: "Cobrança Pix com QR Code, boleto e webhook de pagamento.",
      },
      {
        name: "Idex",
        logo: { ...file("idex.png", "contain"), wide: true },
        description: "Cadastro, repasse, folha e extrato dos entregadores.",
      },
    ],
  },
  {
    title: "Comunicação",
    items: [
      {
        name: "WhatsApp Cloud API",
        logo: { icon: SiWhatsapp, color: "#25D366" },
        description: "API oficial da Meta: modelos, campanhas e webhook.",
      },
      {
        name: "WAHA",
        logo: file("waha.png", "contain"),
        description: "Chat da operação, avisos em grupo e filas de envio.",
      },
      {
        name: "Expo Push",
        logo: { icon: SiExpo, color: "#000020" },
        description: "Notificações do app nativo do motoboy.",
      },
      {
        name: "Resend",
        logo: { icon: SiResend, color: "#000000" },
        description: "Convites de agenda e recuperação de senha por e-mail.",
      },
      {
        name: "Metered",
        logo: file("metered.png"),
        description: "Servidores TURN para as ligações de voz em WebRTC.",
      },
    ],
  },
  {
    title: "Mapas e rotas",
    items: [
      {
        name: "Google Maps",
        logo: { icon: SiGooglemaps, color: "#4285F4" },
        description: "Busca de endereço, geocodificação e rotas no servidor.",
      },
      {
        name: "Mapbox",
        logo: { icon: SiMapbox, color: "#000000" },
        description: "Mapa do despacho, distâncias e rota do motoboy.",
      },
      {
        name: "OpenStreetMap",
        logo: { icon: SiOpenstreetmap, color: "#7EBC6F" },
        description: "Localização do check-in de turno com Nominatim.",
      },
      {
        name: "Waze",
        logo: { icon: SiWaze, color: "#0FA7D8" },
        description: "Navegação até a coleta e a entrega com um toque.",
      },
    ],
  },
  {
    title: "IA e identidade",
    items: [
      {
        name: "AWS Rekognition",
        logo: { icon: FaAws, color: "#FF9900" },
        description: "Prova de vida e comparação facial do motoboy.",
      },
      {
        name: "OpenRouter",
        logo: file("openrouter.png"),
        description: "Modelos de IA para escala, análises e assistentes.",
      },
      {
        name: "OpenAI",
        logo: { icon: SiOpenai, color: "#000000" },
        description: "Transcrição dos áudios recebidos no atendimento.",
      },
    ],
  },
  {
    title: "Aquisição",
    items: [
      {
        name: "Meta Pixel",
        logo: { icon: SiMeta, color: "#0866FF" },
        description: "Conversões do funil de cadastro de motoboys.",
      },
      {
        name: "SerpApi",
        logo: file("serpapi.svg", "contain"),
        description: "Prospecção de estabelecimentos para o comercial.",
      },
    ],
  },
];

export const INTEGRATIONS_COUNT =
  ORDER_INTEGRATIONS.length +
  INTEGRATION_GROUPS.reduce((total, group) => total + group.items.length, 0);

export const INTEGRATION_ENGINEERING = [
  {
    title: "Nenhum evento se perde",
    detail:
      "Caixa de saída no banco, envio na ordem e novas tentativas com espera crescente.",
  },
  {
    title: "Sem pedido duplicado",
    detail: "Reenvio do parceiro atualiza o pedido existente em vez de criar outro.",
  },
  {
    title: "Credenciais protegidas",
    detail: "Tokens cifrados com AES-256-GCM e webhooks com assinatura conferida.",
  },
  {
    title: "Tudo rastreável",
    detail: "Histórico de cada requisição por módulo, com os segredos mascarados.",
  },
] as const;

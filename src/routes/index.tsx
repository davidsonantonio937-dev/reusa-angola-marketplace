import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import marketplaceBanner from "@/assets/reusa-marketplace-banner.jpg";
import {
  ArrowDown,
  ArrowDownUp,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Bike,
  BookOpen,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  Clock3,
  Copy,
  CreditCard,
  Eye,
  EyeOff,
  Filter,
  Gamepad2,
  Heart,
  Home,
  Laptop,
  ListPlus,
  LoaderCircle,
  LockKeyhole,
  LogOut,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  MoreHorizontal,
  Package,
  Plus,
  Search,
  Send,
  Shield,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Star,
  Sun,
  TicketCheck,
  Trash2,
  TrendingDown,
  Tv,
  Upload,
  User,
  UserCheck,
  Wallet,
  X,
} from "lucide-react";
import { Toaster, toast } from "sonner";
import { IdentityPreparation, PassportRecord, AgentDemo, DisputeDemo } from "@/components/reusa/trust-panels";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { publicationError, firstPublicationError, protectedPurchaseBreakdown, reputationBadge, CHAT_SAFETY, maskChatContacts } from "@/lib/reusa-rules";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import {
  ANGOLA_PROVINCES,
  CATEGORIES,
  SEED_LISTINGS,
  canViewReleaseCode,
  canOpenPanel,
  DEFAULT_FEE_PERCENT,
  vaultBreakdown,
  receiptMatchesTotal,
  evaluateListingPrice,
  releaseCodeExpiresAt,
  releaseVaultFunds,
  type Listing,
} from "@/lib/reusa-demo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "REUSA AO — Compra e venda com confiança" },
      {
        name: "description",
        content:
          "O marketplace de segunda mão feito para Angola. Descobre bons negócios, vendedores avaliados e produtos com passaporte.",
      },
      { property: "og:title", content: "REUSA AO — Compra e venda com confiança" },
      {
        property: "og:description",
        content: "Produtos em segunda mão, vendedores avaliados e negócios mais seguros em Angola.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReusaApp,
});

type Language = "pt" | "en";
type Role = "guest" | "buyer" | "seller" | "admin" | "agent";
type Panel =
  | "home"
  | "agent"
  | "search"
  | "profile"
  | "chat"
  | "notifications"
  | "publish"
  | "passport"
  | "dashboard"
  | "identity"
  | "vault"
  | "receipt"
  | "delivery"
  | "wallet"
  | "report"
  | "review"
  | "admin"
  | "auth";
type NoticeIcon = "shield" | "chat" | "wallet" | "bag" | "star";
type Notice = { id: string; title: string; body: string; icon: NoticeIcon; read: boolean; time: "ago" | "today" };
type StoreState = { favorites: string[]; notices: Notice[]; ownListings: Listing[]; themes: Record<string, string> };

const translations = {
  pt: {
    home: "Início",
    explore: "Explorar",
    messages: "Mensagens",
    forSeller: "A tua loja",
    forYou: "Para ti",
    bell: "Notificações",
    listItem: "Anunciar",
    signIn: "Entrar",
    signOut: "Sair",
    language: "Idioma",
    tagline: "Comprar e vender.\nCom mais confiança.",
    heroSub: "Milhares de bons achados em segunda mão, perto de ti.",
    search: "O que procuras hoje?",
    location: "Toda Angola",
    searchButton: "Pesquisar",
    categories: "Explora por categoria",
    picks: "Escolhas com confiança",
    all: "Ver tudo",
    nearby: "Achados perto de ti",
    recent: "Recém-chegados",
    products: "anúncios",
    sellers: "vendedores avaliados",
    safe: "NEGÓCIOS MAIS SEGUROS, DE PESSOA PARA PESSOA",
    verified: "Vendedor verificado",
    passport: "Produto com passaporte",
    secure: "Cofre protegido",
    new: "Novo anúncio",
    used: "Usado",
    littleUsed: "Pouco usado",
    likeNew: "Como novo",
    allConditions: "Todos os estados",
    allCategories: "Todas as categorias",
    allProvinces: "Todas as províncias",
    onlyVerified: "Só verificados",
    onlyPassport: "Só com passaporte",
    sort: "Mais recentes",
    priceLow: "Preço: mais baixo",
    filters: "Filtros",
    results: "Resultados",
    whatIncluded: "Dados de demonstração",
    simulated: "Demonstração · sem pagamentos reais",
    signUp: "Criar conta",
    continue: "Continuar a explorar",
    buyer: "Comprador",
    seller: "Vendedor",
    admin: "Moderação",
    visitor: "Continuar sem conta",
    access: "Entra na REUSA AO",
    chooseAccess: "Como queres entrar?",
    buyerEnter: "Entrar como comprador",
    sellerEnter: "Entrar como vendedor",
    name: "Nome completo",
    email: "Email",
    phone: "Telefone (9 dígitos)",
    password: "Palavra-passe",
    province: "Província",
    municipality: "Município",
    idNumber: "NIF ou BI",
    sellerKind: "Tipo de vendedor",
    individual: "Particular",
    shop: "Loja",
    acceptTerms: "Aceito os termos e a política de privacidade",
    createAccount: "Criar conta gratuita",
    login: "Entrar",
    haveAccount: "Já tens conta?",
    noAccount: "Ainda não tens conta?",
    forgot: "Esqueceste a palavra-passe?",
    newAccount: "Criar conta",
    welcome: "Conta criada! Confirma o email para começar.",
    invalidLogin: "Não foi possível entrar. Verifica o email e a palavra-passe.",
    weakPassword: "Escolhe uma palavra-passe mais forte: pelo menos 8 caracteres, com números e símbolos.",
    noSuchAccount:
      "Não encontramos uma conta com esse email e palavra-passe. Se ainda não a criaste, usa «Criar conta».",
    confirmEmailFirst: "Confirma o teu email antes de entrar. Verifica a caixa de entrada.",
    badEmail: "Escreve um email válido, por exemplo ola@email.com.",
    tooManyTries: "Demasiadas tentativas. Espera uns minutos e tenta de novo.",
    guestAction: "Cria uma conta gratuita para continuar com compras, mensagens e favoritos.",
    details: "Detalhes do produto",
    buy: "Comprar em segurança",
    messageSeller: "Falar com o vendedor",
    makeOffer: "Fazer proposta",
    report: "Denunciar",
    favorite: "Adicionar aos favoritos",
    listedBy: "Anunciado por",
    meet: "Vendedor na plataforma desde há 1 ano",
    saleHistory: "Histórico do produto",
    zeroComplaints: "0 queixas reportadas",
    ownerHistory: "2 proprietários anteriores",
    sellerBadge: "Selo do vendedor",
    ownerHistoryPage: "Passaporte digital",
    riskTitle: "Alerta de segurança",
    riskHigh:
      "Este valor está bastante abaixo do preço habitual. Confirma o estado do produto e prefere encontrar-te num local público.",
    riskMed: "Confirma pessoalmente todos os documentos antes da compra.",
    noRisk: "Este anúncio não apresenta alertas de preço.",
    toastFav: "Guardado nos favoritos",
    toastShared: "Mensagem enviada",
    sendOffer: "Enviar proposta",
    offerPlaceholder: "A tua oferta em Kz",
    offerQuestion: "Qual é a tua proposta?",
    messagePlaceholder: "Escreve uma mensagem...",
    publishTitle: "Publica algo bom",
    publishSub: "Dar uma segunda vida começa aqui.",
    step: "Passo",
    step1: "O artigo",
    step2: "A fotografia",
    step3: "A localização",
    category: "Categoria",
    title: "Título",
    price: "Preço em Kz",
    description: "Descrição",
    photos: "Fotografias do produto",
    video: "Vídeo (opcional)",
    condition: "Estado do produto",
    publish: "Publicar anúncio",
    next: "Continuar",
    back: "Voltar",
    published: "Anúncio publicado e guardado na tua conta.",
    addPhoto: "Escolher fotografias",
    required: "Este campo é obrigatório",
    validPhone: "Introduz os 9 dígitos do teu telefone angolano.",
    termsError: "Aceita os termos para criar uma conta.",
    titleShort: "Escreve um título com pelo menos 10 caracteres.",
    descriptionShort: "A descrição precisa de pelo menos 20 caracteres.",
    missingPhoto: "Escolhe pelo menos uma fotografia.",
    statViews: "Visualizações",
    statChats: "Conversas",
    earnings: "Ganhos libertados",
    live: "À venda",
    paused: "Pausados",
    sold: "Vendidos",
    sellerDashboard: "Painel da loja",
    myListings: "Os meus anúncios",
    publishNew: "Novo anúncio",
    levels: "O teu selo de confiança",
    medal: "Bronze",
    medalRule: "7 dias ativos · 1 venda · avaliação positiva",
    silver: "Prata",
    silverRule: "30 dias · 10 vendas · média superior a 4,5",
    gold: "Ouro",
    goldRule: "50 vendas · sem queixas · resposta rápida",
    diamond: "Diamante",
    diamondRule: "100 vendas · média 4,9 · 90 dias sem incidentes",
    sellerProfile: "Perfil do vendedor",
    profileTagline: "Vender bem também é cuidar de quem compra.",
    reviews: "avaliações",
    sales: "vendas",
    member: "na comunidade",
    catalogTitle: "Encontra o que ainda merece uma segunda vida.",
    trustLine: "Preços honestos. Pessoas reais. Mais confiança em cada negócio.",
    passportTitle: "Um produto. Uma história. À tua vista.",
    passportExplain: "Vê as verificações, mudanças de proprietário e registo de queixas antes de decidir.",
    passportNumber: "Código do passaporte",
    verifyPhoto: "Foto do produto com o código ao lado",
    verifyVideo: "Vídeo a mostrar o artigo a funcionar (10 segundos ou mais)",
    startPassport: "Criar passaporte",
    passportMade: "Passaporte criado na demonstração.",
    chooseListing: "Anúncio a verificar",
    noListings: "Publica um anúncio antes de criar um passaporte.",
    identityTitle: "Verificação de identidade",
    identityDescription: "Os documentos ficam num espaço privado, visível apenas por ti.",
    idFront: "Foto do BI ou NIF",
    selfie: "Selfie a segurar o BI",
    verifyPhone: "Enviar código por SMS (demonstração)",
    phoneCode: "Código de verificação",
    confirmIdentity: "Enviar para verificação",
    identitySent: "Documentos enviados para análise de demonstração.",
    notifications: "Notificações",
    markRead: "Marcar como lida",
    markAllRead: "Marcar todas como lidas",
    unread: "não lidas",
    noticePay: "Pagamento retido no Cofre",
    noticeChat: "Tens uma nova mensagem sobre o teu anúncio.",
    noticeChatTitle: "Nova mensagem",
    noticePayTitle: "Pagamento protegido",
    noticeSaleTitle: "Venda concluída",
    noticeReviewTitle: "Nova avaliação",
    noticeSale: "O teu produto está vendido.",
    noticeReview: "Recebeste uma avaliação de 5 estrelas.",
    noNotifications: "Estás em dia.",
    chatTitle: "As tuas conversas",
    noChats: "Começa por perguntar algo num anúncio.",
    walletTitle: "O teu Cofre",
    held: "Retido no Cofre",
    available: "Saldo libertado",
    entered: "Total recebido",
    history: "Histórico de movimentos",
    releaseTitle: "Confirmar entrega do artigo",
    vaultNote: "O teu pagamento fica retido no Cofre até confirmares que recebeste.",
    fee: "Comissão de proteção",
    total: "Total",
    paymentMethod: "Método de pagamento",
    multicaixa: "Multicaixa Express",
    transfer: "Transferência bancária",
    card: "TPA",
    continuePayment: "Continuar para comprovativo",
    receiptTitle: "Comprovativo de pagamento",
    uploadReceipt: "Carregar comprovativo",
    operation: "Referência da operação",
    receiptAmount: "Valor em Kz",
    validateReceipt: "Verificar comprovativo",
    receiptGood: "Comprovativo recebido · aguardando verificação manual demonstrativa.",
    receiptSuspicious: "O valor não corresponde ao total. Corrige o valor antes de continuar.",
    releaseBuyer: "Recebi e está tudo bem",
    problemReceived: "Recebi com problema",
    awaitingCode: "O Cofre continua protegido enquanto aguardamos o teu código.",
    releaseCode: "Código de libertação",
    codePrivate: "Só o comprador vê este código. Partilha-o com o vendedor apenas depois de confirmares a entrega.",
    shareCode: "Partilhar no chat",
    copyCode: "Copiar código",
    codeCopied: "Código copiado.",
    releaseMoney: "Libertar o dinheiro",
    codeCorrect: "Código correto. Saldo libertado na demonstração.",
    codeWrong: "Código incorreto. Tenta novamente.",
    codeLocked: "O Cofre foi bloqueado após 3 tentativas. A equipa terá de analisar esta situação.",
    waitingCode: "À espera do código do comprador",
    disputes: "Entrega com problema. Valor permanece retido para análise.",
    renewCode: "Gerar novo código",
    releaseAfter: "Este código expira em 24 horas.",
    noTransactions: "As tuas vendas e compras vão aparecer aqui.",
    reportTitle: "Ajudar a manter a comunidade segura",
    reportReason: "Motivo da denúncia",
    reportDescription: "Conta-nos o que aconteceu (mínimo 20 caracteres)",
    evidence: "Prova (fotografia)",
    submitReport: "Enviar denúncia",
    reportSent: "Denúncia recebida pela equipa de moderação.",
    reasonFake: "Anúncio falso",
    reasonSeller: "Vendedor suspeito",
    reasonReceipt: "Comprovativo suspeito",
    reasonPhoto: "Fotografia roubada",
    reasonOther: "Outro problema",
    reviewTitle: "Avaliar a experiência",
    rating: "Classificação",
    comment: "Conta como correu o negócio (mínimo 10 caracteres)",
    sendReview: "Enviar avaliação",
    reviewSent: "Avaliação guardada na demonstração.",
    adminTitle: "Centro de moderação",
    adminSub: "Sinais da comunidade e anúncios por rever.",
    usersCount: "Utilizadores",
    listingCount: "Anúncios ativos",
    reportCount: "Denúncias por rever",
    flagged: "Sinais por rever",
    flaggedReceipt: "Comprovativo assinalado como suspeito",
    suspiciousUser: "Perfil sem histórico · a rever",
    approve: "Aprovar",
    block: "Bloquear",
    remove: "Remover anúncio",
    ban: "Suspender vendedor",
    adminHint: "Área de exemplo. As ações reais estão disponíveis apenas para moderadores autorizados.",
    authentic: "Verificado",
    pass: "Com passaporte",
    favorites: "Favoritos",
    safeTrade: "A segurança vem primeiro",
    visit: "Ver perfil",
    goHome: "Ir para o início",
    addedToasts: "Favorito removido",
    offerMade: "Proposta enviada ao vendedor.",
    genericErr: "Não foi possível concluir. Tenta novamente.",
    close: "Fechar",
    noFavs: "Guarda produtos com o ícone do coração.",
    noResults: "Não encontrámos anúncios para estes filtros.",
    reset: "Limpar filtros",
    viewed: "Estás a ver dados de exemplo para apresentação.",
    offer: "Proposta",
    negotiation: "Negociar",
    hours: "Online recentemente",
    ago: "há 12 min",
    buyerThanks: "Olá! Ainda está disponível?",
    sellerThanks: "Sim, está disponível. Posso mostrar hoje!",
    noMembers: "Respostas reais e entregas seguras.",
    little: "Pequeno",
    demoHeading: "Experimenta a demonstração",
    demoHint: "Perfis de exemplo, sem pagamentos nem permissões reais.",
    demoBuyer: "Explorar como comprador",
    demoSeller: "Abrir loja de exemplo",
    demoAdmin: "Ver moderação de exemplo",
    demoRibbon: "MODO DE APRESENTAÇÃO",
    demoSwitch: "Mudar perfil de demonstração",
  },
  en: {
    demoHeading: "Try the presentation",
    demoHint: "Sample profiles with no real payments or permissions.",
    demoBuyer: "Explore as a buyer",
    demoSeller: "Open a sample shop",
    demoAdmin: "View sample moderation",
    demoRibbon: "PRESENTATION MODE",
    demoSwitch: "Switch demo profile",
    home: "Home",
    explore: "Explore",
    messages: "Messages",
    forSeller: "Your shop",
    forYou: "For you",
    bell: "Notifications",
    listItem: "Sell an item",
    signIn: "Sign in",
    signOut: "Sign out",
    language: "Language",
    tagline: "Buy and sell.\nWith more peace of mind.",
    heroSub: "Thousands of great pre-loved finds, right near you.",
    search: "What are you looking for today?",
    location: "All Angola",
    searchButton: "Search",
    categories: "Explore by category",
    picks: "Trusted finds",
    all: "View all",
    nearby: "Good finds near you",
    recent: "Just listed",
    products: "listings",
    sellers: "trusted sellers",
    safe: "SAFER PERSON-TO-PERSON TRADING",
    verified: "Verified seller",
    passport: "Product passport",
    secure: "Protected vault",
    new: "New listing",
    used: "Used",
    littleUsed: "Gently used",
    likeNew: "Like new",
    allConditions: "All conditions",
    allCategories: "All categories",
    allProvinces: "All provinces",
    onlyVerified: "Verified only",
    onlyPassport: "With passport",
    sort: "Most recent",
    priceLow: "Price: low to high",
    filters: "Filters",
    results: "Results",
    whatIncluded: "Demo data",
    simulated: "Demo · no real payments",
    signUp: "Create account",
    continue: "Keep exploring",
    buyer: "Buyer",
    seller: "Seller",
    admin: "Moderation",
    visitor: "Continue as guest",
    access: "Join REUSA AO",
    chooseAccess: "How would you like to join?",
    buyerEnter: "Continue as a buyer",
    sellerEnter: "Continue as a seller",
    name: "Full name",
    email: "Email",
    phone: "Phone (9 digits)",
    password: "Password",
    province: "Province",
    municipality: "Municipality",
    idNumber: "Tax ID or ID card",
    sellerKind: "Seller type",
    individual: "Individual",
    shop: "Shop",
    acceptTerms: "I agree to the terms and privacy policy",
    createAccount: "Create free account",
    login: "Sign in",
    haveAccount: "Already have an account?",
    noAccount: "New to REUSA AO?",
    forgot: "Forgot your password?",
    newAccount: "Create account",
    welcome: "Account created! Check your email to get started.",
    invalidLogin: "Couldn't sign in. Check your email and password.",
    weakPassword: "Choose a stronger password: at least 8 characters, with numbers and symbols.",
    noSuchAccount:
      "We couldn't find an account with that email and password. If you haven't signed up yet, use “Create account”.",
    confirmEmailFirst: "Confirm your email before signing in. Check your inbox.",
    badEmail: "Enter a valid email, for example hello@email.com.",
    tooManyTries: "Too many attempts. Wait a few minutes and try again.",
    guestAction: "Create a free account to continue with purchases, messages and favourites.",
    details: "Item details",
    buy: "Buy safely",
    messageSeller: "Message seller",
    makeOffer: "Make an offer",
    report: "Report",
    favorite: "Add to favourites",
    listedBy: "Listed by",
    meet: "Member for 1 year",
    saleHistory: "Item history",
    zeroComplaints: "No complaints reported",
    ownerHistory: "2 previous owners",
    sellerBadge: "Seller badge",
    ownerHistoryPage: "Digital passport",
    riskTitle: "Safety notice",
    riskHigh:
      "This price is considerably below typical market value. Check the item carefully and always meet in a public place.",
    riskMed: "Check every document in person before purchase.",
    noRisk: "No unusual price alerts on this listing.",
    toastFav: "Saved to your favourites",
    toastShared: "Message sent",
    sendOffer: "Send offer",
    offerPlaceholder: "Your offer in Kz",
    offerQuestion: "What's your offer?",
    messagePlaceholder: "Write a message...",
    publishTitle: "Give something a new home",
    publishSub: "Every good story deserves a second chapter.",
    step: "Step",
    step1: "The item",
    step2: "The photo",
    step3: "The location",
    category: "Category",
    title: "Title",
    price: "Price in Kz",
    description: "Description",
    photos: "Item photos",
    video: "Video (optional)",
    condition: "Item condition",
    publish: "Publish listing",
    next: "Continue",
    back: "Back",
    published: "Listing published and saved to your account.",
    addPhoto: "Choose photos",
    required: "This field is required",
    validPhone: "Enter your 9-digit Angolan phone number.",
    termsError: "Please accept the terms to create an account.",
    titleShort: "Enter a title of at least 10 characters.",
    descriptionShort: "The description must contain at least 20 characters.",
    missingPhoto: "Choose at least one photo.",
    statViews: "Views",
    statChats: "Messages",
    earnings: "Released earnings",
    live: "Active",
    paused: "Paused",
    sold: "Sold",
    sellerDashboard: "Shop dashboard",
    myListings: "My listings",
    publishNew: "New listing",
    levels: "Your trust level",
    medal: "Bronze",
    medalRule: "7 active days · 1 sale · positive review",
    silver: "Silver",
    silverRule: "30 days · 10 sales · 4.5+ average",
    gold: "Gold",
    goldRule: "50 sales · no complaints · quick replies",
    diamond: "Diamond",
    diamondRule: "100 sales · 4.9 average · 90 trouble-free days",
    sellerProfile: "Seller profile",
    profileTagline: "Good selling also means looking after buyers.",
    reviews: "reviews",
    sales: "sales",
    member: "as a member",
    catalogTitle: "Find what still deserves another life.",
    trustLine: "Fair prices. Real people. More confidence in every deal.",
    passportTitle: "One item. A complete story.",
    passportExplain: "See its checks, ownership history and complaint record before deciding.",
    passportNumber: "Passport code",
    verifyPhoto: "Photo of the item with its code beside it",
    verifyVideo: "Video showing the item working (10 seconds or longer)",
    startPassport: "Create passport",
    passportMade: "Demo passport created.",
    chooseListing: "Listing to verify",
    noListings: "Publish a listing before creating a passport.",
    identityTitle: "Identity verification",
    identityDescription: "Your documents are kept private and visible only to you.",
    idFront: "ID or tax card photo",
    selfie: "Selfie holding your ID",
    verifyPhone: "Send verification code by SMS (demo)",
    phoneCode: "Verification code",
    confirmIdentity: "Submit for verification",
    identitySent: "Documents submitted for demo review.",
    notifications: "Notifications",
    markRead: "Mark as read",
    markAllRead: "Mark all as read",
    unread: "unread",
    noticePay: "Payment held in the vault",
    noticeChat: "You have a new message about your listing.",
    noticeChatTitle: "New message",
    noticePayTitle: "Payment protected",
    noticeSaleTitle: "Sale completed",
    noticeReviewTitle: "New review",
    noticeSale: "Your item has sold.",
    noticeReview: "You received a 5-star review.",
    noNotifications: "You're all caught up.",
    chatTitle: "Your conversations",
    noChats: "Start by asking a question on a listing.",
    walletTitle: "Your vault",
    held: "Held in vault",
    available: "Released balance",
    entered: "Total received",
    history: "Transaction history",
    releaseTitle: "Confirm delivery",
    vaultNote: "Your payment stays in the vault until you confirm your item has arrived.",
    fee: "Protection fee",
    total: "Total",
    paymentMethod: "Payment method",
    multicaixa: "Multicaixa Express",
    transfer: "Bank transfer",
    card: "Card terminal",
    continuePayment: "Continue to receipt",
    receiptTitle: "Payment receipt",
    uploadReceipt: "Upload your receipt",
    operation: "Transaction reference",
    receiptAmount: "Amount in Kz",
    validateReceipt: "Check receipt",
    receiptGood: "Receipt received · awaiting demo manual review.",
    receiptSuspicious: "The amount doesn't match. Update it before continuing.",
    releaseBuyer: "Received and everything is OK",
    problemReceived: "There's a problem with my item",
    awaitingCode: "Your payment stays protected while we wait for the release code.",
    releaseCode: "Release code",
    codePrivate: "Only you can see this code. Share it with the seller after confirming delivery.",
    shareCode: "Share in chat",
    copyCode: "Copy code",
    codeCopied: "Code copied.",
    releaseMoney: "Release funds",
    codeCorrect: "Code verified. Demo balance released.",
    codeWrong: "Incorrect code. Please try again.",
    codeLocked: "Vault locked after 3 attempts. Our team needs to review this transaction.",
    waitingCode: "Waiting for the buyer's release code",
    disputes: "Delivery reported. Funds remain held for review.",
    renewCode: "Generate a new code",
    releaseAfter: "This code expires in 24 hours.",
    noTransactions: "Your purchases and sales will show up here.",
    reportTitle: "Help keep the community safe",
    reportReason: "Report reason",
    reportDescription: "Tell us what happened (at least 20 characters)",
    evidence: "Evidence photo",
    submitReport: "Send report",
    reportSent: "Report received by the moderation team.",
    reasonFake: "Fake listing",
    reasonSeller: "Suspicious seller",
    reasonReceipt: "Suspicious receipt",
    reasonPhoto: "Stolen photos",
    reasonOther: "Something else",
    reviewTitle: "Review your experience",
    rating: "Rating",
    comment: "Tell us about the deal (at least 10 characters)",
    sendReview: "Submit review",
    reviewSent: "Demo review saved.",
    adminTitle: "Moderation centre",
    adminSub: "Community signals and listings to review.",
    usersCount: "Members",
    listingCount: "Active listings",
    reportCount: "Reports to review",
    flagged: "Flagged for review",
    flaggedReceipt: "Receipt flagged as suspicious",
    suspiciousUser: "New account · check required",
    approve: "Approve",
    block: "Block",
    remove: "Remove listing",
    ban: "Suspend seller",
    adminHint: "Example workspace. Real moderation is restricted to authorized moderators.",
    authentic: "Verified",
    pass: "Passport",
    favorites: "Favourites",
    safeTrade: "Safety comes first",
    visit: "View profile",
    goHome: "Back home",
    addedToasts: "Removed from favourites",
    offerMade: "Offer sent to the seller.",
    genericErr: "Something went wrong. Please try again.",
    close: "Close",
    noFavs: "Save something with the heart icon.",
    noResults: "No listings match these filters.",
    reset: "Clear filters",
    viewed: "You're viewing example data for this presentation.",
    offer: "Offer",
    negotiation: "Make an offer",
    hours: "Recently online",
    ago: "12 min ago",
    buyerThanks: "Hi! Is this still available?",
    sellerThanks: "Yes, it is! I can show it today.",
    noMembers: "Friendly replies and safer handovers.",
    little: "Small",
  },
} as const;

const screenTranslations = {
  pt: {
    heroEdition: "ANGOLA, COM CARINHO",
    heroCaption: "EST. EM ANGOLA · FEITO COM CONFIANÇA",
    categoriesEyebrow: "À TUA MANEIRA",
    selectionEyebrow: "A NOSSA SELEÇÃO",
    selectionDescription: "Boas escolhas de quem já confia na comunidade.",
    passportEyebrow: "MAIS TRANSPARÊNCIA",
    nearbyEyebrow: "EM TODO O PAÍS",
    sellEyebrow: "PARA TI, QUE TENS ALGO BOM",
    sellSignature: "DO TEU LADO. SEMPRE.",
    footerPassport: "Passaporte",
    footerSafety: "Segurança",
    footerSignature: "ANGOLA, AQUI ESTAMOS.",
    searchEyebrow: "FEITO PARA ENCONTRAR",
    authCommunity: "A TUA COMUNIDADE",
    authArtSignature: "Angola, com carinho.",
    authBrand: "FEITO EM ANGOLA",
    authFooter: "A plataforma de segunda mão feita para Angola · REUSA AO",
    viewPassportLink: "Ver passaporte",
    nearbyNote: "Luanda · Benguela · Huíla · Huambo",
    trustSteps: "DEGRAUS DE CONFIANÇA",
    teamFocus: "ATENÇÃO DA EQUIPA",
    today: "Hoje",
    productVerified: "PRODUTO VERIFICADO",
    sellerMonths: "1 ano",
    home: "Início",
    phones: "Telemóveis",
    computers: "Computadores",
    games: "PlayStation",
    bikes: "Mota",
    audio: "TV e Áudio",
    clothing: "Roupa",
    homeGoods: "Casa",
    veryUsed: "Muito usado",
  },
  en: {
    heroEdition: "MADE WITH LOVE IN ANGOLA",
    heroCaption: "BASED IN ANGOLA · BUILT ON TRUST",
    categoriesEyebrow: "FIND YOUR KIND OF GOOD",
    selectionEyebrow: "THE COMMUNITY'S PICKS",
    selectionDescription: "Good finds from sellers our community trusts.",
    passportEyebrow: "MORE TRANSPARENCY",
    nearbyEyebrow: "ACROSS ANGOLA",
    sellEyebrow: "HAVE SOMETHING GOOD?",
    sellSignature: "ALWAYS ON YOUR SIDE.",
    footerPassport: "Passport",
    footerSafety: "Safety",
    footerSignature: "HERE FOR ANGOLA.",
    searchEyebrow: "MADE FOR THE FIND",
    authCommunity: "YOUR COMMUNITY",
    authArtSignature: "Made with love in Angola.",
    authBrand: "MADE IN ANGOLA",
    authFooter: "Angola's second-hand marketplace · REUSA AO",
    viewPassportLink: "View passport",
    nearbyNote: "Luanda · Benguela · Huíla · Huambo",
    trustSteps: "TRUST MILESTONES",
    teamFocus: "TEAM REVIEW",
    today: "Today",
    productVerified: "PRODUCT VERIFIED",
    sellerMonths: "1 year",
    home: "Home",
    phones: "Phones",
    computers: "Computers",
    games: "PlayStation",
    bikes: "Motorbikes",
    audio: "TV & Audio",
    clothing: "Clothing",
    homeGoods: "Home",
    veryUsed: "Heavily used",
  },
} as const;

type Message = { id: string; sender: string; body: string; mine: boolean };
type Conversation = { id: string; listing: Listing; peer: string; messages: Message[]; offer?: number };
type OrderDemo = {
  id: string;
  listing: Listing;
  price: number;
  fee: number;
  method: string;
  receipt?: string;
  reference?: string;
  status: string;
  code?: string;
  expires?: number;
  attempts: number;
  dispute?: boolean;
  buyerId?: string;
};

function clearReleaseCode(order: OrderDemo, updates: Omit<Partial<OrderDemo>, "code">): OrderDemo {
  const next = { ...order, ...updates };
  delete next.code;
  return next;
}

function readLocal<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const parsed = localStorage.getItem(key);
    return parsed ? (JSON.parse(parsed) as T) : fallback;
  } catch {
    return fallback;
  }
}
const NOTICE_ICONS: Record<NoticeIcon, React.ElementType> = {
  shield: ShieldCheck,
  chat: MessageCircle,
  wallet: Wallet,
  bag: ShoppingBag,
  star: Star,
};
function getSeedStore(lang: Language = "pt"): StoreState {
  const t = translations[lang];
  return {
    favorites: [],
    notices: [
      { id: "demo-chat", title: t.noticeChatTitle, body: t.noticeChat, icon: "chat", read: false, time: "today" },
      { id: "demo-pay", title: t.noticePayTitle, body: t.noticePay, icon: "wallet", read: false, time: "today" },
      { id: "demo-sale", title: t.noticeSaleTitle, body: t.noticeSale, icon: "bag", read: false, time: "ago" },
      { id: "demo-review", title: t.noticeReviewTitle, body: t.noticeReview, icon: "star", read: false, time: "ago" },
    ],
    ownListings: [],
    themes: {},
  };
}
function normalizeNotices(value: unknown, lang: Language): Notice[] {
  if (!Array.isArray(value)) return getSeedStore(lang).notices;
  return value
    .map((item, index): Notice | null => {
      if (typeof item === "string")
        return { id: `legacy-${index}`, title: item, body: item, icon: "shield", read: false, time: "today" };
      if (!item || typeof item !== "object") return null;
      const raw = item as Partial<Notice>;
      const icon = raw.icon && raw.icon in NOTICE_ICONS ? raw.icon : "shield";
      return {
        id: String(raw.id ?? `saved-${index}`),
        title: String(raw.title ?? ""),
        body: String(raw.body ?? ""),
        icon,
        read: Boolean(raw.read),
        time: raw.time === "ago" ? "ago" : "today",
      };
    })
    .filter((item): item is Notice => item !== null);
}
function persist(key: string, value: unknown) {
  if (typeof window !== "undefined") localStorage.setItem(key, JSON.stringify(value));
}
function makeCode() {
  return String(Math.floor(Math.random() * 10000)).padStart(4, "0");
}
function authErrorMessage(raw: string, lang: Language): string {
  const t = translations[lang];
  const text = String(raw ?? "").toLowerCase();
  if (text.includes("weak_password") || text.includes("known to be weak")) return t.weakPassword;
  if (text.includes("invalid login credentials")) return t.noSuchAccount;
  if (text.includes("email not confirmed")) return t.confirmEmailFirst;
  if (text.includes("invalid format") || text.includes("unable to validate email")) return t.badEmail;
  if (text.includes("rate limit") || text.includes("too many requests")) return t.tooManyTries;
  return raw;
}
function money(amount: number) {
  return new Intl.NumberFormat("pt-AO", { maximumFractionDigits: 0 }).format(amount) + " Kz";
}
function initials(label: string) {
  return (
    label
      .split(/\s+/)
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase())
      .join("") || "AO"
  );
}

const InputField = ({
  label,
  required = false,
  type = "text",
  value,
  onChange,
  placeholder,
  min,
  max,
  id,
  rows,
}: {
  label: string;
  required?: boolean;
  type?: string;
  value: string | number;
  onChange: (value: string) => void;
  placeholder?: string;
  min?: number;
  max?: number;
  id?: string;
  rows?: number;
}) => {
  const generatedId = React.useId();
  const fieldId = id ?? generatedId;
  return (
  <div className="space-y-2">
    <Label htmlFor={fieldId} className="text-sm font-semibold">
      {label}
      {required && <span className="ml-1 text-destructive">*</span>}
    </Label>
    {rows ? (
      <Textarea
        id={fieldId}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        minLength={min}
        maxLength={max}
        rows={rows}
        className="resize-y"
      />
    ) : (
      <Input
        id={fieldId}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        minLength={typeof min === "number" && type === "text" ? min : undefined}
        maxLength={typeof max === "number" && type === "text" ? max : undefined}
        min={typeof min === "number" && type !== "text" ? min : undefined}
        max={typeof max === "number" && type !== "text" ? max : undefined}
        className="h-11 bg-background"
      />
    )}
  </div>
);
};
const ProvinceSelect = ({
  value,
  onChange,
  placeholder = "Província",
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) => (
  <Select value={value} onValueChange={onChange}>
    <SelectTrigger className="h-11 bg-background">
      <SelectValue placeholder={placeholder} />
    </SelectTrigger>
    <SelectContent>
      {ANGOLA_PROVINCES.map((item) => (
        <SelectItem value={item} key={item}>
          {item}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
);

function ReusaApp() {
  const t = translations;
  const [lang, setLang] = React.useState<Language>("pt");
  const [dark, setDark] = React.useState(false);
  const [demoMode, setDemoMode] = React.useState(false);
  const [panel, setPanel] = React.useState<Panel>("home");
  const [role, setRole] = React.useState<Role>("guest");
  const [activeAccount, setActiveAccount] = React.useState<{
    id: string;
    full_name: string;
    email: string;
    account_type: Role;
  } | null>(null);
  const [state, setState] = React.useState<StoreState>(getSeedStore);
  const [listings, setListings] = React.useState<Listing[]>(SEED_LISTINGS);
  const [pausedIds, setPausedIds] = React.useState<string[]>([]);
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState("");
  const [province, setProvince] = React.useState("");
  const [condition, setCondition] = React.useState("");
  const [maxPrice, setMaxPrice] = React.useState(0);
  const [minPrice, setMinPrice] = React.useState(0);
  const [verifiedOnly, setVerifiedOnly] = React.useState(false);
  const [passportOnly, setPassportOnly] = React.useState(false);
  const [selected, setSelected] = React.useState<Listing | null>(null);
  const [modal, setModal] = React.useState<
    "none" | "auth" | "detail" | "offer" | "profile" | "passport" | "report" | "wallet" | "chat"
  >("none");
  const [authMode, setAuthMode] = React.useState<"choose" | "login" | "signup">("choose");
  const [authRole, setAuthRole] = React.useState<"buyer" | "seller">("buyer");
  const [authEmail, setAuthEmail] = React.useState("");
  const [authPassword, setAuthPassword] = React.useState("");
  const [authName, setAuthName] = React.useState("");
  const [authPhone, setAuthPhone] = React.useState("");
  const [authProvince, setAuthProvince] = React.useState("");
  const [authMunicipality, setAuthMunicipality] = React.useState("");
  const [authId, setAuthId] = React.useState("");
  const [shopType, setShopType] = React.useState("individual");
  const [termsAccepted, setTermsAccepted] = React.useState(false);
  const [authError, setAuthError] = React.useState("");
  const [tabFilter, setTabFilter] = React.useState("live");
  const [publishStep, setPublishStep] = React.useState(1);
  const [publishCategory, setPublishCategory] = React.useState("");
  const [publishTitle, setPublishTitle] = React.useState("");
  const [publishPrice, setPublishPrice] = React.useState("");
  const [publishDescription, setPublishDescription] = React.useState("");
  const [publishProvince, setPublishProvince] = React.useState("Luanda");
  const [publishMunicipality, setPublishMunicipality] = React.useState("Luanda");

  const [publishNeighborhood, setPublishNeighborhood] = React.useState("");
  const [publishSerial, setPublishSerial] = React.useState("");
  const [publishAccepted, setPublishAccepted] = React.useState(false);
  const [publishing, setPublishing] = React.useState(false);
  const [publishState, setPublishState] = React.useState("");
  const [publishPhotos, setPublishPhotos] = React.useState<File[]>([]);
  const [publishPhotoUrls, setPublishPhotoUrls] = React.useState<string[]>([]);
  const [publishVideo, setPublishVideo] = React.useState<File | null>(null);
  const [passportPhoto, setPassportPhoto] = React.useState<File | null>(null);
  const [passportVideo, setPassportVideo] = React.useState<File | null>(null);
  const [passportListing, setPassportListing] = React.useState("");
  const [passportSerial, setPassportSerial] = React.useState("");
  const [passportCode, setPassportCode] = React.useState("");
  const [passportSaving, setPassportSaving] = React.useState(false);
  const [identityFront, setIdentityFront] = React.useState<File | null>(null);
  const [identitySelfie, setIdentitySelfie] = React.useState<File | null>(null);
  const [smsEntered, setSmsEntered] = React.useState(false);
  const [conversations, setConversations] = React.useState<Conversation[]>([]);
  const [activeConversation, setActiveConversation] = React.useState("");
  const [messageDraft, setMessageDraft] = React.useState("");
  const [chatSafetyOpen, setChatSafetyOpen] = React.useState(false);
  const [chatSafetyAccepted, setChatSafetyAccepted] = React.useState(false);
  const [offerDraft, setOfferDraft] = React.useState("");
  const [orders, setOrders] = React.useState<OrderDemo[]>([]);
  const [orderId, setOrderId] = React.useState("");
  const [paymentMethod, setPaymentMethod] = React.useState("Multicaixa Express");
  const [feePercent, setFeePercent] = React.useState(DEFAULT_FEE_PERCENT);
  const [buyerProtectionFee, setBuyerProtectionFee] = React.useState(1000);
  const [paymentConditionsAccepted, setPaymentConditionsAccepted] = React.useState(false);
  const [codeDigits, setCodeDigits] = React.useState(["", "", "", ""]);
  const codeRefs = React.useRef<(HTMLInputElement | null)[]>([]);
  React.useEffect(() => {
    const saved = Number(localStorage.getItem("reusa-fee"));
    if (saved > 0 && saved < 50) setFeePercent(saved);
    const savedBuyer = localStorage.getItem("reusa-buyer-fee");
    if (savedBuyer !== null && Number.isFinite(Number(savedBuyer)) && Number(savedBuyer) >= 0) setBuyerProtectionFee(Number(savedBuyer));
  }, []);
  const [receiptFile, setReceiptFile] = React.useState<File | null>(null);
  const [receiptAmount, setReceiptAmount] = React.useState("");
  const [operationReference, setOperationReference] = React.useState("");
  const [releaseInput, setReleaseInput] = React.useState("");
  const [reportReason, setReportReason] = React.useState("");
  const [reportDescription, setReportDescription] = React.useState("");
  const [reportEvidence, setReportEvidence] = React.useState<File | null>(null);
  const [reviewRating, setReviewRating] = React.useState(5);
  const [reviewComment, setReviewComment] = React.useState("");
  const [adminFlags, setAdminFlags] = React.useState(["receipt", "profile"]);
  const [sortPrice, setSortPrice] = React.useState(false);
  const [hydrated, setHydrated] = React.useState(false);
  const searchInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    const storedLang = localStorage.getItem("reusa-language");
    const storedTheme = localStorage.getItem("reusa-theme");
    if (storedLang === "en" || storedLang === "pt") setLang(storedLang);
    if (storedTheme === "dark") setDark(true);
    const saved = readLocal<Partial<StoreState>>("reusa-demo-state", {});
    const savedLang: Language = storedLang === "en" ? "en" : "pt";
    setState({ ...getSeedStore(savedLang), ...saved, notices: normalizeNotices(saved.notices, savedLang) });
    const listingsSaved = readLocal<Listing[]>("reusa-demo-listings", []);
    if (listingsSaved.length) {
      const repaired = listingsSaved.filter(item => !item.sellerId || item.sellerId.startsWith("demo-")).map((item) => {
        const fallbackSeed = SEED_LISTINGS.find((s) => s.category === item.category) ?? SEED_LISTINGS[0];
        const fixedImage = !item.image || item.image.startsWith("blob:") ? (fallbackSeed?.image ?? "") : item.image;
        const fixedVideo = !item.video || item.video.startsWith("blob:") ? undefined : item.video;

        return {
          ...item,
          image: fixedImage,
          ...(fixedVideo ? { video: fixedVideo } : {}),
        };
      });
      setListings([...repaired, ...SEED_LISTINGS]);
    }

    void loadDemoListings().then(saved => {
      if (!saved.length) return;
      setListings(old => [...saved, ...old.filter(item => !saved.some(row => row.id === item.id))]);
      setState(old => ({ ...old, ownListings: saved }));
    });
    setConversations(readLocal<Conversation[]>("reusa-demo-conversations", []));
    setOrders(readLocal<OrderDemo[]>("reusa-demo-orders", []));
    void supabase.auth.getSession().then(({ data }) => {
      const user = data.session?.user;
      if (user) {
        setActiveAccount({
          id: user.id,
          email: user.email ?? "",
          full_name: user.user_metadata["full_name"] ?? "Utilizador",
          account_type: user.user_metadata["account_type"] === "seller" ? "seller" : "buyer",
        });
        const initialRole: Role = user.user_metadata["account_type"] === "seller" ? "seller" : "buyer";
        setRole(initialRole);
        void supabase
          .from("profiles")
          .select("full_name")
          .eq("id", user.id)
          .maybeSingle()
          .then(({ data: profile }) => {
            if (profile) {
              setActiveAccount((current) =>
                current
                  ? { ...current, full_name: profile["full_name"] }
                  : current,
              );

            }
          });
      }
    });
    const { data: subscription } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT") {
        setRole("guest");
        setDemoMode(false);
        setActiveAccount(null);
        setPanel("home");
      }
      if ((event === "SIGNED_IN" || event === "USER_UPDATED") && session?.user) {
        setDemoMode(false);
        setActiveAccount({
          id: session.user.id,
          email: session.user.email ?? "",
          full_name: session.user.user_metadata["full_name"] ?? "Utilizador",
          account_type: session.user.user_metadata["account_type"] === "seller" ? "seller" : "buyer",
        });
        setRole(session.user.user_metadata["account_type"] === "seller" ? "seller" : "buyer");
        setPanel("home");
      }
    });
    setHydrated(true);
    return () => subscription.subscription.unsubscribe();
  }, []);

  React.useEffect(() => {
    if (!hydrated) return;
    const english = lang === "en";
    document.documentElement.lang = english ? "en" : "pt-AO";
    document.title = english ? "REUSA AO — Buy and sell in Angola" : "REUSA AO — Compra e venda com confiança";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        english
          ? "Shop used products, browse trusted sellers, and trade more safely across Angola."
          : "Compra e venda de produtos em segunda mão em Angola, com vendedores avaliados e ferramentas de segurança.",
      );
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", document.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute(
        "content",
        english
          ? "Pre-loved products, trusted sellers, and safer ways to make a deal in Angola."
          : "Produtos em segunda mão, anúncios de vendedores avaliados e ferramentas para negociar com mais confiança.",
      );
  }, [lang, hydrated]);
  React.useEffect(() => {
    if (!hydrated) return;
    document.documentElement.dataset["theme"] = dark ? "dark" : "light";
    localStorage.setItem("reusa-theme", dark ? "dark" : "light");
  }, [dark, hydrated]);
  React.useEffect(() => {
    if (hydrated) {
      try {
        localStorage.setItem("reusa-language", lang);
        localStorage.setItem(
          "reusa-demo-state",
          JSON.stringify({
            ...state,
            ownListings: state.ownListings?.filter(item => !item.sellerId || item.sellerId.startsWith("demo-")).map((item) => ({ ...item, image: "", images: [], video: undefined })),
          }),
        );
      } catch {}
    }
  }, [lang, state, hydrated]);
  React.useEffect(() => {
    if (hydrated) {
      try {
        localStorage.setItem(
          "reusa-demo-listings",
          JSON.stringify(
            listings
              .filter((item) => !SEED_LISTINGS.some((sample) => sample.id === item.id) && (!item.sellerId || item.sellerId.startsWith("demo-")))
              .map((item) => ({ ...item, image: "", images: [], video: undefined })),
          ),
        );
      } catch {}
    }
  }, [listings, hydrated]);

  React.useEffect(() => {
    if (hydrated) {
      try {
        localStorage.setItem("reusa-demo-conversations", JSON.stringify(conversations));
      } catch {}
    }
  }, [conversations, hydrated]);
  React.useEffect(() => {
    if (!hydrated) return;
    try {
      const shareSafeOrders = orders.map(({ code, receipt, ...order }) => {
        void code;
        void receipt;
        return { ...order, ...(order.status === "awaiting_release_code" ? { status: "held_in_vault" } : {}) };
      });
      localStorage.setItem("reusa-demo-orders", JSON.stringify(shareSafeOrders));
    } catch {}
  }, [orders, hydrated]);

  const L = { ...translations[lang], ...screenTranslations[lang] };
  const unreadNotices = state.notices.filter((item) => !item.read).length;
  const categoryLabel = (name: string) => {
    const labels = screenTranslations[lang];
    if (name === "Telemóveis") return labels.phones;
    if (name === "Computadores") return labels.computers;
    if (name === "PlayStation") return labels.games;
    if (name === "Mota") return labels.bikes;
    if (name === "TV e Áudio") return labels.audio;
    if (name === "Roupa") return labels.clothing;
    if (name === "Casa") return labels.homeGoods;
    if (name === "Eletrónica") return lang === "pt" ? "Eletrónica" : "Electronics";
    if (name === "Eletrodomésticos") return lang === "pt" ? "Eletrodomésticos" : "Appliances";
    if (name === "Acessórios") return lang === "pt" ? "Acessórios" : "Accessories";
    if (name === "Outros") return lang === "pt" ? "Outros" : "Other";
    return name;
  };
  const activeOrder = orders.find((order) => order.id === orderId) ?? orders[0] ?? null;
  const conversation = conversations.find((item) => item.id === activeConversation) ?? conversations[0] ?? null;
  const [detailGallery, setDetailGallery] = React.useState("");
  const [viewerOpen, setViewerOpen] = React.useState(false);
  const [panelDetailTab, setPanelDetailTab] = React.useState<"details" | "seller">("details");
  const [pendingFormError, setPendingFormError] = React.useState("");

  function navigate(next: Panel) {
    if (!canOpenPanel(role, next)) {
      setModal("none");
      if (role === "guest") {
        toast.error(
          lang === "pt"
            ? "Para continuar, precisas de criar uma conta e iniciar sessão."
            : "Create an account and sign in to continue.",
        );
        showAuth(["publish", "dashboard", "identity"].includes(next) ? "seller" : "buyer");
        return;
      }
      if (["publish", "dashboard", "identity"].includes(next)) {
        toast.error(
          lang === "pt"
            ? "Só contas de vendedor podem publicar anúncios. Cria uma conta de vendedor para vender."
            : "Only seller accounts can publish listings. Create a seller account to sell.",
        );
        return;
      }
      toast.error(lang === "pt" ? "Esta área é reservada à administração." : "This area is for administrators only.");
      return;
    }
    setPanel(next);
    setModal("none");
    setPendingFormError("");
  }
  function enterDemo(nextRole: "buyer" | "seller" | "admin" | "agent") {
    const demoName =
      nextRole === "buyer" ? "Davi Apresentação" : nextRole === "seller" ? "Ana Manuel" : nextRole === "agent" ? "Agente de Viana (fictício)" : "Moderação Demo";
    setDemoMode(true);
    setRole(nextRole);
    setActiveAccount({
      id: `demo-${nextRole}`,
      full_name: demoName,
      email: `${nextRole}@demo.reusa.ao`,
      account_type: nextRole,
    });
    setAuthMode("choose");
    setPanel(nextRole === "seller" ? "dashboard" : nextRole === "admin" ? "admin" : nextRole === "agent" ? "agent" : "home");
    setModal("none");
  }
  function showAuth(nextRole: "buyer" | "seller" = "buyer", mode: "choose" | "login" | "signup" = "choose") {
    setAuthRole(nextRole);
    setAuthMode(mode);
    setAuthError("");
    setTermsAccepted(false);
    setPanel("auth");
    setModal("none");
  }
  function requireMember(action: () => void) {
    if (role === "guest") {
      toast.error(
        lang === "pt"
          ? "Para comprar na REUSA AO, precisas de criar uma conta e iniciar sessão."
          : "To buy on REUSA AO, you need to create an account and sign in.",
      );
      setAuthMode("choose");
      setPanel("auth");
      setModal("none");
      return;
    }
    if (role === "admin") {
      toast.error(
        lang === "pt" ? "A administração não participa em compras." : "Administrators cannot take part in purchases.",
      );
      return;
    }
    action();
  }
  function notify(text: string, success = true) {
    if (success) toast.success(text);
    else toast.error(text);
  }
  function pushNotice(title: string, body: string, icon: NoticeIcon = "shield", time: "ago" | "today" = "ago") {
    setState((old) => ({
      ...old,
      notices: [
        { id: `n${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, title, body, icon, read: false, time },
        ...old.notices,
      ],
    }));
  }
  function markNotice(id: string) {
    setState((old) => ({
      ...old,
      notices: old.notices.map((item) => (item.id === id ? { ...item, read: true } : item)),
    }));
  }
  function markAllNoticesRead() {
    setState((old) => ({ ...old, notices: old.notices.map((item) => ({ ...item, read: true })) }));
  }
  function toggleFavorite(item: Listing) {
    if (role === "agent" || role === "admin") return;
    if (role === "guest") {
      showAuth("buyer");
      return;
    }
    const has = state.favorites.includes(item.id);
    setState((old) => ({
      ...old,
      favorites: has ? old.favorites.filter((id) => id !== item.id) : [...old.favorites, item.id],
    }));
    toast.success(has ? L.addedToasts : L.toastFav);
  }
  function openDetail(item: Listing, fromProfile = false) {
    setSelected(item);
    setDetailGallery(item.image);
    setPanelDetailTab(fromProfile ? "seller" : "details");
    setModal(fromProfile ? "profile" : "detail");
    if (!item.sellerId || item.sellerId.startsWith("demo-")) void getVideoFromIndexedDB(item.id).then((storedVideo) => {
      if (storedVideo) {
        setSelected((prev) => (prev && prev.id === item.id ? { ...prev, video: storedVideo } : prev));
      }
    });
  }

  function openProfile(item: Listing) {
    openDetail(item, true);
  }
  function startConversation(item: Listing, initial?: string, offerValue?: number) {
    requireMember(() => {
      if (role === "seller" && activeAccount?.full_name === item.seller) {
        notify(L.genericErr, false);
        return;
      }
      const existing = conversations.find(
        (itemConversation) => itemConversation.listing.id === item.id && itemConversation.peer === item.seller,
      );
      if (existing) {
        setActiveConversation(existing.id);
        if (initial)
          setConversations((previous) =>
            previous.map((row) =>
              row.id === existing.id
                ? {
                    ...row,
                    messages: [
                      ...row.messages,
                      { id: `${Date.now()}`, sender: activeAccount?.full_name ?? "", body: initial, mine: true },
                    ],
                    ...(offerValue !== undefined
                      ? { offer: offerValue }
                      : row.offer !== undefined
                        ? { offer: row.offer }
                        : {}),
                  }
                : row,
            ),
          );
        setPanel("chat");
        setModal("none");
        return;
      }
      const created: Conversation = {
        id: String(Date.now()),
        listing: item,
        peer: item.seller,
        messages: [
          { id: "welcome", sender: item.seller, body: L.sellerThanks, mine: false },
          ...(initial
            ? [{ id: `${Date.now() + 1}`, sender: activeAccount?.full_name ?? "", body: initial, mine: true }]
            : []),
        ],
        ...(offerValue ? { offer: offerValue } : {}),
      };
      setConversations((previous) => [created, ...previous]);
      setActiveConversation(created.id);
      setPanel("chat");
      setModal("none");
    });
  }
  function createOrder(item: Listing) {
    requireMember(() => {
      if (role !== "buyer") {
        notify(
          lang === "pt"
            ? "Só contas de comprador podem comprar. Entra com uma conta de comprador."
            : "Only buyer accounts can purchase. Sign in with a buyer account.",
          false,
        );
        return;
      }
      if (item.sellerId === activeAccount?.id || (!item.sellerId && item.seller === activeAccount?.full_name)) { toast.error(lang === "pt" ? "Não podes comprar o teu próprio anúncio." : "You cannot buy your own listing."); return; }
      setPaymentConditionsAccepted(false);
      const id = crypto.randomUUID();
      const order: OrderDemo = {
        id,
        listing: item,
        price: item.price,
        fee: protectedPurchaseBreakdown(item.price, feePercent, buyerProtectionFee).buyerFee,
        method: paymentMethod,
        status: "receipt_review",
        attempts: 0,
        ...(activeAccount ? { buyerId: activeAccount.id } : {}),
      };
      setOrders((previous) => [order, ...previous]);
      setOrderId(id);
      setReceiptFile(null);
      setReceiptAmount("");
      setOperationReference("");
      navigate("vault");
    });
  }
  async function completeAuth(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAuthError("");
    if (authMode === "login") {
      if (!authEmail || !authPassword) {
        setAuthError(L.invalidLogin);
        return;
      }
      const { data, error } = await supabase.auth.signInWithPassword({ email: authEmail, password: authPassword });
      if (error || !data.user) {
        setAuthError(authErrorMessage(error?.message ?? L.invalidLogin, lang));
        return;
      }
      const { data: roles, error: roleError } = await supabase.from("user_roles").select("role").eq("user_id", data.user.id);
      if (roleError || !roles?.some(row => row.role === "buyer" || row.role === "seller")) { await supabase.auth.signOut(); setAuthError(L.invalidLogin); return; }
      if (!roles.some(row => row.role === authRole)) {
        const { error: activationError } = await supabase.rpc("activate_marketplace_profile", { requested_role: authRole });
        if (activationError) { await supabase.auth.signOut(); setAuthError(L.invalidLogin); return; }
      }
      const accountType = authRole;
      sessionStorage.setItem(`reusa-profile-${data.user.id}`, accountType);
      setDemoMode(false);
      setActiveAccount({
        id: data.user.id,
        email: data.user.email ?? authEmail,
        full_name: data.user.user_metadata["full_name"] ?? authEmail.split("@")[0] ?? "Utilizador",
        account_type: accountType,
      });
      setRole(accountType);
      setPanel(accountType === "seller" ? "dashboard" : "home");
      toast.success(L.welcome);
      return;
    }
    const e164 = authPhone.replace(/\s/g, "");
    if (
      !authName.trim() ||
      !authEmail.trim() ||
      authPassword.length < 8 ||
      !/^9\d{8}$/.test(e164) ||
      !authProvince ||
      !authMunicipality.trim() ||
      (authRole === "seller" && !authId.trim()) ||
      !termsAccepted
    ) {
      setAuthError(!/^9\d{8}$/.test(e164) ? L.validPhone : !termsAccepted ? L.termsError : L.required);
      return;
    }
    const { data, error } = await supabase.auth.signUp({
      email: authEmail,
      password: authPassword,
      options: {
        emailRedirectTo: window.location.origin,
        data: {
          full_name: authName,
          phone: e164,
          province: authProvince,
          municipality: authMunicipality,
          account_type: authRole,
          seller_kind: authRole === "seller" ? shopType : null,
        },
      },
    });
    if (error) {
      setAuthError(authErrorMessage(error.message, lang));
      return;
    }
    if (!data.session) {
      setAuthMode("login");
      setAuthPassword("");
      toast.success(
        lang === "pt"
          ? "Conta criada! Confirma o teu e-mail e depois inicia sessão."
          : "Account created! Confirm your email, then sign in.",
      );
      return;
    }
    await supabase.auth.signOut();
    setAuthMode("login"); setAuthPassword(""); setPanel("auth");
    toast.success(lang === "pt" ? "Conta criada. Inicia sessão com o teu email e palavra-passe." : "Account created. Sign in with your email and password.");
  }
  async function socialLogin(provider: "google" | "lovable") {
    const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: window.location.origin });
    if (result.error) {
      setAuthError(result.error.message);
      return;
    }
    if (!result.redirected) navigate("home");
  }
  const listingUpdateMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: import("@/integrations/supabase/types").Database["public"]["Tables"]["listings"]["Update"] }) => {
      if (!activeAccount || demoMode) throw new Error("session");
      const { data, error } = await supabase.from("listings").update(updates).eq("id", id).eq("seller_id", activeAccount.id).select("id").single();
      if (error || !data) throw new Error("save"); return data;
    },
    onSuccess: () => { void queryClient.invalidateQueries({ queryKey: ["marketplace-listings"] }); },
  });
  async function changeOwnListing(item: Listing, updates: { title?: string; price?: number; status?: string }) {
    if (!activeAccount || (item.sellerId ? item.sellerId !== activeAccount.id : !demoMode || item.seller !== activeAccount.full_name)) { toast.error(L.genericErr); return; }
    try {
      if (!demoMode) await listingUpdateMutation.mutateAsync({ id: item.id, updates: { ...(updates.title ? { title: updates.title } : {}), ...(updates.price ? { price_kz: updates.price } : {}), ...(updates.status ? { status: updates.status } : {}) } });
      const updated = { ...item, ...updates, ...(updates.title ? { enTitle: updates.title } : {}) };
      if (demoMode) await saveDemoListing(updated);
      setListings(old => old.map(row => row.id === item.id ? updated : row));
      setState(old => ({ ...old, ownListings: old.ownListings.map(row => row.id === item.id ? updated : row) }));
      if (updates.status) setPausedIds(old => updates.status === "paused" ? [...old.filter(id => id !== item.id), item.id] : old.filter(id => id !== item.id));
      toast.success(lang === "pt" ? "Anúncio atualizado e guardado." : "Listing updated and saved.");
    } catch { toast.error(lang === "pt" ? "Não foi possível guardar a alteração. Tenta novamente." : "Could not save this change. Try again."); }
  }
  function saveDemoListing(item: Listing): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open("reusa-demo-listings-v1", 1);
      request.onupgradeneeded = () => { request.result.createObjectStore("listings"); };
      request.onerror = () => reject(new Error("storage"));
      request.onsuccess = () => {
        const db = request.result; const tx = db.transaction("listings", "readwrite");
        const stored = { ...item }; if (stored.video?.startsWith("blob:")) delete stored.video;
        tx.objectStore("listings").put(stored, item.id);
        tx.oncomplete = () => { db.close(); resolve(); };
        tx.onerror = () => { db.close(); reject(new Error("storage")); };
      };
    });
  }
  function loadDemoListings(): Promise<Listing[]> {
    return new Promise(resolve => {
      const request = indexedDB.open("reusa-demo-listings-v1", 1);
      request.onupgradeneeded = () => request.result.createObjectStore("listings");
      request.onerror = () => resolve([]);
      request.onsuccess = () => {
        const db = request.result; const tx = db.transaction("listings", "readonly");
        const rows = tx.objectStore("listings").getAll(); rows.onsuccess = () => resolve(rows.result as Listing[]); rows.onerror = () => resolve([]); tx.oncomplete = () => db.close();
      };
    });
  }
  async function switchMarketplaceProfile() {
    if (!activeAccount || !["buyer", "seller"].includes(role)) return;
    const next = role === "buyer" ? "seller" : "buyer";
    if (!demoMode) {
      const { error } = await supabase.rpc("activate_marketplace_profile", { requested_role: next });
      if (error) { toast.error(lang === "pt" ? "Não foi possível ativar este perfil. Tenta novamente." : "Could not activate this profile. Try again."); return; }
    }
    sessionStorage.setItem(`reusa-profile-${activeAccount.id}`, next);
    void queryClient.invalidateQueries({ queryKey: ["account-roles"] });
    setRole(next); setActiveAccount(old => old ? { ...old, account_type: next } : old);
    setPanel(next === "seller" ? "dashboard" : "home"); setModal("none");
    toast.success(lang === "pt" ? `Perfil de ${next === "seller" ? "vendedor" : "comprador"} ativado na mesma conta.` : `${next} profile activated on the same account.`);
  }
  async function signOut() {
    await queryClient.cancelQueries(); queryClient.clear();
    if (!demoMode) await supabase.auth.signOut();
    setListings(old => old.filter(item => !item.sellerId || item.sellerId.startsWith("demo-")));
    setDemoMode(false);
    setRole("guest");
    setActiveAccount(null);
    navigate("home");
    toast.success(L.signOut);
  }
  function saveVideoToIndexedDB(id: string, file: File): Promise<void> {
    return new Promise((resolve) => {
      try {
        const req = indexedDB.open("reusa-media-v2", 1);
        req.onupgradeneeded = () => {
          try {
            const db = req.result;
            if (!db.objectStoreNames.contains("videos")) db.createObjectStore("videos");
          } catch {}
        };
        req.onsuccess = () => {
          try {
            const db = req.result;
            if (!db.objectStoreNames.contains("videos")) {
              resolve();
              return;
            }
            const tx = db.transaction("videos", "readwrite");
            tx.objectStore("videos").put(file, id);
            tx.oncomplete = () => resolve();
            tx.onerror = () => resolve();
          } catch {
            resolve();
          }
        };
        req.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }

  function getVideoFromIndexedDB(id: string): Promise<string | null> {
    return new Promise((resolve) => {
      try {
        const req = indexedDB.open("reusa-media-v2", 1);
        req.onupgradeneeded = () => {
          try {
            const db = req.result;
            if (!db.objectStoreNames.contains("videos")) db.createObjectStore("videos");
          } catch {}
        };
        req.onsuccess = () => {
          try {
            const db = req.result;
            if (!db.objectStoreNames.contains("videos")) {
              resolve(null);
              return;
            }
            const tx = db.transaction("videos", "readonly");
            const getReq = tx.objectStore("videos").get(id);
            getReq.onsuccess = () => {
              if (getReq.result instanceof Blob) {
                resolve(URL.createObjectURL(getReq.result));
              } else {
                resolve(null);
              }
            };
            getReq.onerror = () => resolve(null);
          } catch {
            resolve(null);
          }
        };
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  function fileToDataUrl(file: File): Promise<string> {
    return new Promise((resolve) => {
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const img = new Image();
          img.onload = () => {
            const canvas = document.createElement("canvas");
            const maxDim = 900;
            let width = img.width;
            let height = img.height;
            if (width > maxDim || height > maxDim) {
              if (width > height) {
                height = Math.round((height * maxDim) / width);
                width = maxDim;
              } else {
                width = Math.round((width * maxDim) / height);
                height = maxDim;
              }
            }
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext("2d");
            if (ctx) {
              ctx.drawImage(img, 0, 0, width, height);
              resolve(canvas.toDataURL("image/jpeg", 0.75));
              return;
            }
            resolve((e.target?.result as string) || "");
          };
          img.onerror = () => resolve((e.target?.result as string) || "");
          img.src = (e.target?.result as string) || "";
        };
        reader.onerror = () => resolve("");
        reader.readAsDataURL(file);
      } else {
        // Para vídeos, se for muito pesado usa URL direto para não estourar o limite
        if (file.size > 5 * 1024 * 1024) {
          resolve(URL.createObjectURL(file));
        } else {
          const reader = new FileReader();
          reader.onload = () => resolve((reader.result as string) || "");
          reader.onerror = () => resolve(URL.createObjectURL(file));
          reader.readAsDataURL(file);
        }
      }
    });
  }

  const queryClient = useQueryClient();
  const accountRoles = useQuery({
    queryKey: ["account-roles", activeAccount?.id], enabled: hydrated && !demoMode && Boolean(activeAccount?.id),
    queryFn: async () => { const { data, error } = await supabase.from("user_roles").select("role").eq("user_id", activeAccount?.id ?? ""); if (error) throw error; return data; },
  });
  React.useEffect(() => {
    if (demoMode || !activeAccount || !accountRoles.data) return;
    const preferred = sessionStorage.getItem(`reusa-profile-${activeAccount.id}`);
    const available = accountRoles.data.map(row => row.role);
    const next: Role = (preferred === "buyer" || preferred === "seller") && available.includes(preferred) ? preferred : available.includes(role) ? role : available.includes("seller") ? "seller" : "buyer";
    setRole(next);
  }, [accountRoles.data, activeAccount?.id, demoMode]);
  const savedListings = useQuery({
    queryKey: ["marketplace-listings", activeAccount?.id ?? "guest", demoMode], enabled: hydrated && !demoMode,
    queryFn: async () => {
      const { data, error } = await supabase.from("listings").select("*").order("created_at", { ascending: false }).limit(100);
      if (error) throw error;
      return await Promise.all((data ?? []).map(async row => {
        let images = row.image_urls;
        let videoUrl = row.video_url;
        if (row.image_paths.length) {
          const signed = await supabase.storage.from("marketplace-media").createSignedUrls(row.image_paths, 3600);
          if (signed.data?.every(image => image.signedUrl)) images = signed.data.map(image => image.signedUrl ?? "");
        }
        if (row.video_path) {
          const signed = await supabase.storage.from("marketplace-media").createSignedUrl(row.video_path, 3600);
          if (signed.data?.signedUrl) videoUrl = signed.data.signedUrl;
        }
        return {
          id: row.id, title: row.title, enTitle: row.title, description: row.description, price: row.price_kz,
          category: row.category, province: row.province, municipality: row.municipality, state: row.item_condition,
          image: images[0] ?? "", images, seller: row.seller_display_name,
          sellerId: row.seller_id, rating: 0, passport: row.passport_code ?? "", verified: false,
          views: row.views, messages: 0, risk: row.risk_level as Listing["risk"], status: row.status,
          ...(row.serial_number ? { serialNumber: row.serial_number } : {}),
          ...(videoUrl ? { video: videoUrl } : {}),
        } satisfies Listing;
      }));
    },
  });
  React.useEffect(() => {
    if (!savedListings.data || demoMode) return;
    setListings(previous => [...savedListings.data, ...previous.filter(item => !item.sellerId || item.sellerId.startsWith("demo-"))]);
  }, [savedListings.data, demoMode]);
  const publishMutation = useMutation({
    mutationFn: async (input: import("@/integrations/supabase/types").Database["public"]["Tables"]["listings"]["Insert"]) => {
      const { data, error } = await supabase.from("listings").insert(input).select("id").single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => { void queryClient.invalidateQueries({ queryKey: ["marketplace-listings"] }); },
  });
  async function uploadListingMedia(file: File, userId: string) {
    const path = `${userId}/${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "-")}`;
    const { error } = await supabase.storage.from("marketplace-media").upload(path, file, { contentType: file.type, upsert: false });
    if (error) throw error;
    const result = await supabase.storage.from("marketplace-media").createSignedUrl(path, 365 * 24 * 60 * 60);
    if (result.error || !result.data?.signedUrl) throw new Error("media");
    return { path, url: result.data.signedUrl };
  }
  const publishSteps = lang === "pt" ? ["Categoria", "Informações", "Fotos e vídeo", "Localização", "Estado e série", "Revisão"] : ["Category", "Details", "Photos and video", "Location", "Condition and serial", "Review"];
  function publishDraft() { return { category: publishCategory, title: publishTitle, price: publishPrice, description: publishDescription, photos: publishPhotos.length, province: publishProvince, municipality: publishMunicipality, condition: publishState }; }
  function showPublicationError(error: string) {
    const pt: Record<string, string> = { category: "Escolhe a categoria do produto.", title: "O título precisa de pelo menos 10 caracteres.", price: "Indica um preço válido maior que zero.", description: "A descrição precisa de pelo menos 20 caracteres.", photos: "Adiciona pelo menos uma fotografia.", location: "Preenche a província e o município.", condition: "Escolhe o estado de conservação.", terms: "Confirma que os dados são verdadeiros antes de publicar." };
    const en: Record<string, string> = { category: "Choose a product category.", title: "The title needs at least 10 characters.", price: "Enter a valid price above zero.", description: "The description needs at least 20 characters.", photos: "Add at least one photo.", location: "Enter province and municipality.", condition: "Choose the item condition.", terms: "Confirm the details are accurate before publishing." };
    const message = (lang === "pt" ? pt : en)[error] ?? L.required;
    setPendingFormError(message); toast.error(message);
  }
  function advancePublication(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const error = publicationError(publishDraft(), publishStep);
    if (error) { showPublicationError(error); return; }
    setPendingFormError(""); setPublishStep(value => Math.min(6, value + 1));
  }

  async function publishForm(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPendingFormError("");

    if (publishing) return;
    if (role !== "seller" || !activeAccount || (!demoMode && activeAccount.id.startsWith("demo-"))) {
      toast.error(lang === "pt" ? "Inicia sessão como vendedor antes de publicar." : "Sign in as a seller before publishing.");
      return;
    }
    const issue = firstPublicationError(publishDraft());
    if (issue) { showPublicationError(issue.error); setPublishStep(issue.step); return; }
    if (!publishAccepted) { showPublicationError("terms"); return; }
    const sellerAccount = activeAccount;
    setPublishing(true);

    try {
      const persistentPhotos = await Promise.all(
        publishPhotos.map(async (file, idx) => {
          if (publishPhotoUrls[idx] && publishPhotoUrls[idx].startsWith("data:")) {
            return publishPhotoUrls[idx];
          }
          return await fileToDataUrl(file);
        }),
      );

      const persistentVideo = publishVideo ? await fileToDataUrl(publishVideo) : null;

      const newListing: Listing = {
        id: crypto.randomUUID(),
        title: publishTitle.trim(),
        enTitle: publishTitle.trim(),
        description: publishDescription.trim(),
        price: Number(publishPrice),
        category: publishCategory,
        province: publishProvince,
        municipality: publishMunicipality.trim(),
        neighborhood: publishNeighborhood.trim(),
        serialNumber: publishSerial.trim(),
        sellerId: sellerAccount.id,
        images: persistentPhotos,
        status: "active",
        state: publishState,
        image: persistentPhotos[0] ?? SEED_LISTINGS[0]?.image ?? "",
        seller: sellerAccount.full_name,
        rating: 5,
        passport: "",
        verified: demoMode,
        views: 0,
        messages: 0,
        risk: evaluateListingPrice(Number(publishPrice)),
        ...(persistentVideo ? { video: persistentVideo } : {}),
      };

      if (publishVideo) {
        if (demoMode) await saveVideoToIndexedDB(newListing.id, publishVideo);
      }

      if (!demoMode) {
        const imagePaths: string[] = [];
        const imageUrls: string[] = [];
        for (const file of publishPhotos) {
          const saved = await uploadListingMedia(file, sellerAccount.id);
          imagePaths.push(saved.path); imageUrls.push(saved.url);
        }
        const video = publishVideo ? await uploadListingMedia(publishVideo, sellerAccount.id) : null;
        const result = await publishMutation.mutateAsync({
          id: newListing.id, seller_id: sellerAccount.id, title: newListing.title,
          category: newListing.category, description: newListing.description ?? "",
          price_kz: newListing.price, province: newListing.province, municipality: newListing.municipality ?? "",
          neighborhood: publishNeighborhood.trim(), serial_number: publishSerial.trim() || null,
          seller_display_name: sellerAccount.full_name, item_condition: publishState,
          image_urls: imageUrls, image_paths: imagePaths, video_url: video?.url ?? null, video_path: video?.path ?? null,
          risk_level: newListing.risk,
        });
        if (!result) throw new Error("save");
        newListing.image = imageUrls[0] ?? "";
        newListing.images = imageUrls;
        if (video) newListing.video = video.url; else delete newListing.video;
      }

      if (demoMode) await saveDemoListing(newListing);
      setListings((previous) => [newListing, ...previous]);
      setState((prev) => ({
        ...prev,
        ownListings: [newListing, ...(prev.ownListings ?? [])],
      }));

      notify(L.published, true);
      setPublishStep(1);
      setPublishTitle("");
      setPublishDescription("");
      setPublishPrice("");
      setPublishCategory("");
      setPublishPhotos([]);
      setPublishPhotoUrls([]);
      setPublishVideo(null);
      setPublishProvince("Luanda");
      setPublishMunicipality("Luanda");
      setPublishNeighborhood("");
      setPublishSerial("");
      setPublishAccepted(false);
      setPublishState("");
      navigate("dashboard");
    } catch {
      const message = lang === "pt" ? "Não foi possível guardar o anúncio. Os teus dados continuam preenchidos. Verifica a ligação e tenta novamente." : "Could not save the listing. Your form is preserved. Check your connection and try again.";
      setPendingFormError(message); toast.error(message);
    } finally { setPublishing(false); }
  }

  async function createPassport(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPendingFormError("");

    const item = listings.find((listing) => listing.id === passportListing);
    if (!item) {
      toast.error(lang === "pt" ? "Por favor, escolhe um anúncio para o passaporte." : "Please choose a listing.");
      return;
    }
    if (!passportPhoto) {
      toast.error(lang === "pt" ? "Adiciona a fotografia de verificação do produto." : "Please add the product photo.");
      return;
    }
    if (!passportVideo) {
      toast.error(lang === "pt" ? "Adiciona o vídeo de verificação (pelo menos 10 segundos)." : "Please add the verification video.");
      return;
    }

    if (passportSaving) return;
    if (role !== "seller" || !activeAccount || (item.sellerId ? item.sellerId !== activeAccount.id : !demoMode || item.seller !== activeAccount.full_name)) { toast.error(lang === "pt" ? "Só podes criar Passaporte para os teus próprios anúncios." : "You can only create passports for your own listings."); return; }
    if (item.passport) { toast.error(lang === "pt" ? "Este produto já tem Passaporte. Usa o mesmo registo." : "This product already has a passport. Use its existing record."); return; }
    if (passportSerial.trim().length < 3 || !passportCode) { toast.error(lang === "pt" ? "Indica o número de série e escolhe o produto para gerar o código." : "Enter the serial and choose a product to generate its code."); return; }
    const currentAccount = activeAccount;
    setPassportSaving(true);

    // Medição segura do vídeo com timeout de 3 segundos para nunca congelar o botão
    let videoDuration: number | null = null;
    try {
      videoDuration = await Promise.race([
        new Promise<number | null>((resolve) => {
          const video = document.createElement("video");
          video.preload = "metadata";
          video.onloadedmetadata = () => {
            const d = video.duration;
            URL.revokeObjectURL(video.src);
            resolve(d);
          };
          video.onerror = () => resolve(null);
          video.src = URL.createObjectURL(passportVideo);
        }),
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 3000)),
      ]);
    } catch {
      videoDuration = null;
    }

    if (videoDuration === null || !Number.isFinite(videoDuration) || videoDuration < 10) {
      toast.error(lang === "pt" ? "Não foi possível confirmar um vídeo de pelo menos 10 segundos. Escolhe um vídeo MP4 válido e tenta novamente." : "Could not confirm a video of at least 10 seconds. Choose a valid MP4 and try again.");
      setPassportSaving(false); return;
    }

    try {
      const code = passportCode;
      if (!demoMode) {
        const photo = await uploadListingMedia(passportPhoto, currentAccount.id);
        const video = await uploadListingMedia(passportVideo, currentAccount.id);
        const { error } = await supabase.rpc("submit_product_passport", {
          product_listing: item.id, code, serial: passportSerial.trim(), photo: photo.url, video: video.url,
          photo_storage_path: photo.path, video_storage_path: video.path,
        });
        if (error) throw new Error("passport-save");
        await queryClient.invalidateQueries({ queryKey: ["marketplace-listings"] });
      } else {
        await saveDemoListing({ ...item, passport: code, serialNumber: passportSerial.trim() });
      }
      // Atualiza o produto com o novo Passaporte Digital no estado da aplicação
      setListings((previous) =>
        previous.map((listing) => (listing.id === item.id ? { ...listing, passport: code } : listing)),
      );
      setState((prev) => ({
        ...prev,
        ownListings: (prev.ownListings ?? []).map((listing) =>
          listing.id === item.id ? { ...listing, passport: code } : listing,
        ),
      }));

      pushNotice(
        lang === "pt" ? "Passaporte criado" : "Passport created",
        lang === "pt" ? `Passaporte ${code} atribuído a ${item.title}` : `Passport ${code} created`,
        "shield",
        "today",
      );

      toast.success(lang === "pt" ? `Passaporte ${code} guardado. Verificação ${demoMode ? "simulada" : "pendente"}.` : `Passport ${code} saved. Verification ${demoMode ? "simulated" : "pending"}.`);
      setPassportPhoto(null);
      setPassportVideo(null);
      setPassportListing("");
      navigate("dashboard");
    } catch {
      toast.error(lang === "pt" ? "Não foi possível guardar o Passaporte. Verifica a ligação e se este número de série já está registado. Os teus dados foram mantidos." : "Could not save the passport. Check your connection and whether this serial is already registered. Your form is preserved.");
    } finally { setPassportSaving(false); }
  }
  async function submitIdentity(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!identityFront || !identitySelfie || !smsEntered || !activeAccount) {
      setPendingFormError(
        lang === "pt"
          ? "Carrega os dois documentos e confirma o telefone."
          : "Upload both documents and verify your phone.",
      );
      return;
    }
    const files = [identityFront, identitySelfie];
    if (!demoMode) {
      for (const file of files) {
        const safe = file.name.replace(/[^\w.-]/g, "-");
        const { error } = await supabase.storage
          .from("account-verification-private")
          .upload(`${activeAccount.id}/identidade/${crypto.randomUUID()}-${safe}`, file, {
            contentType: file.type,
            upsert: false,
          });
        if (error) {
          notify(L.genericErr, false);
          return;
        }
      }
    }
    notify(L.identitySent);
    setIdentityFront(null);
    setIdentitySelfie(null);
    setPendingFormError("");
    navigate("dashboard");
  }
  async function submitOrderReceipt(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (
      !activeOrder ||
      !receiptFile ||
      !receiptAmount ||
      !operationReference.trim() ||
      !receiptMatchesTotal(Number(receiptAmount), activeOrder.price, activeOrder.fee)
    ) {
      setPendingFormError(!receiptFile ? L.required : L.receiptSuspicious);
      return;
    }
    const receiptPreview = URL.createObjectURL(receiptFile);
    setOrders((old) =>
      old.map((item) =>
        item.id === activeOrder.id
          ? { ...item, receipt: receiptPreview, reference: operationReference.trim(), status: "held_in_vault" }
          : item,
      ),
    );
    pushNotice(L.noticePayTitle, L.noticePay, "wallet", "today");
    setPendingFormError("");
    notify(L.receiptGood);
    navigate("delivery");
  }
  async function submitRelease(action: "confirm_delivery" | "dispute") {
    if (!activeOrder || !activeAccount || role !== "buyer") return;
    if (action === "dispute") {
      setOrders((old) =>
        old.map((item) =>
          item.id === activeOrder.id ? clearReleaseCode(item, { status: "disputed", dispute: true }) : item,
        ),
      );
      notify(L.disputes, false);
      navigate("wallet");
      return;
    }
    const releaseCode = makeCode();
    const expiry = releaseCodeExpiresAt(Date.now());
    setOrders((old) =>
      old.map((item) =>
        item.id === activeOrder.id
          ? { ...item, status: "awaiting_release_code", code: releaseCode, expires: expiry }
          : item,
      ),
    );
    pushNotice(
      lang === "pt" ? "Código de libertação" : "Release code",
      lang === "pt" ? "Código de libertação preparado" : "Release code prepared",
      "shield",
      "today",
    );
    notify(L.awaitingCode);
    navigate("wallet");
  }
  function submitSellerCode(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!activeOrder || !activeAccount) return;
    if (role !== "seller") {
      notify(L.genericErr, false);
      return;
    }
    const simulated = activeOrder.code;
    if (!activeOrder.expires || activeOrder.expires < Date.now()) {
      notify(L.codeWrong, false);
      return;
    }
    const result = releaseVaultFunds(releaseInput, simulated ?? "", activeOrder.attempts);
    if (result.status === "released") {
      setOrders((old) =>
        old.map((item) => (item.id === activeOrder.id ? clearReleaseCode(item, { status: "released" }) : item)),
      );
      setReleaseInput("");
      setCodeDigits(["", "", "", ""]);
      notify(
        lang === "pt"
          ? "SUCESSO! Código validado. O pagamento foi autorizado e a transferência foi iniciada (simulação, sem dinheiro real)."
          : "SUCCESS! Code validated. Payment authorised and transfer started (simulation, no real money).",
      );
      navigate("wallet");
      return;
    }
    setOrders((old) =>
      old.map((item) =>
        item.id === activeOrder.id
          ? result.status === "locked"
            ? clearReleaseCode(item, { status: "locked", attempts: result.attempts })
            : { ...item, attempts: result.attempts }
          : item,
      ),
    );
    setReleaseInput("");
    setCodeDigits(["", "", "", ""]);
    notify(result.status === "locked" ? L.codeLocked : L.codeWrong, false);
  }
  function renewExpiredCode(item: OrderDemo) {
    if (!activeAccount) return;
    const nextCode = makeCode();
    setOrders((old) =>
      old.map((order) =>
        order.id === item.id
          ? {
              ...order,
              code: nextCode,
              expires: releaseCodeExpiresAt(Date.now()),
              status: "awaiting_release_code",
              attempts: 0,
            }
          : order,
      ),
    );
    pushNotice(
      lang === "pt" ? "Novo código" : "New code",
      lang === "pt" ? "Código de libertação renovado" : "Release code renewed",
      "shield",
      "today",
    );
    toast.success(
      lang === "pt" ? "Novo código disponível apenas para o comprador." : "New code available to the buyer only.",
    );
  }
  async function submitReport(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!reportReason || reportDescription.trim().length < 20) {
      setPendingFormError(L.required);
      return;
    }
    if (!activeAccount) {
      showAuth();
      return;
    }
    let proofUrl: string | null = null;
    if (reportEvidence && !demoMode) {
      const clean = reportEvidence.name.replace(/[^\w.-]/g, "-");
      const path = `${activeAccount.id}/denuncias/${crypto.randomUUID()}-${clean}`;
      const { error: proofError } = await supabase.storage
        .from("account-verification-private")
        .upload(path, reportEvidence, { contentType: reportEvidence.type });
      if (proofError) {
        setPendingFormError(L.genericErr);
        return;
      }
      const proof = await supabase.storage
        .from("account-verification-private")
        .createSignedUrl(path, 365 * 24 * 60 * 60);
      proofUrl = proof.data?.signedUrl ?? path;
    }
    if (selected) {
      const reportResult = demoMode
        ? { error: null }
        : await supabase.from("reports").insert({
            reporter_id: activeAccount.id,
            listing_id: selected.id.match(/^[0-9a-f-]{36}$/i) ? selected.id : null,
            reason: reportReason,
            description: reportDescription.trim(),
            ...(proofUrl ? { evidence_url: proofUrl } : {}),
          });
      if (reportResult.error) {
        setPendingFormError(L.genericErr);
        return;
      }
    }
    setAdminFlags((old) => (old.includes("report") ? old : ["report", ...old]));
    setPendingFormError("");
    notify(L.reportSent);
    setReportReason("");
    setReportDescription("");
    setReportEvidence(null);
    setModal("none");
    navigate("home");
  }
  function reportItem(item: Listing) {
    if (role === "guest") {
      showAuth();
      return;
    }
    setSelected(item);
    setPendingFormError("");
    setModal("report");
  }
  function postMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!conversation || !messageDraft.trim()) return;
    if (!chatSafetyAccepted) { setChatSafetyOpen(true); toast.error(lang === "pt" ? "Lê e aceita o aviso de segurança antes de enviar." : "Read and accept the safety notice before sending."); return; }
    const checked = maskChatContacts(messageDraft.trim());
    if (checked.masked) toast.warning(lang === "pt" ? "Por segurança, não podes partilhar contactos neste chat." : "For safety, you cannot share contacts in this chat.");
    if (checked.offPlatform) toast.warning(CHAT_SAFETY[lang]);
    setConversations((old) =>
      old.map((item) =>
        item.id === conversation.id
          ? {
              ...item,
              messages: [
                ...item.messages,
                {
                  id: String(Date.now()),
                  sender: activeAccount?.full_name ?? "",
                  body: checked.text,
                  mine: true,
                },
              ],
            }
          : item,
      ),
    );
    setMessageDraft("");
    const convId = conversation.id;
    const peer = conversation.peer;
    window.setTimeout(
      () =>
        setConversations((old) =>
          old.map((item) =>
            item.id === convId
              ? {
                  ...item,
                  messages: [
                    ...item.messages,
                    {
                      id: String(Date.now()),
                      sender: peer,
                      body:
                        lang === "pt"
                          ? "Obrigado pela mensagem! Respondo já com os detalhes. (resposta de demonstração)"
                          : "Thanks for your message! I will reply with details shortly. (demo reply)",
                      mine: false,
                    },
                  ],
                }
              : item,
          ),
        ),
      1200,
    );
  }
  function openOffer(item: Listing) {
    if (role === "guest") {
      showAuth();
      return;
    }
    setSelected(item);
    setOfferDraft("");
    setModal("offer");
  }
  function sendOffer(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const offer = Number(offerDraft);
    if (!selected || !offer || offer <= 0) {
      setPendingFormError(L.required);
      return;
    }
    const message =
      lang === "pt"
        ? `Posso oferecer ${money(offer)} por este artigo?`
        : `Would you accept ${money(offer)} for this item?`;
    setModal("none");
    startConversation(selected, message, offer);
    toast.success(L.offerMade);
  }
  async function offerForTheBuyer(item: Listing) {
    if (!selected || !offerDraft.trim()) return;
    startConversation(item, offerDraft.trim());
  }
  async function reviewSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!reviewComment.trim() || reviewComment.trim().length < 10) {
      setPendingFormError(L.required);
      return;
    }
    if (!activeAccount || !activeOrder) {
      showAuth();
      return;
    }
    setPendingFormError("");
    setReviewComment("");
    notify(L.reviewSent);
    navigate("wallet");
  }

  const filtered = React.useMemo(() => {
    const term = query.toLocaleLowerCase();
    const found = listings
      .filter((item) => !pausedIds.includes(item.id) && (!item.status || item.status === "active"))
      .filter((item) => {
        const title = lang === "pt" ? item.title : item.enTitle;
        return (
          (!term || `${title} ${item.category} ${item.province} ${item.seller}`.toLocaleLowerCase().includes(term)) &&
          (!category || item.category === category) &&
          (!province || item.province === province) &&
          (!condition || item.state.toLocaleLowerCase() === condition.toLocaleLowerCase()) &&
          (!maxPrice || item.price <= maxPrice) &&
          (!minPrice || item.price >= minPrice) &&
          (!verifiedOnly || item.verified) &&
          (!passportOnly || Boolean(item.passport))
        );
      });
    return sortPrice ? [...found].sort((a, b) => a.price - b.price) : found;
  }, [
    listings,
    pausedIds,
    query,
    category,
    province,
    condition,
    maxPrice,
    minPrice,
    verifiedOnly,
    passportOnly,
    sortPrice,
    lang,
  ]);
  const favorites = listings.filter((item) => state.favorites.includes(item.id));
  const userListings = activeAccount
    ? listings.filter(
        (item) =>
          item.status !== "removed" && (demoMode ? (item.sellerId === activeAccount.id || (!item.sellerId && item.seller === activeAccount.full_name)) : item.sellerId === activeAccount.id),
      )
    : [];
  const sellerReputation = reputationBadge({ daysActive: demoMode ? 45 : 0, sales: demoMode ? 12 : orders.filter(order => order.status === "released" && order.listing.sellerId === activeAccount?.id).length, rating: demoMode ? 4.8 : 0, complaints: 0, fastReplies: demoMode, troubleFreeDays: demoMode ? 45 : 0, firstSaleWellReviewed: demoMode });
  const userOrders = activeAccount
    ? orders.filter((item) =>
        role === "seller"
          ? item.status === "awaiting_release_code" || item.status === "held_in_vault" || item.status === "released"
          : true,
      )
    : orders;
  const statusTranslation = (status: string) =>
    status === "held_in_vault"
      ? L.held
      : status === "released"
        ? L.available
        : status === "awaiting_release_code"
          ? L.waitingCode
          : status === "locked"
            ? L.codeLocked
            : status === "disputed"
              ? L.disputes
              : L.receiptTitle;

  const openRegistration = (nextRole: "buyer" | "seller") => showAuth(nextRole, "signup");
  const headerNav: { key: Panel; label: string; icon: React.ElementType; count?: number }[] =
    role === "admin"
      ? [
          { key: "admin", label: L.admin, icon: ShieldAlert },
          { key: "home", label: L.home, icon: Home },
        ]
      : role === "seller"
        ? [
            { key: "home", label: L.home, icon: Home },
            { key: "dashboard", label: lang === "pt" ? "Meus anúncios" : "My listings", icon: ListPlus },
            { key: "publish", label: lang === "pt" ? "Publicar" : "Publish", icon: Plus },
            { key: "chat", label: L.messages, icon: MessageCircle, count: conversations.length },
            { key: "wallet", label: lang === "pt" ? "Carteira e Cofre" : "Wallet & Vault", icon: Wallet },
            { key: "notifications", label: L.bell, icon: BadgeCheck, count: unreadNotices },
          ]
        : role === "buyer"
          ? [
              { key: "home", label: L.home, icon: Home },
              { key: "search", label: L.explore, icon: Search },
              { key: "chat", label: L.messages, icon: MessageCircle, count: conversations.length },
              { key: "wallet", label: lang === "pt" ? "Compras e Cofre" : "Purchases & Vault", icon: Wallet },
              { key: "notifications", label: L.bell, icon: BadgeCheck, count: unreadNotices },
            ]
          : [
              { key: "home", label: L.home, icon: Home },
              { key: "search", label: L.explore, icon: Search },
            ];

  const submitPhotos = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const chosen = Array.from(event.target.files ?? []);
    if (!chosen.length) return;
    const nextFiles = [...publishPhotos, ...chosen].slice(0, 8);
    setPublishPhotos(nextFiles);
    try {
      const dataUrls = await Promise.all(nextFiles.map((file) => fileToDataUrl(file)));
      setPublishPhotoUrls(dataUrls);
    } catch {
      setPublishPhotoUrls(nextFiles.map((file) => URL.createObjectURL(file)));
    }
  };

  function SectionTitle({
    eyebrow,
    title,
    note,
    action,
  }: {
    eyebrow?: string;
    title: string;
    note?: string;
    action?: React.ReactNode;
  }) {
    return (
      <div className="section-heading">
        <div>
          {eyebrow && <div className="eyebrow">{eyebrow}</div>}
          <h2>{title}</h2>
          {note && <p>{note}</p>}
        </div>
        {action}
      </div>
    );
  }
  function MiniTrust({ item, compact = false }: { item: Listing; compact?: boolean }) {
    return (
      <div className="seller-inline">
        <span className={`seller-dot ${item.verified ? "verified" : "unverified"}`}>
          <UserCheck size={13} />
        </span>
        <span>{item.verified ? L.authentic : L.sellerBadge}</span>
        {!compact && (
          <span className="seller-rating">
            <Star size={12} fill="currentColor" /> {item.rating.toFixed(1)}
          </span>
        )}
      </div>
    );
  }
  function ListingCard({ item, index = 0 }: { item: Listing; index?: number }) {
    const isFavorite = state.favorites.includes(item.id);
    return (
      <article
        className="listing-card"
        style={{ animationDelay: `${Math.min(index, 6) * 45}ms` }}
        data-testid={`listing-card-${item.id}`}
      >
        <button
          className="listing-photo-button"
          onClick={() => openDetail(item)}
          aria-label={`${L.details}: ${lang === "pt" ? item.title : item.enTitle}`}
        >
          <div className={`listing-photo listing-photo-${index % 5}`}>
            <img
              src={item.image}
              alt={lang === "pt" ? item.title : item.enTitle}
              loading={index > 2 ? "lazy" : undefined}
              width={1024}
              height={1024}
            />
            {item.risk === "high" && (
              <span className="risk-tag">
                <ShieldAlert size={12} /> {L.riskTitle}
              </span>
            )}
            {item.passport && (
              <span className="passport-stamp">
                <TicketCheck size={12} /> {L.pass}
              </span>
            )}
          </div>
        </button>
        <button
          type="button"
          className={`listing-favorite ${isFavorite ? "is-favorite" : ""}`}
          onClick={() => toggleFavorite(item)}
          aria-label={isFavorite ? L.addedToasts : L.favorite}
        >
          <Heart size={17} fill={isFavorite ? "currentColor" : "none"} />
        </button>
        <div className="listing-info">
          <div className="listing-card-top">
            <span>
              {item.province}
              {item.municipality ? ` · ${item.municipality}` : ""}
            </span>
            <span>
              <Star size={12} fill="currentColor" /> {item.rating.toFixed(1)}
            </span>
          </div>
          <button className="listing-name" onClick={() => openDetail(item)}>
            {lang === "pt" ? item.title : item.enTitle}
          </button>
          <div className="listing-condition">
            {lang === "pt" ? item.state : item.state === "Pouco usado" ? "Gently used" : item.state}
          </div>
          <div className="listing-card-bottom">
            <strong>{money(item.price)}</strong>
            <MiniTrust item={item} compact />
          </div>
        </div>
      </article>
    );
  }

  return (
    <TooltipProvider delayDuration={180}>
      <div
        className={`reusa-app ${dark ? "theme-dark" : "theme-light"} ${demoMode ? "demo-mode" : ""}`}
        data-testid="reusa-ao-app"
      >
        <header className="site-header">
          <div className="header-inner">
            <button className="brand-mark" onClick={() => navigate("home")} aria-label={`${L.home} · REUSA AO`}>
              <span className="brand-seal">
                R<span>.</span>
              </span>
              <span className="brand-copy">
                <b>REUSA</b>
                <small>AO</small>
              </span>
            </button>
            <nav className="desktop-nav" aria-label={L.explore}>
              {headerNav.map(({ key, label, icon: Icon, count }) => (
                <button
                  key={key}
                  className={`header-link ${panel === key ? "active" : ""}`}
                  onClick={() => navigate(key)}
                >
                  <Icon size={16} strokeWidth={1.7} />
                  {label}
                  {Boolean(count) && <span className="nav-count">{count}</span>}
                </button>
              ))}
            </nav>
            <div className="header-actions">
              <Link to="/help" className="icon-button" aria-label={lang === "pt" ? "Centro de ajuda" : "Help center"}><CircleHelp size={16} /></Link>
              {role === "guest" ? (
                <Button className="header-login" variant="ghost" size="sm" onClick={() => showAuth()}>
                  {L.signIn}
                </Button>
              ) : (
                <button
                  className="header-user"
                  onClick={() => navigate(role === "seller" ? "dashboard" : role === "admin" ? "admin" : "wallet")}
                  aria-label={activeAccount?.full_name}
                >
                  {role === "admin" ? <Shield size={17} /> : <span>{initials(activeAccount?.full_name ?? "AO")}</span>}
                </button>
              )}
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    className="icon-button language-toggle"
                    aria-label={lang === "pt" ? "Alternar idioma" : "Change language"}
                    onClick={() => setLang((value) => (value === "pt" ? "en" : "pt"))}
                  >
                    <span>{lang === "pt" ? "🇦🇴 PT" : "🇬🇧 EN"}</span>
                  </button>
                </TooltipTrigger>
                <TooltipContent>{lang === "pt" ? "Switch to English" : "Mudar para português"}</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="theme-toggle"
                    onClick={() => setDark((value) => !value)}
                    aria-label={
                      dark ? (lang === "pt" ? "Modo claro" : "Light mode") : lang === "pt" ? "Modo escuro" : "Dark mode"
                    }
                  >
                    <span className="theme-icon">{dark ? <Sun size={17} /> : <Moon size={17} />}</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>{dark ? "Light mode" : "Dark mode"}</TooltipContent>
              </Tooltip>
              {false && (
                <Button className="header-publish" size="sm" onClick={() => navigate("publish")}>
                  <Plus size={15} />
                  {L.listItem}
                </Button>
              )}
              {(role === "buyer" || role === "seller") && <Button variant="outline" size="sm" onClick={switchMarketplaceProfile} aria-label={lang === "pt" ? "Alternar perfil" : "Switch profile"}>{role === "buyer" ? (lang === "pt" ? "Vender" : "Sell") : (lang === "pt" ? "Comprar" : "Buy")}</Button>}
              {role !== "guest" && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={L.signOut}
                      onClick={signOut}
                      className="header-signout"
                    >
                      <LogOut size={16} />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>{L.signOut}</TooltipContent>
                </Tooltip>
              )}
            </div>
          </div>
        </header>

        {demoMode && (
          <aside className="demo-ribbon">
            <span>
              <ShieldCheck size={14} />
              {L.demoRibbon}
            </span>
            <strong>{activeAccount?.full_name}</strong>
            <div>
              <button onClick={() => enterDemo("buyer")}>{L.buyer}</button>
              <button onClick={() => enterDemo("seller")}>{L.seller}</button>
              <button onClick={() => enterDemo("admin")}>{L.admin}</button>
              <button onClick={() => enterDemo("agent")}>{lang === "pt" ? "Agente (demo)" : "Agent (demo)"}</button>
            </div>
          </aside>
        )}

        {panel === "home" && (
          <main className="page-shell home-page">
            <section className="hero-banner" aria-labelledby="hero-title">
              <img
                className="hero-cover"
                src={marketplaceBanner}
                alt="Luanda waterfront at sunset"
                width={1536}
                height={864}
                fetchPriority="high"
              />
              <div className="hero-tint" />
              <div className="hero-topline">
                <span className="hero-eyebrow">
                  <span className="hero-dot" /> {L.safe}
                </span>
                <span className="hero-place">
                  <MapPin size={14} /> Luanda, Angola
                </span>
              </div>
              <div className="hero-content">
                <div className="hero-edition">
                  {L.heroEdition}
                  <span>✳</span>
                </div>
                <h1 id="hero-title">{L.catalogTitle}</h1>
                <p>{L.trustLine}</p>
                <form
                  className="hero-search"
                  onSubmit={(event) => {
                    event.preventDefault();
                    navigate("search");
                  }}
                >
                  <label className="hero-query">
                    <Search size={20} />
                    <Input
                      ref={searchInputRef}
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder={L.search}
                      aria-label={L.search}
                    />
                  </label>
                  <label className="hero-location">
                    <MapPin size={17} />
                    <span>{province || L.location}</span>
                    <ChevronDown size={14} />
                  </label>
                  <Button type="submit" className="hero-search-button">
                    <Search size={17} />
                    <span>{L.searchButton}</span>
                  </Button>
                </form>
              </div>
              <div className="hero-bottom">
                <div className="hero-counter">
                  <b>+2.4k</b>
                  <span>{L.products}</span>
                </div>
                <div className="hero-bottom-divider" />
                <div className="hero-counter">
                  <b>
                    4.8 <Star size={12} fill="currentColor" />
                  </b>
                  <span>{L.sellers}</span>
                </div>
                <Button variant="ghost" className="hero-see" onClick={() => navigate("search")}>
                  {L.explore}
                  <ArrowRight size={15} />
                </Button>
              </div>
              <span className="hero-caption">{L.heroCaption}</span>
            </section>

            {!demoMode && (
              <section className="demo-launch">
                <div>
                  <span className="eyebrow">{L.demoHeading}</span>
                  <p>{L.demoHint}</p>
                </div>
                <div>
                  <Button variant="outline" onClick={() => enterDemo("buyer")}>
                    {L.demoBuyer}
                    <ArrowRight size={14} />
                  </Button>
                  <Button variant="outline" onClick={() => enterDemo("seller")}>
                    {L.demoSeller}
                    <ArrowRight size={14} />
                  </Button>
                  <Button className="demo-admin-button" onClick={() => enterDemo("admin")}>
                    <Shield size={14} />
                    {L.demoAdmin}
                  </Button>
                </div>
              </section>
            )}

            <section className="category-section">
              <SectionTitle
                eyebrow={L.categoriesEyebrow}
                title={L.categories}
                action={
                  <button
                    className="minimal-link"
                    onClick={() => {
                      setCategory("");
                      navigate("search");
                    }}
                  >
                    {L.all}
                    <ArrowRight size={15} />
                  </button>
                }
              />
              <div className="category-list">
                {CATEGORIES.map((item, index) => {
                  const icons: Record<string, React.ElementType> = {
                    smartphone: Smartphone,
                    laptop: Laptop,
                    gamepad: Gamepad2,
                    bike: Bike,
                    tv: Tv,
                    shirt: ShoppingBag,
                    sofa: Home,
                    camera: Tv,
                  };
                  const Icon = icons[item.icon] ?? ShoppingBag;
                  return (
                    <button
                      key={item.name}
                      className={`category-link category-swatch-${item.color}`}
                      onClick={() => {
                        setCategory(item.name);
                        setProvince("");
                        setCondition("");
                        setMinPrice(0);
                        setMaxPrice(0);
                        setVerifiedOnly(false);
                        setPassportOnly(false);
                        setQuery("");
                        navigate("search");
                      }}
                    >
                      <span className={`category-round category-tone-${index % 7}`}>
                        <Icon size={23} strokeWidth={1.65} />
                      </span>
                      <span>{categoryLabel(item.name)}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="market-story-band">
              <div className="market-story-icon">
                <ShieldCheck size={21} />
              </div>
              <div>
                <strong>{L.safeTrade}</strong>
                <span>
                  {lang === "pt"
                    ? "Cada anúncio é analisado. Cada transação é protegida."
                    : "Every listing is reviewed. Every transaction is protected."}
                </span>
              </div>
              <Button variant="link" onClick={() => navigate("passport")} className="market-story-link">
                {L.viewPassportLink}
                <ArrowRight size={15} />
              </Button>
            </section>

            <section className="product-section">
              <SectionTitle
                eyebrow={L.selectionEyebrow}
                title={L.picks}
                note={L.selectionDescription}
                action={
                  <button className="minimal-link" onClick={() => navigate("search")}>
                    {L.all}
                    <ArrowRight size={15} />
                  </button>
                }
              />
              <div className="listing-grid">
                {listings
                  .filter((item) => item.verified)
                  .slice(0, 4)
                  .map((item, index) => (
                    <ListingCard key={item.id} item={item} index={index} />
                  ))}
              </div>
            </section>
            <section className="passport-editorial">
              <div className="passport-copy">
                <span className="editorial-kicker">
                  <TicketCheck size={14} /> {L.passportEyebrow}
                </span>
                <h2>{L.passportTitle}</h2>
                <p>{L.passportExplain}</p>
                <button className="editorial-link" onClick={() => navigate("passport")}>
                  {lang === "pt" ? "Descobre os passaportes" : "Explore product passports"}
                  <ArrowRight size={16} />
                </button>
              </div>
              <div className="passport-visual">
                <div className="passport-orbit orbit-outer" />
                <div className="passport-orbit orbit-inner" />
                <div className="passport-big-mark">
                  <TicketCheck size={33} strokeWidth={1.3} />
                </div>
                <div className="passport-sample">
                  <div className="passport-sample-top">
                    <span>REUSA AO</span>
                    <BadgeCheck size={14} />
                  </div>
                  <strong>AO–13–8842</strong>
                  <span>{L.productVerified}</span>
                </div>
                <div className="passport-spark passport-spark-one">✳</div>
                <div className="passport-spark passport-spark-two">✦</div>
              </div>
            </section>
            <section className="product-section nearby-section">
              <SectionTitle
                eyebrow={L.nearbyEyebrow}
                title={L.nearby}
                note={L.nearbyNote}
                action={
                  <button className="minimal-link" onClick={() => navigate("search")}>
                    {L.all}
                    <ArrowRight size={15} />
                  </button>
                }
              />
              <div className="listing-grid">
                {listings
                  .filter((item) => !item.verified)
                  .slice(0, 4)
                  .map((item, index) => (
                    <ListingCard key={item.id} item={item} index={index} />
                  ))}
              </div>
            </section>
            <section className="sell-cta">
              <div className="sell-cta-topline">{L.sellEyebrow}</div>
              <h2>
                {lang === "pt" ? "A próxima boa descoberta pode ser tua." : "Your next great find could be yours."}
              </h2>
              <p>{L.publishSub}</p>
              <Button
                className="sell-cta-button"
                onClick={() => (role === "seller" ? navigate("publish") : openRegistration("seller"))}
              >
                {L.listItem}
                <ArrowRight size={16} />
              </Button>
              <span className="sell-cta-signature">{L.sellSignature}</span>
            </section>
            <footer className="site-footer">
              <button className="footer-brand" onClick={() => navigate("home")}>
                <span className="brand-seal">
                  R<span>.</span>
                </span>
                <span>
                  <b>REUSA AO</b>
                  <small>{L.footerSignature}</small>
                </span>
              </button>
              <span>© REUSA AO · 2026</span>
              <div>
                <button onClick={() => navigate("passport")}>{L.footerPassport}</button>
                <button onClick={() => navigate("report")}>{L.footerSafety}</button>
              </div>
            </footer>
          </main>
        )}

        {panel === "search" && (
          <main className="page-shell interior-page">
            <div className="search-page-header">
              <div>
                <div className="eyebrow">{L.searchEyebrow}</div>
                <h1>{L.explore}</h1>
                <p>
                  {filtered.length} {L.products}
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={() => setSortPrice((value) => !value)}>
                <ArrowDownUp size={14} />
                {sortPrice ? L.priceLow : L.sort}
              </Button>
            </div>
            <form
              className="search-toolbar"
              onSubmit={(event) => {
                event.preventDefault();
              }}
            >
              <Search size={18} />
              <Input
                aria-label={L.search}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={L.search}
              />
              <Button type="submit" size="sm">
                {L.searchButton}
              </Button>
            </form>
            <aside className="filter-strip">
              <div className="filter-label">
                <Filter size={15} />
                {L.filters}
              </div>
              <Select value={category || "all"} onValueChange={(value) => setCategory(value === "all" ? "" : value)}>
                <SelectTrigger className="filter-select">
                  <SelectValue placeholder={L.allCategories} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{L.allCategories}</SelectItem>
                  {CATEGORIES.map((item) => (
                    <SelectItem key={item.name} value={item.name}>
                      {categoryLabel(item.name)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={province || "all"} onValueChange={(value) => setProvince(value === "all" ? "" : value)}>
                <SelectTrigger className="filter-select">
                  <SelectValue placeholder={L.allProvinces} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{L.allProvinces}</SelectItem>
                  {ANGOLA_PROVINCES.map((item) => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={condition || "all"} onValueChange={(value) => setCondition(value === "all" ? "" : value)}>
                <SelectTrigger className="filter-select">
                  <SelectValue placeholder={L.allConditions} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{L.allConditions}</SelectItem>
                  <SelectItem value="Pouco usado">{L.littleUsed}</SelectItem>
                  <SelectItem value="Usado">{L.used}</SelectItem>
                  <SelectItem value="Como novo">{L.likeNew}</SelectItem>
                </SelectContent>
              </Select>
              <div className="filter-price">
                <Input
                  aria-label={`${L.price} mínimo`}
                  type="number"
                  placeholder="0 Kz"
                  min="0"
                  value={minPrice || ""}
                  onChange={(event) => setMinPrice(Number(event.target.value))}
                />
                <ArrowDown size={13} />
                <Input
                  aria-label={`${L.price} máximo`}
                  type="number"
                  placeholder="∞ Kz"
                  min="0"
                  value={maxPrice || ""}
                  onChange={(event) => setMaxPrice(Number(event.target.value))}
                />
              </div>
              <label className="filter-toggle">
                <Checkbox checked={verifiedOnly} onCheckedChange={(checked) => setVerifiedOnly(checked === true)} />
                {L.onlyVerified}
              </label>
              <label className="filter-toggle">
                <Checkbox checked={passportOnly} onCheckedChange={(checked) => setPassportOnly(checked === true)} />
                {L.onlyPassport}
              </label>
              {(category || province || condition || minPrice || maxPrice || verifiedOnly || passportOnly || query) && (
                <button
                  className="clear-filter"
                  onClick={() => {
                    setCategory("");
                    setProvince("");
                    setCondition("");
                    setMinPrice(0);
                    setMaxPrice(0);
                    setVerifiedOnly(false);
                    setPassportOnly(false);
                    setQuery("");
                  }}
                >
                  {L.reset}
                </button>
              )}
            </aside>
            {filtered.length ? (
              <div className="listing-grid search-results">
                {filtered.map((item, index) => (
                  <ListingCard key={item.id} item={item} index={index} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <Search size={23} />
                <p>{L.noResults}</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setCategory("");
                    setProvince("");
                    setCondition("");
                    setMinPrice(0);
                    setMaxPrice(0);
                    setVerifiedOnly(false);
                    setPassportOnly(false);
                    setQuery("");
                  }}
                >
                  {L.reset}
                </Button>
              </div>
            )}
          </main>
        )}

        {panel === "auth" && (
          <main className="auth-page">
            <button className="auth-back" onClick={() => navigate("home")}>
              <ArrowLeft size={15} /> {L.continue}
            </button>
            <div className="auth-layout">
              <div className="auth-art">
                <img src={marketplaceBanner} alt="Luanda" width={1536} height={864} />
                <div className="auth-art-shade" />
                <div className="auth-art-copy">
                  <span>
                    <ShieldCheck size={15} /> {L.safeTrade}
                  </span>
                  <h1>{L.tagline}</h1>
                  <p>{L.trustLine}</p>
                  <div className="auth-art-note">
                    <span className="auth-note-mark">R.</span>
                    <span>{L.authArtSignature}</span>
                  </div>
                </div>
              </div>
              <div className="auth-form-wrap">
                <div className="auth-form-brand">
                  <span className="brand-seal">
                    R<span>.</span>
                  </span>
                  <span>
                    <b>REUSA AO</b>
                    <small>{L.authBrand}</small>
                  </span>
                </div>
                {authMode === "choose" ? (
                  <>
                    <div className="eyebrow">{L.authCommunity}</div>
                    <h2>{L.chooseAccess}</h2>
                    <p className="auth-note">{L.trustLine}</p>
                    <Button className="auth-role-button role-buyer" onClick={() => showAuth("buyer", "login")}>
                      <span className="role-icon buyer-icon">
                        <ShoppingBag size={20} />
                      </span>
                      <span>
                        <b>{L.buyerEnter}</b>
                        <small>
                          {lang === "pt" ? "Descobre os teus próximos favoritos" : "Find your next favourite thing"}
                        </small>
                      </span>
                      <ArrowRight size={16} />
                    </Button>
                    <Button
                      className="auth-role-button role-seller"
                      variant="outline"
                      onClick={() => showAuth("seller", "login")}
                    >
                      <span className="role-icon seller-icon">
                        <Store size={20} />
                      </span>
                      <span>
                        <b>{L.sellerEnter}</b>
                        <small>
                          {lang === "pt" ? "Dá uma segunda vida ao que tens" : "Give what you own another life"}
                        </small>
                      </span>
                      <ArrowRight size={16} />
                    </Button>
                    <button className="auth-visitor" onClick={() => navigate("home")}>
                      <Eye size={15} />
                      {L.visitor}
                    </button>
                    <div className="auth-alt">
                      <span>{lang === "pt" ? "Entrar como moderador" : "Enter as a moderator"}</span>
                      <button onClick={() => showAuth("buyer", "login")}>{L.signIn}</button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="auth-switch">
                      <button className={authRole === "buyer" ? "selected" : ""} onClick={() => setAuthRole("buyer")}>
                        {L.buyer}
                      </button>
                      <button className={authRole === "seller" ? "selected" : ""} onClick={() => setAuthRole("seller")}>
                        {L.seller}
                      </button>
                    </div>
                    <div className="eyebrow">{authMode === "signup" ? L.signUp : L.signIn}</div>
                    <h2>
                      {authMode === "signup" ? L.newAccount : authRole === "buyer" ? L.buyerEnter : L.sellerEnter}
                    </h2>
                    <form className="auth-form" onSubmit={completeAuth} noValidate>
                      {authMode === "signup" && (
                        <>
                          <InputField
                            id="auth-full-name"
                            label={L.name}
                            required
                            value={authName}
                            onChange={setAuthName}
                            placeholder="Ana Manuel"
                          />
                          <InputField
                            id="auth-phone"
                            label={L.phone}
                            required
                            value={authPhone}
                            onChange={(value) => setAuthPhone(value.replace(/[^0-9]/g, "").slice(0, 9))}
                            placeholder="923 000 000"
                            max={9}
                          />
                          <div className="form-row">
                            <div>
                              <Label className="input-label">{L.province} *</Label>
                              <ProvinceSelect
                                value={authProvince}
                                onChange={setAuthProvince}
                                placeholder={L.province}
                              />
                            </div>
                            <InputField
                              id="auth-municipality"
                              label={L.municipality}
                              required
                              value={authMunicipality}
                              onChange={setAuthMunicipality}
                              placeholder="Viana"
                            />
                          </div>
                          {authRole === "seller" && (
                            <>
                              <InputField
                                id="auth-id-number"
                                label={L.idNumber}
                                required
                                value={authId}
                                onChange={setAuthId}
                                placeholder="123456789LA045"
                              />
                              <div className="space-y-2">
                                <Label>{L.sellerKind} *</Label>
                                <Select value={shopType} onValueChange={setShopType}>
                                  <SelectTrigger className="h-11 bg-background">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="individual">{L.individual}</SelectItem>
                                    <SelectItem value="shop">{L.shop}</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </>
                          )}
                        </>
                      )}
                      <InputField
                        id="auth-email"
                        label={L.email}
                        required
                        type="email"
                        value={authEmail}
                        onChange={setAuthEmail}
                        placeholder="ola@email.com"
                      />
                      <InputField
                        id="auth-password"
                        label={L.password}
                        required
                        type="password"
                        value={authPassword}
                        onChange={setAuthPassword}
                        placeholder="••••••••"
                        min={authMode === "signup" ? 8 : 1}
                      />
                      {authMode === "signup" && (
                        <label className="terms-check">
                          <Checkbox
                            checked={termsAccepted}
                            onCheckedChange={(checked) => setTermsAccepted(checked === true)}
                          />
                          <span>{L.acceptTerms} *</span>
                        </label>
                      )}
                      {authMode === "login" && (
                        <button
                          type="button"
                          className="forgot-link"
                          onClick={async () => {
                            if (!authEmail) {
                              setAuthError(L.required);
                              return;
                            }
                            const { error } = await supabase.auth.resetPasswordForEmail(authEmail, {
                              redirectTo: `${window.location.origin}/reset-password`,
                            });
                            if (error) setAuthError(authErrorMessage(error.message, lang));
                            else
                              setAuthError(
                                lang === "pt"
                                  ? "Enviámos um link de recuperação para o teu email."
                                  : "A password reset link has been sent to your email.",
                              );
                          }}
                        >
                          {L.forgot}
                        </button>
                      )}
                      {authError && (
                        <p className="inline-error" role="alert">
                          {authError}
                        </p>
                      )}
                      <Button className="form-primary" type="submit">
                        {authMode === "signup" ? L.createAccount : L.login}
                        <ArrowRight size={16} />
                      </Button>
                    </form>
                    <div className="auth-divider">
                      <span>{lang === "pt" ? "ou continua com" : "or continue with"}</span>
                    </div>
                    <Button variant="outline" className="social-button" onClick={() => void socialLogin("google")}>
                      <GoogleMark />
                      {lang === "pt" ? "Continuar com Google" : "Continue with Google"}
                    </Button>
                    <Button variant="outline" className="social-button" onClick={() => void socialLogin("lovable")}>
                      <LovableMark />
                      {lang === "pt" ? "Continuar com Lovable" : "Continue with Lovable"}
                    </Button>
                    <p className="auth-account-prompt">
                      {authMode === "signup" ? L.haveAccount : L.noAccount}
                      <button
                        onClick={() => {
                          setAuthMode(authMode === "signup" ? "login" : "signup");
                          setAuthError("");
                        }}
                      >
                        {authMode === "signup" ? L.signIn : L.createAccount}
                      </button>
                    </p>
                    {authMode === "signup" && (
                      <button className="auth-visitor" onClick={() => navigate("home")}>
                        <Eye size={15} />
                        {L.visitor}
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
            <div className="auth-footer">
              <Shield size={14} /> {L.authFooter}
            </div>
          </main>
        )}

        {panel === "publish" && (
          <main className="page-shell form-page">
            <button className="breadcrumbs" onClick={() => navigate("dashboard")}>
              <ArrowLeft size={15} />
              {L.sellerDashboard}
            </button>
            <div className="form-page-heading">
              <div className="eyebrow">{lang === "pt" ? "A TUA LOJA, A TUA HISTÓRIA" : "YOUR SHOP, YOUR STORY"}</div>
              <h1>{L.publishTitle}</h1>
              <p>{L.publishSub}</p>
            </div>
            <div className="publish-progress" aria-label={lang === "pt" ? "Progresso da publicação" : "Publication progress"}>
              <p>{lang === "pt" ? "Passo" : "Step"} {publishStep}/6 · {publishSteps[publishStep - 1]}</p>
              <Progress value={publishStep / 6 * 100} />
              <ol>{publishSteps.map((label, index) => <li key={label} aria-current={publishStep === index + 1 ? "step" : undefined} className={publishStep > index ? "done" : ""}><span>{publishStep > index + 1 ? <Check size={14} /> : index + 1}</span>{label}</li>)}</ol>
            </div>
            <form className="content-form" noValidate onSubmit={publishStep === 6 ? publishForm : advancePublication}>
              {publishStep === 1 && (
                <>
                  <div className="form-section-title">
                    <span className="form-step-icon">
                      <Package size={19} />
                    </span>
                    <div>
                      <h2>{lang === "pt" ? "Comecemos pelo artigo" : "Let's start with your item"}</h2>
                      <p>
                        {lang === "pt"
                          ? "Quanto mais sincera a descrição, mais confiança."
                          : "Honest details make the best impressions."}
                      </p>
                    </div>
                  </div>
                  <div className="content-form-grid">
                    <div className="space-y-2">
                      <Label>{L.category} *</Label>
                      <Select value={publishCategory} onValueChange={setPublishCategory}>
                        <SelectTrigger className="h-11">
                          <SelectValue placeholder={L.allCategories} />
                        </SelectTrigger>
                        <SelectContent>
                          {CATEGORIES.map((item) => (
                            <SelectItem key={item.name} value={item.name}>
                              {categoryLabel(item.name)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </>
              )}
              {publishStep === 2 && (
                <div className="content-form-grid">
                    <InputField
                      label={L.title}
                      required
                      value={publishTitle}
                      onChange={setPublishTitle}
                      placeholder={lang === "pt" ? "Ex. iPhone 13, preto, 128 GB" : "e.g. iPhone 13, black, 128 GB"}
                      min={10}
                      max={120}
                    />
                    <InputField
                      label={L.price}
                      required
                      type="number"
                      value={publishPrice}
                      onChange={setPublishPrice}
                      min={1}
                      placeholder="350000"
                    />
                    <div className="full-row">
                      <InputField
                        label={L.description}
                        required
                        value={publishDescription}
                        onChange={setPublishDescription}
                        rows={5}
                        min={20}
                        max={3000}
                        placeholder={
                          lang === "pt"
                            ? "Conta-nos mais: estado, acessórios incluídos, quanto tempo tem..."
                            : "Tell us more: condition, included accessories, age..."
                        }
                      />
                    </div>
                </div>
              )}
              {publishStep === 3 && (
                <>
                  <div className="form-section-title">
                    <span className="form-step-icon">
                      <Camera size={19} />
                    </span>
                    <div>
                      <h2>{L.photos} *</h2>
                      <p>
                        {lang === "pt"
                          ? "Imagens claras e reais ajudam a vender."
                          : "Clear, genuine photos help your item sell."}
                      </p>
                    </div>
                  </div>
                  <label className="upload-dropzone">
                    <Upload size={21} />
                    <strong>{L.addPhoto}</strong>
                    <span>
                      {lang === "pt"
                        ? "Até 8 fotos · JPG, PNG, WEBP até 10 MB cada"
                        : "Up to 8 photos · JPG, PNG, WEBP up to 10 MB each"}
                    </span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      className="sr-only"
                      onChange={submitPhotos}
                    />
                  </label>
                  {publishPhotoUrls.length > 0 && (
                    <div className="image-preview-grid">
                      {publishPhotoUrls.map((url, index) => (
                        <div className="image-preview" key={url}>
                          <img src={url} alt={`${L.photos} ${index + 1}`} width={180} height={160} />
                          <button
                            type="button"
                            aria-label={L.close}
                            onClick={() => {
                              setPublishPhotoUrls((old) => old.filter((_, i) => i !== index));
                              setPublishPhotos((old) => old.filter((_, i) => i !== index));
                            }}
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  <label className="file-row">
                    <span>{L.video}</span>
                    <input
                      type="file"
                      accept="video/mp4,video/quicktime,video/webm"
                      onChange={(event) => setPublishVideo(event.target.files?.[0] ?? null)}
                    />
                    {publishVideo?.name}
                  </label>
                </>
              )}
              {publishStep === 4 && (
                <>
                  <div className="form-section-title">
                    <span className="form-step-icon">
                      <MapPin size={19} />
                    </span>
                    <div>
                      <h2>{lang === "pt" ? "Onde podemos encontrar-te?" : "Where can we find you?"}</h2>
                      <p>
                        {lang === "pt"
                          ? "Só mostramos a localização aproximada."
                          : "Only your approximate location is shown."}
                      </p>
                    </div>
                  </div>
                  <div className="content-form-grid">
                    <div className="space-y-2">
                      <Label>{L.province} *</Label>
                      <ProvinceSelect value={publishProvince} onChange={setPublishProvince} placeholder={L.province} />
                    </div>
                    <InputField
                      label={L.municipality}
                      required
                      value={publishMunicipality}
                      onChange={setPublishMunicipality}
                      placeholder="Viana"
                    />
                    <InputField label={lang === "pt" ? "Bairro (não aparece publicamente)" : "Neighborhood (not public)"} value={publishNeighborhood} onChange={setPublishNeighborhood} />
                  </div>
                </>
              )}
              {publishStep === 5 && (
                <div className="content-form-grid">
                    <div className="space-y-2">
                      <Label>{L.condition} *</Label>
                      <Select value={publishState} onValueChange={setPublishState}>
                        <SelectTrigger className="h-11">
                          <SelectValue placeholder={L.allConditions} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Como novo">{L.likeNew}</SelectItem>
                          <SelectItem value="Pouco usado">{L.littleUsed}</SelectItem>
                          <SelectItem value="Usado">{L.used}</SelectItem>
                          <SelectItem value="Novo">{lang === "pt" ? "Novo" : "New"}</SelectItem>
                          <SelectItem value="Muito usado">{lang === "pt" ? "Muito usado" : "Heavily used"}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  <InputField label={lang === "pt" ? "Número de série ou IMEI (quando aplicável)" : "Serial number or IMEI (if applicable)"} value={publishSerial} onChange={setPublishSerial} max={80} />
                  <p className="privacy-callout full-row">{lang === "pt" ? "Descreve o estado real. O Passaporte do produto é um processo separado da verificação da tua identidade." : "Describe the actual condition. Product passports are separate from your identity verification."}</p>
                </div>
              )}
              {publishStep === 6 && (
                <div className="publish-review">
                  <h2>{lang === "pt" ? "Revê o teu anúncio antes de publicar" : "Review your listing before publishing"}</h2>
                  <div className="image-preview-grid">{publishPhotoUrls.map((url, index) => <img key={index} src={url} width={180} height={160} alt={`${L.photos} ${index + 1}`} />)}</div>
                  <h3>{publishTitle}</h3><strong>{money(Number(publishPrice))}</strong>
                  <p className="product-description">{publishDescription}</p>
                  <p>{categoryLabel(publishCategory)} · {publishState} · {publishProvince} · {publishMunicipality}</p>
                  <p>{publishVideo ? `${L.video}: ${publishVideo.name}` : (lang === "pt" ? "Sem vídeo" : "No video")}</p>
                  <label className="terms-label"><Checkbox checked={publishAccepted} onCheckedChange={v => setPublishAccepted(v === true)} />{lang === "pt" ? "Confirmo que os dados são verdadeiros e que tenho autorização para vender este produto." : "I confirm these details are accurate and I am authorized to sell this product."}</label>
                  {demoMode && <p className="privacy-callout">{lang === "pt" ? "Anúncio de demonstração: guardado apenas neste navegador." : "Demo listing: saved only in this browser."}</p>}
                </div>
              )}
              {pendingFormError && (
                <p className="inline-error" role="alert">
                  {pendingFormError}
                </p>
              )}
              <div className="form-footer-actions">
                {publishStep > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setPendingFormError("");
                      setPublishStep((value) => value - 1);
                    }}
                  >
                    <ArrowLeft size={15} />
                    {L.back}
                  </Button>
                )}
                {publishStep < 6 ? (
                  <Button type="submit" className="form-primary" data-testid="wizard-next">
                    {L.next}
                    <ArrowRight size={15} />
                  </Button>
                ) : (
                  <Button type="submit" disabled={publishing} className="form-primary" data-testid="publish-submit">
                    <Plus size={16} />
                    {publishing ? (lang === "pt" ? "A guardar…" : "Saving…") : L.publish}
                  </Button>
                )}
              </div>
            </form>
          </main>
        )}

        {panel === "dashboard" && (
          <main className="page-shell interior-page dashboard-page">
            {!demoMode && savedListings.isError && <div role="alert" className="privacy-callout">{lang === "pt" ? "Não foi possível carregar os teus anúncios." : "Could not load your listings."}<Button variant="outline" onClick={() => void savedListings.refetch()}>{lang === "pt" ? "Tentar de novo" : "Try again"}</Button></div>}
            {!demoMode && savedListings.isPending && <p role="status">{lang === "pt" ? "A carregar anúncios…" : "Loading listings…"}</p>}
            <div className="dashboard-intro">
              <div>
                <div className="eyebrow">{L.forSeller}</div>
                <h1>{L.sellerDashboard}</h1>
                <p>
                  {lang === "pt"
                    ? `Olá, ${activeAccount?.full_name || "vendedor"}. Aqui está o pulso da tua loja.`
                    : `Hello ${activeAccount?.full_name || "seller"}. Here's your shop at a glance.`}
                </p>
              </div>
              <div className="dashboard-top-actions">
                <Button variant="outline" onClick={() => navigate("identity")}>
                  <UserCheck size={15} />
                  {L.identityTitle}
                </Button>
                <Button variant="outline" onClick={() => navigate("wallet")}>
                  <Wallet size={15} />
                  {L.walletTitle}
                </Button>
                <Button className="header-publish" onClick={() => navigate("publish")}>
                  <Plus size={16} />
                  {L.publishNew}
                </Button>
              </div>
            </div>
            <div className="stat-grid">
              <div className="stat-tile">
                <span>{L.statViews}</span>
                <strong>
                  {userListings.reduce((sum, item) => sum + item.views, 0).toLocaleString("pt-AO") || "0"}
                </strong>
                <Eye size={17} />
              </div>
              <div className="stat-tile">
                <span>{L.statChats}</span>
                <strong>{userListings.reduce((sum, item) => sum + item.messages, 0) || conversations.length}</strong>
                <MessageCircle size={17} />
              </div>
              <div className="stat-tile">
                <span>{L.earnings}</span>
                <strong>
                  {money(
                    orders.filter((item) => item.status === "released").reduce((sum, item) => sum + item.price, 0),
                  )}
                </strong>
                <Wallet size={17} />
              </div>
              <div className="stat-tile trust-stat">
                <span>{L.sellerBadge}</span>
                <strong>{sellerReputation ?? (lang === "pt" ? "Sem selo" : "No badge")}</strong>
                <BadgeCheck size={17} />
              </div>
            </div>
            <div className="seller-seal-line">
              <div className="seal-medal">
                <ShieldCheck size={20} />
                <div>
                  <strong>{L.levels}</strong>
                  <span>{demoMode ? L.silverRule : (lang === "pt" ? "O selo depende de vendas concluídas e avaliações reais; não é atribuído ao criar conta." : "Badges require completed sales and real reviews; creating an account does not grant one.")}</span>
                </div>
              </div>
              <button onClick={() => navigate("passport")}>
                {L.startPassport}
                <ArrowRight size={15} />
              </button>
            </div>
            <div className="dashboard-section">
              <SectionTitle
                title={L.myListings}
                action={
                  <Button size="sm" variant="outline" onClick={() => navigate("publish")}>
                    <Plus size={14} />
                    {L.publishNew}
                  </Button>
                }
              />
              <div className="dashboard-tabs">
                {[
                  ["live", L.live],
                  ["sold", L.sold],
                  ["paused", L.paused],
                ].map(([value, label]) => (
                  <button
                    key={value}
                    onClick={() => setTabFilter(value ?? "live")}
                    className={tabFilter === value ? "active" : ""}
                  >
                    {label}
                    <span>
                      {value === "live"
                        ? userListings.filter(item => (!item.status || item.status === "active") && !pausedIds.includes(item.id)).length
                        : value === "sold"
                          ? userListings.filter(item => item.status === "sold").length
                          : userListings.filter(item => item.status === "paused" || pausedIds.includes(item.id)).length}
                    </span>
                  </button>
                ))}
              </div>
              {userListings.length > 0 ? (
                <div className="listing-grid">
                  {userListings.filter(item => item.status !== "removed" && (tabFilter === "paused" ? (item.status === "paused" || pausedIds.includes(item.id)) : tabFilter === "sold" ? item.status === "sold" : (!item.status || item.status === "active") && !pausedIds.includes(item.id))).map((item, index) => (
                    <div key={item.id} className="own-listing">
                      <ListingCard item={item} index={index} />
                      <div className="own-listing-actions">
                        <Badge variant="outline">
                          {(pausedIds.includes(item.id) || item.status === "paused")
                            ? lang === "pt"
                              ? "Pausado"
                              : "Paused"
                            : lang === "pt"
                              ? "À venda"
                              : "For sale"}
                        </Badge>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            const title = window.prompt(
                              lang === "pt" ? "Novo título (mínimo 10 caracteres)" : "New title (min 10 characters)",
                              item.title,
                            );
                            if (title === null) return;
                            const price = Number(
                              window.prompt(lang === "pt" ? "Novo preço em Kz" : "New price in Kz", String(item.price)),
                            );
                            if (title.trim().length < 10 || !(price > 0)) {
                              toast.error(L.titleShort);
                              return;
                            }
                            void changeOwnListing(item, { title: title.trim(), price });
                          }}
                        >
                          {lang === "pt" ? "Editar" : "Edit"}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            const paused = pausedIds.includes(item.id) || item.status === "paused";
                            void changeOwnListing(item, { status: paused ? "active" : "paused" });
                          }}
                        >
                          {(pausedIds.includes(item.id) || item.status === "paused")
                            ? lang === "pt"
                              ? "Reativar"
                              : "Reactivate"
                            : lang === "pt"
                              ? "Pausar"
                              : "Pause"}
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => {
                            if (
                              !window.confirm(
                                lang === "pt"
                                  ? "Eliminar este anúncio? O histórico do Passaporte mantém-se."
                                  : "Delete this listing? Passport history is kept.",
                              )
                            )
                              return;
                            void changeOwnListing(item, { status: "removed" });
                          }}
                        >
                          {lang === "pt" ? "Eliminar" : "Delete"}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="seller-empty">
                  <div className="seller-empty-icon">
                    <Package size={24} />
                  </div>
                  <h3>{lang === "pt" ? "A tua montra está à espera." : "Your shop is waiting."}</h3>
                  <p>
                    {lang === "pt"
                      ? "Publica o primeiro anúncio e dá outra vida ao que já não usas."
                      : "Publish your first listing and give unused items a second life."}
                  </p>
                  <Button className="form-primary" onClick={() => navigate("publish")}>
                    <Plus size={16} />
                    {L.publishNew}
                  </Button>
                </div>
              )}
            </div>
            <div className="milestone-row">
              <SectionTitle eyebrow={L.trustSteps} title={L.levels} />
              <div className="milestone-grid">
                {[
                  [L.medal, L.medalRule, "seal-bronze"],
                  [L.silver, L.silverRule, "seal-silver"],
                  [L.gold, L.goldRule, "seal-gold"],
                  [L.diamond, L.diamondRule, "seal-diamond"],
                ].map(([name, rule, style]) => (
                  <Tooltip key={name}>
                    <TooltipTrigger asChild>
                      <div className={`milestone-chip ${style}`}>
                        <ShieldCheck size={15} />
                        <b>{name}</b>
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>{rule}</TooltipContent>
                  </Tooltip>
                ))}
              </div>
            </div>
          </main>
        )}

        {panel === "identity" && <IdentityPreparation lang={lang} demo={demoMode} phone={authPhone || (demoMode ? "923000456" : "")} onBack={() => navigate(role === "seller" ? "dashboard" : "home")} />}
        {panel === "agent" && role === "agent" && demoMode && <AgentDemo lang={lang} onBack={() => navigate("home")} />}

        {panel === "passport" && (
          <main className="page-shell form-page passport-page">
            <button className="breadcrumbs" onClick={() => navigate("home")}>
              <ArrowLeft size={15} />
              {L.goHome}
            </button>
            <div className="passport-page-hero">
              <span className="passport-page-badge">
                <TicketCheck size={16} /> REUSA AO · DIGITAL
              </span>
              <h1>{L.passportTitle}</h1>
              <p>{L.passportExplain}</p>
            </div>
            <PassportRecord lang={lang} item={selected?.passport ? selected : listings.find(item => item.passport)} demo={demoMode} verified={role !== "guest"} onVerify={() => role === "guest" ? showAuth() : navigate("identity")} onReport={() => { const item = selected?.passport ? selected : listings.find(item => item.passport); if (item) reportItem(item); }} onDetail={() => { const item = selected?.passport ? selected : listings.find(item => item.passport); if (item) openDetail(item); }} />
            {role === "seller" ? (
              <form className="content-form passport-builder" onSubmit={(event) => void createPassport(event)}>
                <div className="form-section-title">
                  <span className="form-step-icon">
                    <LockKeyhole size={18} />
                  </span>
                  <div>
                    <h2>{L.startPassport}</h2>
                    <p>{L.passportExplain}</p>
                  </div>
                </div>
                {userListings.length ? (
                  <div className="space-y-2">
                    <Label>{L.chooseListing} *</Label>
                    <Select value={passportListing} onValueChange={id => { setPassportListing(id); setPassportCode(`AO-${crypto.randomUUID().slice(0,8).toUpperCase()}`); setPassportSerial(listings.find(row => row.id === id)?.serialNumber ?? ""); }}>
                      <SelectTrigger>
                        <SelectValue placeholder={lang === "pt" ? "Escolhe um anúncio" : "Choose a listing"} />
                      </SelectTrigger>
                      <SelectContent>
                        {userListings.filter(item => item.status !== "removed").map((item) => (
                          <SelectItem key={item.id} value={item.id}>
                            {item.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                ) : (
                  <div className="privacy-callout">
                    <Package size={16} />
                    {L.noListings}
                  </div>
                )}
                {passportCode && <div className="privacy-callout"><TicketCheck size={20}/><span>{lang === "pt" ? "Escreve este código num papel e coloca-o ao lado do produto na fotografia e no vídeo:" : "Write this code on paper and place it beside the product in the photo and video:"} <strong>{passportCode}</strong></span></div>}
                <InputField label={lang === "pt" ? "Número de série ou IMEI" : "Serial number or IMEI"} value={passportSerial} onChange={setPassportSerial} required max={80} />
                <p className="auth-note">{lang === "pt" ? "Submissão para verificação; não é uma aprovação automática do produto. A análise por IA ainda não está integrada." : "Submitted for verification; this is not automatic product approval. AI analysis is not connected yet."}</p>
                <div className="upload-field">
                  <Label>{L.verifyPhoto} *</Label>
                  <label className="upload-dropzone small-dropzone">
                    <Camera size={17} />
                    <strong>{passportPhoto?.name ?? L.addPhoto}</strong>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="sr-only"
                      onChange={(event) => setPassportPhoto(event.target.files?.[0] ?? null)}
                    />
                  </label>
                </div>
                <div className="upload-field">
                  <Label>{L.verifyVideo} *</Label>
                  <label className="upload-dropzone small-dropzone">
                    <Upload size={17} />
                    <strong>
                      {passportVideo?.name ??
                        (lang === "pt"
                          ? "Escolher vídeo de pelo menos 10 segundos"
                          : "Choose a video at least 10 seconds long")}
                    </strong>
                    <input
                      type="file"
                      accept="video/mp4,video/quicktime,video/webm"
                      className="sr-only"
                      onChange={(event) => setPassportVideo(event.target.files?.[0] ?? null)}
                    />
                  </label>
                </div>
                {pendingFormError && (
                  <p role="alert" className="inline-error">
                    {pendingFormError}
                  </p>
                )}
                <Button className="form-primary" type="submit" disabled={passportSaving}>
                  <TicketCheck size={16} />
                  {L.startPassport}
                </Button>
              </form>
            ) : (
              <Button
                className="form-primary passport-action"
                onClick={() => (role === "guest" ? showAuth("seller") : navigate("dashboard"))}
              >
                <TicketCheck size={16} />
                {L.startPassport}
              </Button>
            )}
          </main>
        )}

        {panel === "notifications" && (
          <main className="page-shell interior-page">
            <div className="dashboard-intro">
              <div>
                <div className="eyebrow">ESTAMOS CONTIGO</div>
                <h1>{L.notifications}</h1>
                <p>
                  {lang === "pt"
                    ? "O que aconteceu na tua conta, à primeira vista."
                    : "What's happening with your account, at a glance."}
                </p>
              </div>
              <div className="notifications-header-icon">
                <BadgeCheck size={22} />
              </div>
            </div>
            <div className="notifications-bar">
              <span className="notifications-count">
                {unreadNotices} {L.unread}
              </span>
              <Button size="sm" variant="outline" onClick={markAllNoticesRead} disabled={!unreadNotices}>
                {L.markAllRead}
              </Button>
            </div>
            <div className="notification-list">
              {state.notices.map((notice, index) => {
                const Icon = NOTICE_ICONS[notice.icon];
                return (
                  <article className={`notification-row${notice.read ? " read" : ""}`} key={notice.id}>
                    <span className={`notification-icon notification-tone-${index % 4}`}>
                      <Icon size={18} />
                    </span>
                    <div>
                      <strong>{notice.title}</strong>
                      <p>{notice.body}</p>
                    </div>
                    <span className="notification-time">{L[notice.time]}</span>
                    <Button
                      aria-label={L.markRead}
                      variant="ghost"
                      size="icon"
                      onClick={() => markNotice(notice.id)}
                      disabled={notice.read}
                    >
                      <Check size={15} />
                    </Button>
                  </article>
                );
              })}
              {!state.notices.length && <p className="empty-note">{L.noNotifications}</p>}
            </div>
          </main>
        )}

        {panel === "chat" && (
          <main className="page-shell interior-page">
            <div className="dashboard-intro">
              <div>
                <div className="eyebrow">AQUI, AS CONVERSAS SÃO TUAS</div>
                <h1>{L.chatTitle}</h1>
              </div>
              <MessageCircle className="chat-heading-icon" size={23} />
            </div>
            {conversation ? (
              <section className="chat-layout">
                <aside className="chat-sidebar">
                  <div className="chat-sidebar-title">{L.messages}</div>
                  {conversations.map((item) => (
                    <button
                      key={item.id}
                      className={`chat-person ${activeConversation === item.id ? "active" : ""}`}
                      onClick={() => setActiveConversation(item.id)}
                    >
                      <span className="chat-avatar">{initials(item.peer)}</span>
                      <span>
                        <b>{item.peer}</b>
                        <small>{item.listing.title}</small>
                      </span>
                      <span className="chat-online-dot" />
                    </button>
                  ))}
                </aside>
                <div className="chat-window">
                  <div className="chat-item">
                    <img src={conversation.listing.image} alt={conversation.listing.title} width={42} height={42} />
                    <div>
                      <strong>{conversation.peer}</strong>
                      <span>{conversation.listing.title}</span>
                    </div>
                    <button aria-label={L.details} onClick={() => openDetail(conversation.listing)}>
                      <MoreHorizontal size={19} />
                    </button>
                  </div>
                  <div className="chat-secure-note">
                    <LockKeyhole size={13} />
                    <span>{CHAT_SAFETY[lang]}</span>
                    <Button variant="link" size="sm" onClick={() => setChatSafetyOpen(value => !value)}>{lang === "pt" ? "Saber mais" : "Learn more"}</Button>
                  </div>
                  {(chatSafetyOpen || !chatSafetyAccepted) && <section className="chat-safety-details">
                    <h3>{lang === "pt" ? "Proteção dentro da plataforma" : "Protection within the platform"}</h3>
                    <p>{CHAT_SAFETY[lang]}</p>
                    <p>{lang === "pt" ? "As regras de proteção aplicam-se ao Cofre e à entrega no Ponto Seguro. Pagamentos diretos e acordos por outras redes não permitem recuperar valores pela REUSA AO. A proteção reduz o risco, mas não o elimina." : "Protection rules apply to the Vault and Safe Point delivery. REUSA AO cannot recover direct payments or off-platform deals. Protection reduces risk, but does not eliminate it."}</p>
                    <p>{lang === "pt" ? "Demonstração: contactos explícitos são ocultados por regras de texto. Não existe ainda análise por IA no servidor." : "Demo: explicit contacts are masked by text rules. Server-side AI analysis is not yet connected."}</p>
                    <label className="terms-label"><Checkbox checked={chatSafetyAccepted} onCheckedChange={value => { setChatSafetyAccepted(value === true); setChatSafetyOpen(false); }} />{lang === "pt" ? "Li e compreendi" : "I have read and understood"}</label>
                  </section>}
                  <div className="chat-bubbles">
                    <div className="chat-system-card">{CHAT_SAFETY[lang]}</div>
                    {conversation.messages.map((message) => (
                      <div key={message.id} className={`chat-message ${message.mine ? "mine" : "theirs"}`}>
                        <span>{message.body}</span>
                        <small>{message.mine ? (lang === "pt" ? "Tu" : "You") : message.sender} · 14:32</small>
                      </div>
                    ))}
                  </div>
                  {conversation.offer && (
                    <div className="offer-summary">
                      <TrendingDown size={15} />
                      {L.offer}: <strong>{money(conversation.offer)}</strong>
                      <span>{lang === "pt" ? "Proposta enviada" : "Offer sent"}</span>
                    </div>
                  )}
                  <form className="chat-composer" onSubmit={postMessage}>
                    <button
                      type="button"
                      className="chat-attach"
                      aria-label={L.addPhoto}
                      disabled
                      title={lang === "pt" ? "Envio protegido de anexos ainda não integrado." : "Protected attachments are not connected yet."}
                    >
                      <Camera size={17} />
                    </button>
                    <Input
                      aria-label={L.messagePlaceholder}
                      value={messageDraft}
                      onChange={(event) => setMessageDraft(event.target.value)}
                      placeholder={L.messagePlaceholder}
                      maxLength={2000}
                    />
                    <Button type="submit" aria-label={L.sendOffer}>
                      <Send size={16} />
                    </Button>
                  </form>
                </div>
              </section>
            ) : (
              <section className="no-chat">
                <span className="no-chat-icon">
                  <MessageCircle size={22} />
                </span>
                <h2>{L.chatTitle}</h2>
                <p>{L.noChats}</p>
                <Button variant="outline" onClick={() => navigate("search")}>
                  {L.explore}
                  <ArrowRight size={14} />
                </Button>
              </section>
            )}
          </main>
        )}

        {panel === "wallet" && (
          <main className="page-shell interior-page wallet-page">
            <div className="dashboard-intro">
              <div>
                <div className="eyebrow">REUSA AO · PROTEÇÃO</div>
                <h1>{L.walletTitle}</h1>
                <p>{L.simulated}</p>
              </div>
              <LockKeyhole className="wallet-heading-icon" size={24} />
            </div>
            <div className="wallet-totals">
              <article className="wallet-main-stat">
                <span>
                  <LockKeyhole size={14} /> {L.held}
                </span>
                <strong>
                  {money(
                    orders
                      .filter((item) => !["released", "cancelled"].includes(item.status))
                      .reduce((sum, item) => sum + item.price, 0),
                  )}
                </strong>
                <small>{L.vaultNote}</small>
              </article>
              <article>
                <span>{L.available}</span>
                <strong>
                  {money(
                    orders.filter((item) => item.status === "released").reduce((sum, item) => sum + item.price, 0),
                  )}
                </strong>
              </article>
              <article>
                <span>{L.entered}</span>
                <strong>
                  {money(
                    orders.filter((item) => item.status === "released").reduce((sum, item) => sum + item.price, 0),
                  )}
                </strong>
              </article>
            </div>
            <section className="wallet-history">
              <div className="wallet-history-heading">
                <h2>{L.history}</h2>
                <Badge variant="outline">{orders.length}</Badge>
              </div>
              {orders.length ? (
                <div className="transaction-list">
                  {userOrders.map((order) => (
                    <article className="transaction-row" key={order.id}>
                      <span className={`transaction-icon ${order.status === "released" ? "transaction-ok" : ""}`}>
                        <ArrowDownUp size={16} />
                      </span>
                      <div>
                        <strong>{role === "seller" ? order.listing.title : order.listing.title}</strong>
                        <span>
                          {order.method} ·{" "}
                          {new Date(Number(order.id) || Date.now()).toLocaleDateString(
                            lang === "pt" ? "pt-AO" : "en-GB",
                          )}
                        </span>
                        <Badge variant="outline">{statusTranslation(order.status)}</Badge>
                      </div>
                      <strong>{money(order.price)}</strong>
                    </article>
                  ))}
                  {orders.map(
                    (item) =>
                      item.status === "awaiting_release_code" && (
                        <div key={`${item.id}-release`} className="release-workflow">
                          <div className="release-workflow-header">
                            <LockKeyhole size={17} />
                            <strong>{L.waitingCode}</strong>
                            <Badge variant="outline">
                              {item.expires && item.expires < Date.now()
                                ? lang === "pt"
                                  ? "Expirado"
                                  : "Expired"
                                : lang === "pt"
                                  ? "Protegido"
                                  : "Protected"}
                            </Badge>
                          </div>
                          <p>{L.codePrivate}</p>
                          {canViewReleaseCode(role) && item.code && item.expires && item.expires > Date.now() && (
                            <div className="buyer-code-box">
                              <span>{L.releaseCode}</span>
                              <strong data-testid="release-code">{item.code}</strong>
                              <span>{L.releaseAfter}</span>
                              <div>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={async () => {
                                    await navigator.clipboard.writeText(item.code ?? "");
                                    toast.success(L.codeCopied);
                                  }}
                                >
                                  <Copy size={14} />
                                  {L.copyCode}
                                </Button>
                                <Button
                                  size="sm"
                                  onClick={() => {
                                    const seller = conversations.find((row) => row.listing.id === item.listing.id);
                                    if (seller) {
                                      setActiveConversation(seller.id);
                                      setConversations((old) =>
                                        old.map((row) =>
                                          row.id === seller.id
                                            ? {
                                                ...row,
                                                messages: [
                                                  ...row.messages,
                                                  {
                                                    id: String(Date.now()),
                                                    sender: activeAccount?.full_name ?? "",
                                                    body: `${L.releaseCode}: ${item.code ?? ""}`,
                                                    mine: true,
                                                  },
                                                ],
                                              }
                                            : row,
                                        ),
                                      );
                                      navigate("chat");
                                    } else {
                                      toast.success(item.code ?? "");
                                    }
                                  }}
                                >
                                  {L.shareCode}
                                  <Send size={13} />
                                </Button>
                              </div>
                            </div>
                          )}
                          {role === "buyer" && item.expires && item.expires < Date.now() && (
                            <Button size="sm" onClick={() => void renewExpiredCode(item)}>
                              {L.renewCode}
                              <ArrowRight size={14} />
                            </Button>
                          )}
                          {role === "seller" && (
                            <form className="release-input-form" onSubmit={submitSellerCode}>
                              <div className="vault-breakdown">
                                <div>
                                  <span>{lang === "pt" ? "Valor da venda" : "Sale amount"}</span>
                                  <strong>{money(item.price)}</strong>
                                </div>
                                <div>
                                  <span>{L.fee}</span>
                                  <strong>− {money(item.fee)}</strong>
                                </div>
                                <div className="vault-total">
                                  <span>{lang === "pt" ? "Valor líquido a receber" : "Net amount"}</span>
                                  <strong>{money(item.price - item.fee)}</strong>
                                </div>
                              </div>
                              <p className="auth-note">
                                {lang === "pt"
                                  ? `Tentativas restantes: ${3 - item.attempts}`
                                  : `Attempts left: ${3 - item.attempts}`}
                              </p>
                              <div className="seller-code-cells code-boxes">
                                {codeDigits.map((digit, index) => (
                                  <Input
                                    key={index}
                                    ref={(el) => {
                                      codeRefs.current[index] = el;
                                    }}
                                    aria-label={`${lang === "pt" ? "Dígito" : "Digit"} ${index + 1}`}
                                    inputMode="numeric"
                                    maxLength={1}
                                    value={digit}
                                    className="code-box"
                                    onKeyDown={(event) => {
                                      if (event.key === "Backspace" && !digit && index > 0)
                                        codeRefs.current[index - 1]?.focus();
                                    }}
                                    onChange={(event) => {
                                      const v = event.target.value.replace(/\D/g, "").slice(-1);
                                      const next = [...codeDigits];
                                      next[index] = v;
                                      setCodeDigits(next);
                                      setReleaseInput(next.join(""));
                                      if (v && index < 3) codeRefs.current[index + 1]?.focus();
                                    }}
                                  />
                                ))}
                              </div>
                              <Button disabled={releaseInput.length !== 4} type="submit">
                                <LockKeyhole size={14} />
                                {lang === "pt"
                                  ? "Validar código e receber dinheiro"
                                  : "Validate code and receive money"}
                              </Button>
                            </form>
                          )}
                        </div>
                      ),
                  )}
                  {orders.map(
                    (item) =>
                      item.status === "disputed" && (
                        <div key={`${item.id}-dispute`} className="dispute-alert">
                          <ShieldAlert size={16} />
                          {L.disputes}
                        </div>
                      ),
                  )}
                  {orders.map(
                    (item) =>
                      item.status === "locked" && (
                        <div key={`${item.id}-locked`} className="dispute-alert">
                          <LockKeyhole size={16} />
                          {L.codeLocked}
                        </div>
                      ),
                  )}
                </div>
              ) : (
                <div className="seller-empty wallet-empty">
                  <span className="seller-empty-icon">
                    <Wallet size={24} />
                  </span>
                  <h3>{L.noTransactions}</h3>
                  <p>{L.simulated}</p>
                  <Button variant="outline" onClick={() => navigate("search")}>
                    {L.explore}
                    <ArrowRight size={14} />
                  </Button>
                </div>
              )}
            </section>
          </main>
        )}

        {panel === "vault" && activeOrder && (
          <main className="page-shell form-page vault-page">
            <button className="breadcrumbs" onClick={() => navigate("search")}>
              <ArrowLeft size={15} />
              {L.explore}
            </button>
            <div className="vault-top-art">
              <span className="vault-art-lock">
                <LockKeyhole size={26} />
              </span>
              <span className="vault-art-glint">✳</span>
            </div>
            <div className="form-page-heading">
              <div className="eyebrow">{lang === "pt" ? "COFRE · PASSO 1 / 4" : "VAULT · STEP 1 / 4"}</div>
              <h1>{lang === "pt" ? "Resumo e pagamento" : "Summary and payment"}</h1>
              <p>{L.vaultNote}</p>
            </div>
            <div className="vault-product-card">
              <img src={activeOrder.listing.image} alt={activeOrder.listing.title} width={88} height={88} />
              <div>
                <span>{activeOrder.listing.seller}</span>
                <strong>{activeOrder.listing.title}</strong>
                <span>
                  {activeOrder.listing.province} · {activeOrder.method}
                </span>
              </div>
              <strong>{money(activeOrder.price)}</strong>
            </div>
            <div className="vault-breakdown">
              <div>
                <span>{L.price}</span>
                <strong>{money(activeOrder.price)}</strong>
              </div>
              <div>
                <span>
                  {lang === "pt" ? "Taxa de proteção do comprador" : "Buyer protection fee"}
                </span>
                <strong>{money(activeOrder.fee)}</strong>
              </div>
              <div className="vault-total">
                <span>{L.total}</span>
                <strong>{money(activeOrder.price + activeOrder.fee)}</strong>
              </div>
            </div>
            <div className="privacy-callout">
              <ShieldCheck size={18} />
              <span>{L.vaultNote}</span>
            </div>
            <div className="privacy-callout"><MapPin size={18} /><span>{lang === "pt" ? "Ponto Seguro Viana · Local fictício de demonstração · Segunda a sábado, 09:00–17:00. Pagamento e entrega simulados; não transfiras dinheiro real." : "Viana Safe Point · Fictional demo location · Monday–Saturday, 09:00–17:00. Simulated payment and delivery; do not transfer real money."}</span></div>
            <form
              className="content-form receipt-form"
              onSubmit={(event) => {
                event.preventDefault();
                if (!paymentConditionsAccepted) { toast.error(lang === "pt" ? "Aceita as condições de entrega antes de continuar." : "Accept delivery conditions to continue."); return; }
                setOrders((old) =>
                  old.map((order) => (order.id === activeOrder?.id ? { ...order, method: paymentMethod } : order)),
                );
                navigate("receipt");
              }}
            >
              <label className="terms-label"><Checkbox checked={paymentConditionsAccepted} onCheckedChange={value => setPaymentConditionsAccepted(value === true)} />{lang === "pt" ? "Li e aceito os prazos de depósito e levantamento (48 horas) e a taxa de não levantamento apresentada na demonstração: 3%, mínimo 1.000 Kz, máximo 10.000 Kz." : "I accept the deposit and collection deadlines (48 hours) and demo non-collection fee: 3%, minimum 1,000 Kz, maximum 10,000 Kz."}</label>
              <div className="space-y-2">
                <Label>{L.paymentMethod} *</Label>
                <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                  <SelectTrigger className="h-11">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Multicaixa Express">{L.multicaixa}</SelectItem>
                    <SelectItem value="Transferência bancária">{L.transfer}</SelectItem>
                    <SelectItem value="TPA">{L.card}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="form-primary" type="submit">
                {L.continuePayment}
                <ArrowRight size={15} />
              </Button>
            </form>
            <p className="demo-disclaimer">
              <CircleHelp size={13} />
              {L.simulated}
            </p>
          </main>
        )}

        {panel === "receipt" && activeOrder && (
          <main className="page-shell form-page">
            <button className="breadcrumbs" onClick={() => navigate("vault")}>
              <ArrowLeft size={15} />
              {L.releaseTitle}
            </button>
            <div className="form-page-heading">
              <div className="eyebrow">COFRE · PASSO 2 / 4</div>
              <h1>{L.receiptTitle}</h1>
              <p>{L.simulated}</p>
            </div>
            <form className="content-form" onSubmit={(event) => void submitOrderReceipt(event)}>
              <label className="upload-dropzone">
                <Upload size={22} />
                <strong>{receiptFile?.name ?? L.uploadReceipt}</strong>
                <span>
                  {lang === "pt" ? "JPG, PNG ou PDF · O comprovativo é privado" : "JPG, PNG or PDF · Private receipt"}
                </span>
                <input
                  required
                  type="file"
                  accept="image/jpeg,image/png,application/pdf"
                  className="sr-only"
                  onChange={(event) => setReceiptFile(event.target.files?.[0] ?? null)}
                />
              </label>
              <InputField
                required
                label={L.receiptAmount}
                type="number"
                value={receiptAmount}
                onChange={setReceiptAmount}
                min={1}
                placeholder={String(activeOrder.price + activeOrder.fee)}
              />
              <p className="auth-note">
                {lang === "pt"
                  ? `Introduz o total pago: ${money(activeOrder.price + activeOrder.fee)}`
                  : `Enter the total paid: ${money(activeOrder.price + activeOrder.fee)}`}
              </p>
              <InputField
                required
                label={L.operation}
                value={operationReference}
                onChange={setOperationReference}
                placeholder="MCX-2026-0000"
                max={120}
              />
              {pendingFormError && (
                <p className="inline-error" role="alert">
                  {pendingFormError}
                </p>
              )}
              <div className="privacy-callout">
                <ShieldCheck size={18} />
                {lang === "pt"
                  ? "Comprovativos repetidos ou divergentes ficam sinalizados para análise."
                  : "Repeated or mismatched receipts are flagged for review."}
              </div>
              <Button className="form-primary" type="submit">
                <ShieldCheck size={16} />
                {L.validateReceipt}
              </Button>
              <p className="demo-disclaimer">
                <CircleHelp size={13} />
                {L.simulated}
              </p>
            </form>
          </main>
        )}

        {panel === "delivery" && activeOrder && (
          <main className="page-shell form-page delivery-page">
            <span className="delivery-check">
              <CheckCircle2 size={32} />
            </span>
            <div className="eyebrow">COFRE · PASSO 3 / 4</div>
            <h1>{L.releaseTitle}</h1>
            <p className="delivery-intro">{L.vaultNote}</p>
            <div className="delivery-item">
              <img src={activeOrder.listing.image} alt={activeOrder.listing.title} width={70} height={70} />
              <span>
                <strong>{activeOrder.listing.title}</strong>
                <small>{money(activeOrder.price)}</small>
              </span>
            </div>
            <div className="privacy-callout">
              <ShieldCheck size={18} />
              {L.codePrivate}
            </div>
            <Button className="form-primary" onClick={() => void submitRelease("confirm_delivery")}>
              <CheckCircle2 size={16} />
              {L.releaseBuyer}
            </Button>
            <Button variant="outline" className="delivery-problem" onClick={() => void submitRelease("dispute")}>
              <ShieldAlert size={15} />
              {L.problemReceived}
            </Button>
            <p className="demo-disclaimer">
              <CircleHelp size={13} />
              {L.simulated}
            </p>
          </main>
        )}

        {panel === "report" && (
          <main className="page-shell form-page">
            <button className="breadcrumbs" onClick={() => navigate("home")}>
              <ArrowLeft size={15} />
              {L.goHome}
            </button>
            <div className="form-page-heading">
              <div className="eyebrow">PROTEGER A COMUNIDADE</div>
              <h1>{L.reportTitle}</h1>
              <p>{L.simulated}</p>
            </div>
            <form className="content-form" onSubmit={(event) => void submitReport(event)}>
              <div className="space-y-2">
                <Label>{L.reportReason} *</Label>
                <Select value={reportReason} onValueChange={setReportReason}>
                  <SelectTrigger>
                    <SelectValue placeholder={L.reportReason} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fake">{L.reasonFake}</SelectItem>
                    <SelectItem value="seller">{L.reasonSeller}</SelectItem>
                    <SelectItem value="receipt">{L.reasonReceipt}</SelectItem>
                    <SelectItem value="photo">{L.reasonPhoto}</SelectItem>
                    <SelectItem value="other">{L.reasonOther}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <InputField
                label={L.reportDescription}
                required
                value={reportDescription}
                onChange={setReportDescription}
                rows={6}
                min={20}
                max={2000}
                placeholder={
                  lang === "pt"
                    ? "Descreve os factos para nos ajudar a analisar..."
                    : "Describe what happened so we can review it..."
                }
              />
              <label className="file-row">
                <span>{L.evidence}</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(event) => setReportEvidence(event.target.files?.[0] ?? null)}
                />
                {reportEvidence?.name ?? ""}
              </label>
              {pendingFormError && (
                <p role="alert" className="inline-error">
                  {pendingFormError}
                </p>
              )}
              <Button className="form-primary" type="submit">
                <Shield size={16} />
                {L.submitReport}
              </Button>
            </form>
          </main>
        )}

        {panel === "review" && (
          <main className="page-shell form-page">
            <button className="breadcrumbs" onClick={() => navigate("wallet")}>
              <ArrowLeft size={15} />
              {L.walletTitle}
            </button>
            <div className="form-page-heading">
              <div className="eyebrow">NEGÓCIOS COM RESPEITO</div>
              <h1>{L.reviewTitle}</h1>
            </div>
            <form className="content-form" onSubmit={(event) => void reviewSubmit(event)}>
              <Label>{L.rating} *</Label>
              <div className="review-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    aria-label={`${star} ${L.rating}`}
                    onClick={() => setReviewRating(star)}
                  >
                    <Star size={30} fill={reviewRating >= star ? "currentColor" : "none"} />
                  </button>
                ))}
              </div>
              <InputField
                label={L.comment}
                required
                value={reviewComment}
                onChange={setReviewComment}
                rows={5}
                min={10}
                max={1200}
                placeholder={lang === "pt" ? "Conta como correu o negócio..." : "Tell us how your experience went..."}
              />
              {pendingFormError && (
                <p role="alert" className="inline-error">
                  {pendingFormError}
                </p>
              )}
              <Button className="form-primary" type="submit">
                <Star size={16} />
                {L.sendReview}
              </Button>
            </form>
          </main>
        )}

        {panel === "admin" && role === "admin" && (
          <main className="page-shell interior-page admin-page">
            <div className="dashboard-intro">
              <div>
                <div className="eyebrow">REUSA AO · SEGURANÇA</div>
                <h1>{L.adminTitle}</h1>
                <p>{L.adminSub}</p>
              </div>
              <Shield className="admin-heading-icon" size={24} />
            </div>
            {demoMode && <DisputeDemo lang={lang} />}
            <div className="admin-demo-notice">
              <ShieldAlert size={17} />
              {L.adminHint}
            </div>
            <form
              className="admin-fee-form"
              onSubmit={(event) => {
                event.preventDefault();
                if (!(feePercent > 0 && feePercent < 50)) {
                  toast.error(
                    lang === "pt" ? "A taxa deve estar entre 0,1% e 49%." : "The fee must be between 0.1% and 49%.",
                  );
                  return;
                }
                if (!Number.isFinite(buyerProtectionFee) || buyerProtectionFee < 0) { toast.error(L.required); return; }
                localStorage.setItem("reusa-fee", String(feePercent));
                localStorage.setItem("reusa-buyer-fee", String(buyerProtectionFee));
                toast.success(
                  lang === "pt"
                    ? `Taxa da plataforma definida em ${feePercent}% (demonstração).`
                    : `Platform fee set to ${feePercent}% (demo).`,
                );
              }}
            >
              <Label htmlFor="fee-input">{lang === "pt" ? "Taxa da plataforma (%)" : "Platform fee (%)"}</Label>
              <Label htmlFor="buyer-protection-fee">{lang === "pt" ? "Taxa de proteção do comprador (Kz, demonstração)" : "Buyer protection fee (Kz, demo)"}</Label>
              <Input id="buyer-protection-fee" type="number" min={0} value={buyerProtectionFee} onChange={event => setBuyerProtectionFee(Number(event.target.value))} />
              <Input
                id="fee-input"
                type="number"
                step="0.1"
                min={0.1}
                max={49}
                value={feePercent}
                onChange={(event) => setFeePercent(Number(event.target.value))}
                className="h-10 w-28"
              />
              <Button size="sm" type="submit">
                {lang === "pt" ? "Guardar taxa" : "Save fee"}
              </Button>
              <span className="auth-note">
                {lang === "pt"
                  ? `Exemplo: 250 000 Kz → comissão ${money(vaultBreakdown(250000, feePercent).fee)}, vendedor recebe ${money(vaultBreakdown(250000, feePercent).sellerNet)}`
                  : `Example: 250,000 Kz → fee ${money(vaultBreakdown(250000, feePercent).fee)}, seller receives ${money(vaultBreakdown(250000, feePercent).sellerNet)}`}
              </span>
            </form>
            <div className="stat-grid">
              <div className="stat-tile">
                <span>{L.usersCount}</span>
                <strong>2 481</strong>
                <User size={17} />
              </div>
              <div className="stat-tile">
                <span>{L.listingCount}</span>
                <strong>{listings.length.toLocaleString("pt-AO")}</strong>
                <ShoppingBag size={17} />
              </div>
              <div className="stat-tile">
                <span>{L.reportCount}</span>
                <strong>{adminFlags.length.toLocaleString("pt-AO")}</strong>
                <ShieldAlert size={17} />
              </div>
            </div>
            <div className="moderation-table">
              <div className="moderation-table-title">
                <div>
                  <div className="eyebrow">{L.teamFocus}</div>
                  <h2>{L.flagged}</h2>
                </div>
                <span>
                  {adminFlags.length} {lang === "pt" ? "sinais" : "signals"}
                </span>
              </div>
              {adminFlags.map((flag) => (
                <article className="moderation-row" key={flag}>
                  <span className="moderation-alert-icon">
                    <ShieldAlert size={17} />
                  </span>
                  <div>
                    <strong>
                      {flag === "receipt" ? L.flaggedReceipt : flag === "profile" ? L.suspiciousUser : L.reportTitle}
                    </strong>
                    <span>
                      {flag === "receipt"
                        ? "AO–TX–83421 · 350 000 Kz"
                        : flag === "profile"
                          ? "Luanda · 14:32"
                          : L.reportTitle}
                    </span>
                  </div>
                  <div className="moderation-actions">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setAdminFlags((old) => old.filter((item) => item !== flag));
                        notify(L.approve);
                      }}
                    >
                      {L.approve}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setAdminFlags((old) => old.filter((item) => item !== flag));
                        notify(L.block);
                      }}
                    >
                      {flag === "receipt" ? L.block : L.ban}
                    </Button>
                    <Button
                      aria-label={L.remove}
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        setAdminFlags((old) => old.filter((item) => item !== flag));
                        notify(L.remove);
                      }}
                    >
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </article>
              ))}
              {!adminFlags.length && <p className="empty-note">{L.noNotifications}</p>}
            </div>
            <div className="admin-demo-notice">
              <LockKeyhole size={16} />
              {lang === "pt"
                ? "Demonstração local: os botões alteram apenas exemplos e não aplicam permissões nem decisões reais."
                : "Local demonstration: these buttons change examples only, not real permissions or decisions."}
            </div>
          </main>
        )}

        {(modal === "detail" || modal === "profile" || modal === "offer" || modal === "report") && selected && (
          <div
            className="modal-layer"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setModal("none");
            }}
          >
            <section
              className={`detail-dialog ${modal === "offer" || modal === "report" ? "small-dialog" : ""}`}
              role="dialog"
              aria-modal="true"
            >
              <button
                className="modal-close"
                aria-label={L.close}
                onClick={() => {
                  setModal("none");
                  setPendingFormError("");
                }}
              >
                <X size={18} />
              </button>
              {modal === "detail" && (
                <>
                  <div className="detail-gallery">
                    <button className="detail-main-image" onClick={() => setViewerOpen(true)}>
                      <img src={detailGallery || selected.image} alt={selected.title} width={1024} height={1024} />
                      <span className="detail-image-expand">
                        <ArrowRight size={15} />
                      </span>
                    </button>
                    {selected.video ? (
                      <video
                        className="detail-video"
                        src={selected.video}
                        controls
                        playsInline
                        preload="none"
                        poster={selected.image}
                        aria-label={lang === "pt" ? "Vídeo do produto (10 s)" : "Product video (10 s)"}
                      />
                    ) : (
                      <p className="auth-note">
                        {lang === "pt" ? "Este anúncio ainda não tem vídeo." : "This listing has no video yet."}
                      </p>
                    )}
                    <div className="detail-thumbnails">
                      {(selected.images?.length ? selected.images : [selected.image]).map((image, index) => (
                        <button
                          onClick={() => setDetailGallery(image)}
                          className={(detailGallery || selected.image) === image && index === 0 ? "selected" : ""}
                          key={`${index}-${image}`}
                        >
                          <img src={image} alt={`${L.details} ${index + 1}`} width={74} height={72} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="detail-info">
                    <div className="detail-tags">
                      <Badge variant="secondary">{selected.state}</Badge>
                      {selected.verified && (
                        <Badge className="badge-verified">
                          <BadgeCheck size={12} />
                          {L.authentic}
                        </Badge>
                      )}
                      {selected.passport && (
                        <Badge variant="outline">
                          <TicketCheck size={12} />
                          {L.pass}
                        </Badge>
                      )}
                    </div>
                    <p className="detail-location">
                      <MapPin size={14} />
                      {selected.province}, Angola
                    </p>
                    <h2>{lang === "pt" ? selected.title : selected.enTitle}</h2>
                    <p className="detail-condition">
                      {lang === "pt"
                        ? selected.state
                        : selected.state === "Pouco usado"
                          ? "Gently used"
                          : selected.state}
                    </p>
                    <strong className="detail-price">{money(selected.price)}</strong>
                    {selected.risk !== "low" && (
                      <div className={`risk-notice ${selected.risk === "high" ? "danger-notice" : "warning-notice"}`}>
                        <ShieldAlert size={17} />
                        <div>
                          <strong>{L.riskTitle}</strong>
                          <span>{selected.risk === "high" ? L.riskHigh : L.riskMed}</span>
                        </div>
                      </div>
                    )}
                    <p className="detail-description">
                      {selected.description ?? (lang === "pt"
                        ? "Em bom estado de conservação. Testado e funcional. Compra tranquila com entrega a combinar em local público."
                        : "Well cared for and fully tested. Arrange a safe handover in a public place.")}
                    </p>
                    {selected.passport && (
                      <button className="passport-detail-row" onClick={() => navigate("passport")}>
                        <span>
                          <TicketCheck size={16} />
                          {L.ownerHistoryPage}
                        </span>
                        <strong>{selected.passport}</strong>
                        <ArrowRight size={14} />
                      </button>
                    )}
                    <div className="detail-seller">
                      <button
                        onClick={() => {
                          setModal("profile");
                          setPanelDetailTab("seller");
                        }}
                        className="seller-avatar"
                      >
                        {initials(selected.seller)}
                      </button>
                      <button
                        className="detail-seller-name"
                        onClick={() => {
                          setModal("profile");
                          setPanelDetailTab("seller");
                        }}
                      >
                        <b>{selected.seller}</b>
                        <span>
                          <Star size={12} fill="currentColor" /> {selected.rating.toFixed(1)} · 18 {L.reviews} ·{" "}
                          {selected.province}
                        </span>
                      </button>
                      {selected.verified && (
                        <span className="verified-icon">
                          <BadgeCheck size={19} />
                        </span>
                      )}
                    </div>
                    <p className="chat-system-card">{lang === "pt" ? "Compra protegida REUSA AO: paga e recebe só pela plataforma. Neste protótipo, pagamentos e entrega são simulados." : "REUSA AO protected purchase: pay and receive only through the platform. Payments and delivery in this prototype are simulated."}</p>
                    <div className="detail-actions">
                      <Button
                        className="detail-buy"
                        onClick={() => {
                          setModal("none");
                          createOrder(selected);
                        }}
                      >
                        <ShieldCheck size={15} />
                        {L.buy}
                      </Button>
                      <Button variant="outline" onClick={() => startConversation(selected, L.buyerThanks)}>
                        <MessageCircle size={15} />
                        {L.messageSeller}
                      </Button>
                      <Button variant="outline" className="negotiate-button" onClick={() => openOffer(selected)}>
                        <ArrowDownUp size={14} />
                        {L.makeOffer}
                      </Button>
                    </div>
                    <div className="detail-secondary-actions">
                      <button onClick={() => toggleFavorite(selected)}>
                        <Heart size={15} />
                        {state.favorites.includes(selected.id) ? L.addedToasts : L.favorite}
                      </button>
                      <button onClick={() => reportItem(selected)}>
                        <ShieldAlert size={15} />
                        {L.report}
                      </button>
                      <button
                        onClick={() => {
                          setModal("none");
                          setPanel("wallet");
                        }}
                      >
                        {L.walletTitle}
                        <ArrowRight size={13} />
                      </button>
                    </div>
                  </div>
                </>
              )}
              {modal === "profile" && (
                <div className="seller-profile-panel">
                  <div className="seller-profile-cover">
                    <span className="seller-profile-seal">
                      <BadgeCheck size={16} /> REUSA AO
                    </span>
                  </div>
                  <div className="seller-profile-main">
                    <span className="seller-profile-avatar">{initials(selected.seller)}</span>
                    <div className="seller-profile-title">
                      <div className="eyebrow">{L.sellerBadge.toUpperCase()}</div>
                      <h2>{selected.seller}</h2>
                      <span>
                        <BadgeCheck size={14} />
                        {selected.verified ? L.authentic : L.sellerBadge} · <Star size={13} fill="currentColor" />{" "}
                        {selected.rating.toFixed(1)}
                      </span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setModal("none");
                        startConversation(selected, L.buyerThanks);
                      }}
                    >
                      <MessageCircle size={14} />
                      {L.messageSeller}
                    </Button>
                  </div>
                  <p className="profile-intro">
                    {L.profileTagline} · {selected.province}, Angola.
                  </p>
                  <div className="profile-numbers">
                    <span>
                      <strong>42</strong>
                      {L.sales}
                    </span>
                    <span>
                      <strong>18</strong>
                      {L.reviews}
                    </span>
                    <span>
                      <strong>1 ano</strong>
                      {L.member}
                    </span>
                  </div>
                  <div className="profile-stories">
                    <SectionTitle title={lang === "pt" ? "Outros artigos desta loja" : "More from this seller"} />
                    <div className="listing-grid profile-listings">
                      {listings
                        .filter((item) => item.seller === selected.seller)
                        .map((item, index) => (
                          <ListingCard key={item.id} item={item} index={index} />
                        ))}
                    </div>
                  </div>
                  <div className="seller-profile-foot">
                    <span>
                      <ShieldCheck size={16} />
                      {L.safeTrade}
                    </span>
                    <button
                      onClick={() => {
                        setModal("none");
                        navigate("passport");
                      }}
                    >
                      {L.ownerHistoryPage}
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              )}
              {modal === "offer" && (
                <form className="modal-form" onSubmit={sendOffer}>
                  <div className="modal-icon orange-icon">
                    <ArrowDownUp size={20} />
                  </div>
                  <div className="eyebrow">REUSA AO · {L.negotiation.toUpperCase()}</div>
                  <h2>{L.offerQuestion}</h2>
                  <p>
                    {selected.title} · {money(selected.price)}
                  </p>
                  <InputField
                    id="offer-price"
                    label={L.offer}
                    required
                    type="number"
                    min={1}
                    max={selected.price}
                    value={offerDraft}
                    onChange={setOfferDraft}
                    placeholder={L.offerPlaceholder}
                  />
                  {pendingFormError && (
                    <p role="alert" className="inline-error">
                      {pendingFormError}
                    </p>
                  )}
                  <Button className="form-primary" type="submit">
                    {L.sendOffer}
                    <ArrowRight size={15} />
                  </Button>
                  <p className="demo-disclaimer">
                    <LockKeyhole size={13} />
                    {L.safeTrade}
                  </p>
                </form>
              )}
              {modal === "report" && (
                <form className="modal-form" onSubmit={(event) => void submitReport(event)}>
                  <div className="modal-icon orange-icon">
                    <ShieldAlert size={20} />
                  </div>
                  <div className="eyebrow">PROTEÇÃO DA COMUNIDADE</div>
                  <h2>{L.reportTitle}</h2>
                  <div className="space-y-2">
                    <Label>{L.reportReason} *</Label>
                    <Select value={reportReason} onValueChange={setReportReason}>
                      <SelectTrigger>
                        <SelectValue placeholder={L.reportReason} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fake">{L.reasonFake}</SelectItem>
                        <SelectItem value="seller">{L.reasonSeller}</SelectItem>
                        <SelectItem value="receipt">{L.reasonReceipt}</SelectItem>
                        <SelectItem value="photo">{L.reasonPhoto}</SelectItem>
                        <SelectItem value="other">{L.reasonOther}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <InputField
                    label={L.reportDescription}
                    required
                    value={reportDescription}
                    onChange={setReportDescription}
                    rows={4}
                    min={20}
                    max={2000}
                    placeholder={lang === "pt" ? "Descreve os factos..." : "Tell us what happened..."}
                  />
                  <label className="file-row">
                    <span>{L.evidence}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(event) => setReportEvidence(event.target.files?.[0] ?? null)}
                    />
                    {reportEvidence?.name ?? ""}
                  </label>
                  {pendingFormError && (
                    <p role="alert" className="inline-error">
                      {pendingFormError}
                    </p>
                  )}
                  <Button className="form-primary" type="submit">
                    <Shield size={15} />
                    {L.submitReport}
                  </Button>
                </form>
              )}
            </section>
          </div>
        )}

        {viewerOpen && (
          <div className="lightbox-layer" onClick={() => setViewerOpen(false)}>
            <button aria-label={L.close} onClick={() => setViewerOpen(false)}>
              <X size={22} />
            </button>
            <img src={detailGallery || selected?.image} alt={selected?.title ?? L.details} width={1024} height={1024} />
          </div>
        )}

        <nav className="mobile-bottom-nav" aria-label={lang === "pt" ? "Navegação" : "Navigation"}>
          {headerNav
            .filter((item) => ["home", "search", "chat", "notifications", "admin"].includes(item.key))
            .map(({ key, label, icon: Icon, count }) => (
              <button key={key} className={panel === key ? "active" : ""} onClick={() => navigate(key)}>
                <span className="mobile-icon-wrap">
                  <Icon size={19} />
                  {Boolean(count) && <i>{count}</i>}
                </span>
                <span>{label}</span>
              </button>
            ))}
          <button
            className={panel === "dashboard" || panel === "wallet" ? "active" : ""}
            onClick={() => navigate(role === "seller" ? "dashboard" : role === "admin" ? "admin" : "wallet")}
          >
            <span className="mobile-icon-wrap">
              <User size={19} />
            </span>
            <span>{role === "admin" ? L.admin : L.forYou}</span>
          </button>
        </nav>
        <Toaster position="top-center" richColors theme={dark ? "dark" : "light"} closeButton />
      </div>
    </TooltipProvider>
  );
}

function GoogleMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

function LovableMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" width="18" height="18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M18 30.2C15 27.6 5 20.2 5 12.8a7.2 7.2 0 0 1 13-4.4 7.2 7.2 0 0 1 13 4.4c0 7.4-10 14.8-13 17.4Z"
        fill="currentColor"
      />
      <path
        d="M18 29.7C14.9 27 5.3 20 5.3 12.8A6.9 6.9 0 0 1 18 8.7a6.9 6.9 0 0 1 12.7 4.1c0 7.2-9.6 14.2-12.7 16.9Z"
        fill="var(--primary)"
      />
    </svg>
  );
}

const Store = ShoppingBag;
const BellIcon = BadgeCheck;

/** Client-safe rules shared by forms and tests; database policies remain authoritative. */
export type PublishDraft = { category: string; title: string; price: string; description: string; photos: number; province: string; municipality: string; condition: string };
export function publicationError(d: PublishDraft, step: number): string | null {
  if (step === 1 && !d.category) return 'category';
  if (step === 2) {
    if (d.title.trim().length < 10) return 'title';
    if (!Number.isFinite(Number(d.price)) || Number(d.price) <= 0) return 'price';
    if (d.description.trim().length < 20) return 'description';
  }
  if (step === 3 && d.photos < 1) return 'photos';
  if (step === 4 && (!d.province || !d.municipality.trim())) return 'location';
  if (step === 5 && !d.condition) return 'condition';
  return null;
}
export function firstPublicationError(d: PublishDraft) {
  for (let step = 1; step <= 5; step++) { const error = publicationError(d, step); if (error) return { step, error }; }
  return null;
}
export type ReputationStats = { daysActive: number; sales: number; rating: number; complaints: number; fastReplies: boolean; troubleFreeDays: number; firstSaleWellReviewed: boolean };
export function reputationBadge(s: ReputationStats): 'Bronze' | 'Prata' | 'Ouro' | 'Diamante' | null {
  if (s.sales >= 100 && s.rating >= 4.9 && s.troubleFreeDays >= 90) return 'Diamante';
  if (s.sales >= 50 && s.complaints === 0 && s.fastReplies) return 'Ouro';
  if (s.daysActive >= 30 && s.sales >= 10 && s.rating > 4.5) return 'Prata';
  if (s.daysActive >= 7 && s.sales >= 1 && s.firstSaleWellReviewed) return 'Bronze';
  return null;
}
export function protectedPurchaseBreakdown(price: number, commissionPercent: number, buyerFee: number) {
  if (![price, commissionPercent, buyerFee].every(Number.isFinite) || price <= 0 || commissionPercent < 0 || commissionPercent > 100 || buyerFee < 0) throw new Error('Invalid amounts');
  const commission = Math.round(price * commissionPercent / 100);
  return { commission, buyerFee, total: price + buyerFee, sellerNet: price - commission };
}
export function nonCollectionFee(price: number, percent: number, minimum: number, maximum: number, refundable: number) {
  return Math.max(0, Math.min(refundable, maximum, Math.max(minimum, Math.round(price * percent / 100))));
}
export function canResolveDispute(approvals: string[]) { return new Set(approvals.filter(Boolean)).size >= 2; }
export function maskChatContacts(text: string) {
  const masked = text
    .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, '[contacto oculto]')
    .replace(/(?:https?:\/\/|www\.)\S+/gi, '[ligação oculta]')
    .replace(/\bAO\s*\d(?:[\d\s.-]{18,})/gi, '[conta oculta]')
    .replace(/(?:\+244[\s.-]*)?\b9(?:[\s.-]*\d){8}\b/g, '[contacto oculto]');
  const offPlatform = /whats\s*app|telegram|instagram|messenger|\bzap\b|paga.{0,12}(fora|diret)|transfer[eê]ncia direta|sem passar pela plataforma/i.test(text);
  return { text: masked, masked: masked !== text, offPlatform };
}
export const CHAT_SAFETY = {
  pt: 'Negocia e paga só pela REUSA AO. Fora da plataforma não há proteção e a REUSA AO não se responsabiliza por burlas.',
  en: 'Negotiate and pay only through REUSA AO. Off-platform deals have no protection and REUSA AO is not responsible for scams.',
};

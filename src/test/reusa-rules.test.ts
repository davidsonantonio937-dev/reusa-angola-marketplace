import { describe, expect, it } from 'vitest';
import { publicationError, firstPublicationError, reputationBadge, protectedPurchaseBreakdown, nonCollectionFee, canResolveDispute, maskChatContacts } from '@/lib/reusa-rules';
const valid = { category: 'Telemóveis', title: 'iPhone 13 usado', price: '250000', description: 'Produto em bom estado, com carregador.', photos: 1, province: 'Luanda', municipality: 'Viana', condition: 'Usado' };
describe('Publicação em seis passos', () => {
 it('exige categoria no primeiro passo', () => expect(publicationError({...valid, category:''},1)).toBe('category'));
 it('exige dez caracteres no título', () => expect(publicationError({...valid,title:'curto'},2)).toBe('title'));
 it('exige vinte caracteres na descrição', () => expect(publicationError({...valid,description:'curta'},2)).toBe('description'));
 it('recusa preço inválido', () => expect(publicationError({...valid,price:'NaN'},2)).toBe('price'));
 it('exige fotografia no terceiro passo', () => expect(publicationError({...valid,photos:0},3)).toBe('photos'));
 it('exige localização no quarto passo', () => expect(publicationError({...valid,municipality:''},4)).toBe('location'));
 it('exige estado no quinto passo', () => expect(publicationError({...valid,condition:''},5)).toBe('condition'));
 it('aceita revisão com todos os requisitos', () => expect(firstPublicationError(valid)).toBeNull());
});
describe('Selos automáticos', () => {
 const s = {daysActive:7,sales:1,rating:5,complaints:0,fastReplies:false,troubleFreeDays:0,firstSaleWellReviewed:true};
 it('Bronze exige sete dias e venda bem avaliada', () => {expect(reputationBadge(s)).toBe('Bronze'); expect(reputationBadge({...s,daysActive:6})).toBeNull();});
 it('Prata exige média superior a 4,5', () => {expect(reputationBadge({...s,daysActive:30,sales:10,rating:4.6})).toBe('Prata'); expect(reputationBadge({...s,daysActive:30,sales:10,rating:4.5})).not.toBe('Prata');});
 it('Ouro exige vendas, zero reclamações e resposta rápida', () => {expect(reputationBadge({...s,sales:50,fastReplies:true})).toBe('Ouro'); expect(reputationBadge({...s,sales:50,fastReplies:true,complaints:1})).not.toBe('Ouro');});
 it('Diamante exige 100 vendas, 4,9 e 90 dias sem problemas', () => {expect(reputationBadge({...s,sales:100,rating:4.9,troubleFreeDays:90})).toBe('Diamante'); expect(reputationBadge({...s,sales:100,rating:4.8,troubleFreeDays:90})).not.toBe('Diamante');});
});
describe('Proteção de transações', () => {
 it('separa taxa do comprador de comissão do vendedor', () => expect(protectedPurchaseBreakdown(250000,5,1000)).toEqual({commission:12500,buyerFee:1000,total:251000,sellerNet:237500}));
 it('taxa de não levantamento nunca ultrapassa reembolso', () => expect(nonCollectionFee(250000,3,1000,10000,5000)).toBe(5000));
 it('disputa exige dois administradores diferentes', () => {expect(canResolveDispute(['a','a'])).toBe(false);expect(canResolveDispute(['a','b'])).toBe(true);});
});
describe('Proteção de chat em demonstração', () => {
 it('mascara telefone e email explícitos', () => {const r=maskChatContacts('923 456 789 e ana@example.com');expect(r.masked).toBe(true);expect(r.text).not.toContain('example.com');expect(r.text).not.toContain('923');});
 it('assinala proposta de WhatsApp sem apagar a intenção', () => {const r=maskChatContacts('Falamos no WhatsApp');expect(r.offPlatform).toBe(true);expect(r.text).toBe('Falamos no WhatsApp');});
});

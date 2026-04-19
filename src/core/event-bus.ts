import mitt from 'mitt';

/**
 * Mayela's Cash - Couche 5 : Bus d'Événements Interne
 * Le système nerveux qui connecte les modules sans couplage direct.
 */

type AppEvents = {
  // Finance Events
  'finance:transaction-created': { id: string, amount: number, type: 'income' | 'expense' };
  'finance:balance-updated': { total: number };
  
  // Billing Events
  'billing:invoice-paid': { invoiceId: string, amount: number, contactId: string };
  'billing:stock-decrement-requested': { itemId: string, qty: number };
  
  // CRM Events
  'crm:contact-created': { id: string, name: string };
  'crm:contact-updated': { id: string };
  
  // AI Events
  'ai:intent-identified': { intent: string, entities: any };
  'ai:proactive-suggestion': { message: string, action?: string };
  
  // System Events
  'system:sync-started': void;
  'system:sync-completed': void;
  'system:error': { message: string, code?: string };
};

const emitter = mitt<AppEvents>();

export const EventBus = {
  emit: emitter.emit,
  on: emitter.on,
  off: emitter.off
};

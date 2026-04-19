import { EventBus } from '../core/event-bus';

/**
 * Mayela's Cash - Couche 3 : Agent IA Orchestrateur
 * Le cerveau central qui interprète les commandes et orchestre les modules.
 */

export type AiIntent = 
  | 'create_transaction'
  | 'create_contact'
  | 'generate_document'
  | 'check_balance'
  | 'get_help'
  | 'unknown';

export class AiAgentService {
  private static context: string[] = [];

  /**
   * Analyse l'entrée (voix transcrite ou texte) et identifie l'intention.
   */
  static async processCommand(input: string) {
    console.log(`[AI Agent] Interpretation de : "${input}"`);
    
    // Simulation NLU (sera remplacé par un appel Gemini Cloud ou local Phi-3)
    const intent = this.identifyIntent(input);
    const entities = this.extractEntities(input);

    // Enregistrement dans le bus (Couche 5)
    EventBus.emit('ai:intent-identified', { intent, entities });

    // Orchestration selon l'intention
    await this.executeIntent(intent, entities);
  }

  private static identifyIntent(input: string): AiIntent {
    const text = input.toLowerCase();
    if (text.includes('vendu') || text.includes('dépensé') || text.includes('payé')) return 'create_transaction';
    if (text.includes('contact') || text.includes('client')) return 'create_contact';
    if (text.includes('devis') || text.includes('facture')) return 'generate_document';
    if (text.includes('solde') || text.includes('combien')) return 'check_balance';
    return 'unknown';
  }

  private static extractEntities(input: string) {
    // Extraction simplifiée (regex) pour la démo
    const amountMatch = input.match(/\d+[\s\d]*/);
    const amount = amountMatch ? parseInt(amountMatch[0].replace(/\s/g, '')) : 0;
    
    return {
      amount,
      raw: input
    };
  }

  private static async executeIntent(intent: AiIntent, entities: any) {
    switch (intent) {
      case 'create_transaction':
        // On propose une action proactive
        EventBus.emit('ai:proactive-suggestion', { 
          message: `Je vois que tu as fait une vente de ${entities.amount}. Voulez-vous que je l'enregistre ?`,
          action: 'confirm_transaction'
        });
        break;
      
      case 'check_balance':
        EventBus.emit('ai:proactive-suggestion', { 
          message: "Ton solde actuel est de 145 000 FCFA (Cash) et 50 000 FCFA (MoMo)." 
        });
        break;

      default:
        EventBus.emit('ai:proactive-suggestion', { 
          message: "Je n'ai pas bien compris. Peux-tu me donner plus de détails ?" 
        });
    }
  }
}

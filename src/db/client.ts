import { drizzle } from 'drizzle-orm/expo-sqlite';
import { openDatabaseSync } from 'expo-sqlite';
import * as schema from './schema';

/**
 * Mayela's Cash - Couche 6 : Client SQLite
 * Initialise la connexion à la base de données locale.
 */

const expoDb = openDatabaseSync('mayelas_cash.db');

export const db = drizzle(expoDb, { schema });

export const initDb = async () => {
  // En production, nous utiliserions des migrations Drizzle.
  // Pour le prototype, nous pouvons exécuter un script de création.
  console.log('Initialisation de Mayela\'s Cash DB...');
  // Logic for raw schema creation if migrations are not used yet
};

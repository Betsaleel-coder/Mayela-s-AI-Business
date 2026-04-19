import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';

/**
 * Mayela's Cash - Couche 6 : Données Locales
 * Schéma basé sur la vision stratégique (Section 13)
 */

export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  phone: text('phone').notNull(),
  email: text('email'),
  pinHash: text('pin_hash'),
  createdAt: integer('created_at', { mode: 'timestamp' }),
  subscriptionTier: text('subscription_tier').default('free'),
});

export const businessProfile = sqliteTable('user_business_profile', {
  userId: text('user_id').references(() => users.id),
  sector: text('sector'),
  targetClientType: text('target_client_type'),
  geographicZone: text('geographic_zone'),
  primaryCurrency: text('primary_currency').default('FCFA'),
  hasEmployees: integer('has_employees', { mode: 'boolean' }),
  literacyLevel: text('literacy_level'),
});

export const transactions = sqliteTable('transactions', {
  id: text('id').primaryKey(),
  userId: text('user_id').references(() => users.id),
  businessUnitId: text('business_unit_id'),
  contactId: text('contact_id'),
  type: text('type').$type<'income' | 'expense'>().notNull(),
  amount: real('amount').notNull(),
  currency: text('currency').default('FCFA'),
  exchangeRate: real('exchange_rate_at_time'),
  isPersonal: integer('is_personal', { mode: 'boolean' }).default(false),
  category: text('category'),
  description: text('description'),
  paymentMethod: text('payment_method').$type<'cash' | 'momo' | 'bank'>().default('cash'),
  createdAt: integer('created_at', { mode: 'timestamp' }),
});

export const contacts = sqliteTable('contacts', {
  id: text('id').primaryKey(),
  userId: text('user_id').references(() => users.id),
  firstName: text('first_name').notNull(),
  lastName: text('last_name'),
  phone: text('phone'),
  company: text('company'),
  crmStatus: text('crm_status').$type<'prospect' | 'client' | 'supplier' | 'inactive'>().default('prospect'),
  engagementScore: integer('engagement_score').default(0),
  createdAt: integer('created_at', { mode: 'timestamp' }),
});

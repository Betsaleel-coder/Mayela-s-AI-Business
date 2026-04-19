import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

const MOCK_RECEIVABLES = [
  { id: '1', client: 'Jean Dupont', amount: '150,00 €', date: 'il y a 2 jours', status: 'En retard' },
  { id: '2', client: 'Marie Claire', amount: '45,00 €', date: 'il y a 5 jours', status: 'En attente' },
  { id: '3', client: 'Garage Central', amount: '1 200,00 €', date: 'il y a 12 jours', status: 'En retard' },
  { id: '4', client: 'Boulangerie Soleil', amount: '320,00 €', date: 'il y a 1 jour', status: 'En attente' },
];

export default function FinancesScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Finances</Text>
          <View style={styles.periodBadge}>
            <Text style={styles.periodText}>AVRIL 2024</Text>
          </View>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Summary Cards */}
          <View style={styles.summaryRow}>
            <View style={[styles.summaryCard, { backgroundColor: '#004a3b' }]}>
              <Text style={styles.summaryLabelLight}>Total Créances</Text>
              <Text style={styles.summaryValueLight}>1 715,00 €</Text>
            </View>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryLabelDark}>Recouvert (Ce mois)</Text>
              <Text style={styles.summaryValueDark}>2 450,00 €</Text>
            </View>
          </View>

          {/* Receivables List */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Créances en attente</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>Tout voir</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.list}>
            {MOCK_RECEIVABLES.map(item => (
              <View key={item.id} style={styles.receivableCard}>
                <View style={styles.receivableInfo}>
                  <View style={[
                    styles.avatar, 
                    { backgroundColor: item.status === 'En retard' ? '#ffebee' : '#f1f4f2' }
                  ]}>
                    <Text style={[
                      styles.avatarText,
                      { color: item.status === 'En retard' ? '#c62828' : '#707975' }
                    ]}>
                      {item.client.charAt(0)}
                    </Text>
                  </View>
                  <View>
                    <Text style={styles.clientName}>{item.client}</Text>
                    <Text style={styles.receivableDate}>{item.date}</Text>
                  </View>
                </View>
                <View style={styles.amountInfo}>
                  <Text style={styles.amountText}>{item.amount}</Text>
                  <View style={[
                    styles.statusBadge,
                    item.status === 'En retard' ? styles.badgeLate : styles.badgeWait
                  ]}>
                    <Text style={[
                      styles.statusText,
                      item.status === 'En retard' ? styles.textLate : styles.textWait
                    ]}>
                      {item.status}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </View>

          {/* Margin for tab bar */}
          <View style={{ height: 100 }} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f7faf8',
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 24,
  },
  title: {
    fontFamily: 'WorkSans_800ExtraBold',
    fontSize: 28,
    color: '#004a3b',
    letterSpacing: -1,
  },
  periodBadge: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#f1f4f2',
  },
  periodText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 11,
    color: '#707975',
    letterSpacing: 0.5,
  },
  content: {
    flex: 1,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 32,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 12,
    elevation: 2,
  },
  summaryLabelLight: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 8,
  },
  summaryValueLight: {
    fontFamily: 'WorkSans_700Bold',
    fontSize: 18,
    color: '#ffffff',
  },
  summaryLabelDark: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    color: '#707975',
    marginBottom: 8,
  },
  summaryValueDark: {
    fontFamily: 'WorkSans_700Bold',
    fontSize: 18,
    color: '#181c1b',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontFamily: 'WorkSans_700Bold',
    fontSize: 18,
    color: '#181c1b',
  },
  seeAll: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: '#fcaa33',
  },
  list: {
    gap: 12,
  },
  receivableCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 1,
  },
  receivableInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontFamily: 'WorkSans_700Bold',
    fontSize: 16,
  },
  clientName: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 15,
    color: '#181c1b',
  },
  receivableDate: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: '#707975',
    marginTop: 2,
  },
  amountInfo: {
    alignItems: 'flex-end',
    gap: 6,
  },
  amountText: {
    fontFamily: 'WorkSans_700Bold',
    fontSize: 16,
    color: '#181c1b',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeLate: { backgroundColor: '#ffebee' },
  badgeWait: { backgroundColor: '#f5f5f5' },
  statusText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 10,
    textTransform: 'uppercase',
  },
  textLate: { color: '#c62828' },
  textWait: { color: '#707975' },
});

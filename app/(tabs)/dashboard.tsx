import React, { useRef, useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { BlurView } from 'expo-blur';
import { MaterialIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function DashboardScreen() {
  const router = useRouter();
  const [userName, setUserName] = useState('Gloire'); // Default name based on vision

  useEffect(() => {
    const loadProfile = async () => {
      const profile = await AsyncStorage.getItem('USER_PROFILE');
      if (profile) {
        setUserName(JSON.parse(profile).name);
      }
    };
    loadProfile();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Bonjour, {userName} 👋</Text>
            <Text style={styles.date}>Mayela's Cash est à ton service</Text>
          </View>
          <TouchableOpacity style={styles.profileBtn}>
            <MaterialIcons name="settings" size={24} color="#004a3b" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.scrollArea} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          {/* Dual Balance - Couche 8.1 */}
          <View style={styles.dualBalanceContainer}>
            <View style={[styles.balanceItem, styles.cashBalance]}>
              <Text style={styles.balanceLabel}>CASH PHYSIQUE</Text>
              <Text style={styles.balanceValue}>145 000</Text>
              <Text style={styles.currency}>FCFA</Text>
            </View>
            <View style={[styles.balanceItem, styles.momoBalance]}>
              <Text style={styles.balanceLabel}>MOBILE MONEY</Text>
              <Text style={styles.balanceValue}>50 500</Text>
              <Text style={styles.currency}>FCFA</Text>
            </View>
          </View>

          {/* AI Proactive Insight - Couche 5.3 */}
          <View style={styles.insightCard}>
            <View style={styles.insightHeader}>
              <MaterialIcons name="auto-awesome" size={20} color="#fcaa33" />
              <Text style={styles.insightTitle}>Intelligence Mayela</Text>
            </View>
            <Text style={styles.insightText}>
              Gloire, tu n'as pas saisi de transactions aujourd'hui. Souhaites-tu enregistrer une vente ?
            </Text>
            <TouchableOpacity style={styles.insightAction}>
              <Text style={styles.insightActionText}>Enregistrer une vente</Text>
              <MaterialIcons name="chevron-right" size={16} color="#fcaa33" />
            </TouchableOpacity>
          </View>

          {/* Business Units / Sections */}
          <View style={styles.grid}>
            <View style={[styles.card, styles.cardHalf]}>
              <Text style={styles.cardLabel}>Créances Client</Text>
              <Text style={styles.cardValueSmall}>85 000</Text>
              <Text style={styles.cardSubText}>3 relances suggérées</Text>
            </View>
            <View style={[styles.card, styles.cardHalf]}>
              <Text style={styles.cardLabel}>Dépenses Perso</Text>
              <Text style={styles.cardValueSmall}>12 000</Text>
              <Text style={[styles.cardSubText, { color: '#d32f2f' }]}>8% du CA (Stable)</Text>
            </View>
          </View>

          {/* Quick Actions */}
          <Text style={styles.sectionTitle}>Tes Outils</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
            <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/sales')}>
              <View style={[styles.actionIconArea, { backgroundColor: '#e2f5ec' }]}>
                <MaterialIcons name="description" size={24} color="#004a3b" />
              </View>
              <Text style={styles.actionText}>Documents</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/inventory')}>
              <View style={[styles.actionIconArea, { backgroundColor: '#fff3e0' }]}>
                <MaterialIcons name="inventory-2" size={24} color="#fcaa33" />
              </View>
              <Text style={styles.actionText}>Catalogue</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <View style={[styles.actionIconArea, { backgroundColor: '#efebe9' }]}>
                <MaterialIcons name="contact-page" size={24} color="#5d4037" />
              </View>
              <Text style={styles.actionText}>Répertoire</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <View style={[styles.actionIconArea, { backgroundColor: '#e8eaf6' }]}>
                <MaterialIcons name="calendar-today" size={24} color="#3f51b5" />
              </View>
              <Text style={styles.actionText}>Agenda</Text>
            </TouchableOpacity>
          </ScrollView>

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
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 16,
  },
  greeting: {
    fontFamily: 'WorkSans_800ExtraBold',
    fontSize: 24,
    color: '#004a3b',
    letterSpacing: -0.5,
  },
  date: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: '#707975',
    marginTop: 4,
  },
  profileBtn: {
    width: 44,
    height: 44,
    backgroundColor: '#ffffff',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    gap: 24,
  },
  dualBalanceContainer: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 8,
  },
  balanceItem: {
    flex: 1,
    padding: 20,
    borderRadius: 24,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#eef2f0',
  },
  cashBalance: {
    borderLeftWidth: 4,
    borderLeftColor: '#004a3b',
  },
  momoBalance: {
    borderLeftWidth: 4,
    borderLeftColor: '#fcaa33',
  },
  balanceLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 10,
    color: '#707975',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  balanceValue: {
    fontFamily: 'WorkSans_800ExtraBold',
    fontSize: 24,
    color: '#181c1b',
  },
  currency: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    color: '#707975',
    marginTop: 2,
  },
  insightCard: {
    backgroundColor: '#00372c',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#00372c',
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  insightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  insightTitle: {
    fontFamily: 'WorkSans_700Bold',
    color: '#ffffff',
    fontSize: 16,
  },
  insightText: {
    fontFamily: 'Inter_400Regular',
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 16,
  },
  insightAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  insightActionText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#fcaa33',
    fontSize: 14,
  },
  grid: {
    flexDirection: 'row',
    gap: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#eef2f0',
  },
  cardHalf: {
    flex: 1,
  },
  cardLabel: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    color: '#707975',
    marginBottom: 8,
  },
  cardValueSmall: {
    fontFamily: 'WorkSans_800ExtraBold',
    fontSize: 22,
    color: '#181c1b',
    marginBottom: 6,
  },
  cardSubText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    color: '#707975',
  },
  sectionTitle: {
    fontFamily: 'WorkSans_700Bold',
    fontSize: 18,
    color: '#181c1b',
  },
  horizontalScroll: {
    gap: 16,
    paddingRight: 24,
  },
  actionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 16,
    width: 100,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eef2f0',
  },
  actionIconArea: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  actionText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    color: '#181c1b',
    textAlign: 'center',
  },
});


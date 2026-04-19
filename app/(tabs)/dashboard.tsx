import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { BlurView } from 'expo-blur';
import { MaterialIcons } from '@expo/vector-icons';

export default function DashboardScreen() {
  const router = useRouter();
  const pulseAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Pulse animation for the Mayela voice button
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Bonjour, Ark 👋</Text>
            <Text style={styles.date}>Aujourd'hui, 19 Avril</Text>
          </View>
          <TouchableOpacity style={styles.profileBtn}>
            <MaterialIcons name="person" size={24} color="#004a3b" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.scrollArea} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          {/* Mayela Card Preview / Insight */}
          <View style={styles.insightCard}>
            <View style={styles.insightHeader}>
              <MaterialIcons name="auto-awesome" size={20} color="#fcaa33" />
              <Text style={styles.insightTitle}>Aperçu Mayela</Text>
            </View>
            <Text style={styles.insightText}>
              Tes propositions de "Conseil Stratégique" ont un taux de conversion de 80%. Pense à relancer les devis en attente.
            </Text>
            <TouchableOpacity style={styles.insightAction}>
              <Text style={styles.insightActionText}>Voir les performances</Text>
              <MaterialIcons name="chevron-right" size={16} color="#fcaa33" />
            </TouchableOpacity>
          </View>

          {/* KPI Grid */}
          <View style={styles.grid}>
            {/* Main KPI */}
            <View style={[styles.card, styles.cardFull]}>
              <Text style={styles.cardLabel}>Revenus Prévisionnels</Text>
              <Text style={styles.cardValue}>12 450,00 €</Text>
              <View style={styles.trendRow}>
                <MaterialIcons name="trending-up" size={16} color="#2e7d32" />
                <Text style={styles.trendTextUp}>+15% vs mois dernier</Text>
              </View>
            </View>

            {/* Minor KPIs */}
            <View style={[styles.card, styles.cardHalf]}>
              <Text style={styles.cardLabel}>Devis Actifs</Text>
              <Text style={styles.cardValueSmall}>12</Text>
              <Text style={styles.cardSubText}>À relancer : 3</Text>
            </View>
            <View style={[styles.card, styles.cardHalf]}>
              <Text style={styles.cardLabel}>Projets en cours</Text>
              <Text style={styles.cardValueSmall}>5</Text>
              <Text style={[styles.cardSubText, { color: '#004a3b' }]}>Livraison : J-2</Text>
            </View>
          </View>

          {/* Card Preview / Quick Actions */}
          <Text style={styles.sectionTitle}>Actions Rapides</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
            <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/sales')}>
              <View style={[styles.actionIconArea, { backgroundColor: '#e2f5ec' }]}>
                <MaterialIcons name="assignment" size={24} color="#004a3b" />
              </View>
              <Text style={styles.actionText}>Nouvelle Offre</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/inventory')}>
              <View style={[styles.actionIconArea, { backgroundColor: '#fff3e0' }]}>
                <MaterialIcons name="business_center" size={24} color="#fcaa33" />
              </View>
              <Text style={styles.actionText}>Mon Catalogue</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/finances')}>
              <View style={[styles.actionIconArea, { backgroundColor: '#efebe9' }]}>
                <MaterialIcons name="people" size={24} color="#5d4037" />
              </View>
              <Text style={styles.actionText}>Prospects</Text>
            </TouchableOpacity>
          </ScrollView>

          {/* Margin for the floating fab */}
          <View style={{ height: 100 }} />
        </ScrollView>

        {/* Floating Voice Assistant Button */}
        <View style={styles.fabContainer} pointerEvents="box-none">
          <TouchableOpacity activeOpacity={0.8} style={styles.voiceButtonContainer}>
            <Animated.View style={[
              styles.voiceAura, 
              { transform: [{ scale: pulseAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.25] }) }], opacity: pulseAnim.interpolate({ inputRange: [0, 1], outputRange: [0.3, 0] }) }
            ]} />
            <BlurView intensity={30} tint="light" style={styles.voiceBlur}>
              <MaterialIcons name="mic" size={32} color="#6b4200" />
            </BlurView>
          </TouchableOpacity>
        </View>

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
    fontSize: 14,
    color: '#707975',
    marginTop: 4,
  },
  profileBtn: {
    width: 48,
    height: 48,
    backgroundColor: '#ffffff',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    gap: 24,
  },
  insightCard: {
    backgroundColor: '#00372c',
    borderRadius: 24,
    padding: 24,
    marginTop: 16,
    shadowColor: '#00372c',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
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
    color: 'rgba(255, 255, 255, 0.85)',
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
    flexWrap: 'wrap',
    gap: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.03,
    shadowRadius: 16,
    elevation: 2,
    justifyContent: 'space-between',
  },
  cardFull: {
    width: '100%',
  },
  cardHalf: {
    width: '47%',
  },
  cardLabel: {
    fontFamily: 'Inter_500Medium',
    fontSize: 14,
    color: '#707975',
    marginBottom: 8,
  },
  cardValue: {
    fontFamily: 'WorkSans_800ExtraBold',
    fontSize: 32,
    color: '#181c1b',
    marginBottom: 12,
    letterSpacing: -1,
  },
  cardValueSmall: {
    fontFamily: 'WorkSans_800ExtraBold',
    fontSize: 24,
    color: '#181c1b',
    marginBottom: 8,
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  trendTextUp: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    color: '#2e7d32',
  },
  cardSubText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: '#707975',
  },
  sectionTitle: {
    fontFamily: 'WorkSans_700Bold',
    fontSize: 18,
    color: '#181c1b',
    marginTop: 8,
    marginBottom: -8,
  },
  horizontalScroll: {
    paddingVertical: 8,
    gap: 16,
    paddingRight: 24, // extra padding to not cut off end
  },
  actionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 16,
    width: 110,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 12,
    elevation: 2,
  },
  actionIconArea: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    color: '#181c1b',
    textAlign: 'center',
  },
  fabContainer: {
    position: 'absolute',
    bottom: 32,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 100,
  },
  voiceButtonContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#fcaa33',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#fcaa33',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 10,
  },
  voiceAura: {
    position: 'absolute',
    top: -4,
    left: -4,
    right: -4,
    bottom: -4,
    borderRadius: 36,
    borderWidth: 2,
    borderColor: '#fcaa33',
  },
  voiceBlur: {
    width: '100%',
    height: '100%',
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
});

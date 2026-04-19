import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Animated, TextInput, ScrollView, Dimensions } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Mayela's Cash - Couche 1 : Onboarding Conversationnel
 * Une expérience de 90 secondes pour alimenter la base de connaissance.
 */

const SECTORS = [
  { id: 'commerce', label: 'Commerce', icon: 'storefront' },
  { id: 'btp', label: 'BTP / Travaux', icon: 'construction' },
  { id: 'transport', label: 'Transport', icon: 'local-shipping' },
  { id: 'services', label: 'Services', icon: 'person' },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    name: '',
    sector: '',
    products: '',
    currency: 'FCFA',
    momo: false
  });

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }).start();
  }, [step]);

  const nextStep = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      finishOnboarding();
    }
  };

  const finishOnboarding = async () => {
    await AsyncStorage.setItem('HAS_COMPLETED_ONBOARDING', 'true');
    await AsyncStorage.setItem('USER_PROFILE', JSON.stringify(data));
    router.replace('/(tabs)/dashboard');
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <Animated.View style={[styles.stepContainer, { opacity: fadeAnim }]}>
            <Text style={styles.question}>Bonjour ! Je suis Mayela. Comment t'appelles-tu ?</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Ton nom ou ton prénom" 
              value={data.name} 
              onChangeText={(text) => setData({...data, name: text})}
              placeholderTextColor="#707975"
            />
            <TouchableOpacity style={styles.nextBtn} onPress={nextStep}>
              <Text style={styles.nextBtnText}>Enchanter Mayela</Text>
              <MaterialIcons name="arrow-forward" size={20} color="#ffffff" />
            </TouchableOpacity>
          </Animated.View>
        );
      case 1:
        return (
          <Animated.View style={[styles.stepContainer, { opacity: fadeAnim }]}>
            <Text style={styles.question}>Ravi de te voir, {data.name}. Dans quel secteur travailles-tu principalement ?</Text>
            <View style={styles.grid}>
              {SECTORS.map(s => (
                <TouchableOpacity 
                  key={s.id} 
                  style={[styles.sectorCard, data.sector === s.id && styles.sectorCardActive]}
                  onPress={() => setData({...data, sector: s.id})}
                >
                  <MaterialIcons name={s.icon as any} size={32} color={data.sector === s.id ? '#ffffff' : '#004a3b'} />
                  <Text style={[styles.sectorLabel, data.sector === s.id && styles.sectorLabelActive]}>{s.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
            {data.sector !== '' && (
              <TouchableOpacity style={styles.nextBtn} onPress={nextStep}>
                <Text style={styles.nextBtnText}>Continuer</Text>
              </TouchableOpacity>
            )}
          </Animated.View>
        );
      case 2:
        return (
          <Animated.View style={[styles.stepContainer, { opacity: fadeAnim }]}>
            <Text style={styles.question}>Cite-moi tes 2 ou 3 produits ou services principaux.</Text>
            <TextInput 
              style={[styles.input, { height: 100 }]} 
              placeholder="Ex: Ciment, Conseil, Transport de sable..." 
              multiline
              value={data.products} 
              onChangeText={(text) => setData({...data, products: text})}
              placeholderTextColor="#707975"
            />
            <TouchableOpacity style={styles.nextBtn} onPress={nextStep}>
              <Text style={styles.nextBtnText}>C'est noté</Text>
            </TouchableOpacity>
          </Animated.View>
        );
      case 3:
        return (
          <Animated.View style={[styles.stepContainer, { opacity: fadeAnim }]}>
            <Text style={styles.question}>Dernière chose : utilises-tu principalement le FCFA ou le Dollar ?</Text>
            <View style={styles.row}>
              <TouchableOpacity 
                style={[styles.currencyBtn, data.currency === 'FCFA' && styles.currencyBtnActive]}
                onPress={() => setData({...data, currency: 'FCFA'})}
              >
                <Text style={[styles.currencyText, data.currency === 'FCFA' && styles.currencyTextActive]}>FCFA</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.currencyBtn, data.currency === 'USD' && styles.currencyBtnActive]}
                onPress={() => setData({...data, currency: 'USD'})}
              >
                <Text style={[styles.currencyText, data.currency === 'USD' && styles.currencyTextActive]}>USD ($)</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={[styles.nextBtn, { marginTop: 40 }]} onPress={nextStep}>
              <Text style={styles.nextBtnText}>Lancer Mayela's Cash</Text>
              <MaterialIcons name="rocket-launch" size={20} color="#ffffff" />
            </TouchableOpacity>
          </Animated.View>
        );
      default: return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { width: `${(step + 1) * 25}%` }]} />
        </View>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        {renderStep()}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7faf8',
  },
  header: {
    padding: 24,
  },
  progressContainer: {
    height: 4,
    backgroundColor: '#eef2f0',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#fcaa33',
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  stepContainer: {
    gap: 32,
  },
  question: {
    fontFamily: 'WorkSans_800ExtraBold',
    fontSize: 28,
    color: '#004a3b',
    lineHeight: 36,
  },
  input: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    fontFamily: 'Inter_500Medium',
    fontSize: 18,
    color: '#181c1b',
    borderWidth: 1,
    borderColor: '#eef2f0',
  },
  nextBtn: {
    backgroundColor: '#004a3b',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 64,
    borderRadius: 24,
    gap: 12,
    shadowColor: '#004a3b',
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 5,
  },
  nextBtnText: {
    fontFamily: 'WorkSans_700Bold',
    fontSize: 18,
    color: '#ffffff',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  sectorCard: {
    width: (Dimensions.get('window').width - 64) / 2,
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 24,
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: '#eef2f0',
  },
  sectorCardActive: {
    backgroundColor: '#004a3b',
    borderColor: '#004a3b',
  },
  sectorLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: '#004a3b',
  },
  sectorLabelActive: {
    color: '#ffffff',
  },
  row: {
    flexDirection: 'row',
    gap: 16,
  },
  currencyBtn: {
    flex: 1,
    height: 80,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eef2f0',
  },
  currencyBtnActive: {
    backgroundColor: '#004a3b',
    borderColor: '#004a3b',
  },
  currencyText: {
    fontFamily: 'WorkSans_700Bold',
    fontSize: 20,
    color: '#004a3b',
  },
  currencyTextActive: {
    color: '#ffffff',
  },
});

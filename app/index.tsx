import React, { useEffect, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Animated, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { BlurView } from 'expo-blur';
import { MaterialIcons } from '@expo/vector-icons';
import { useFonts, WorkSans_700Bold, WorkSans_500Medium, WorkSans_800ExtraBold } from '@expo-google-fonts/work-sans';
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold } from '@expo-google-fonts/inter';

export default function OnboardingScreen() {
  const router = useRouter();

  const [fontsLoaded] = useFonts({
    WorkSans_700Bold,
    WorkSans_500Medium,
    WorkSans_800ExtraBold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  const waveAnims = [useRef(new Animated.Value(8)).current, useRef(new Animated.Value(8)).current, useRef(new Animated.Value(8)).current, useRef(new Animated.Value(8)).current, useRef(new Animated.Value(8)).current];
  const pulseAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Wave animation loop
    const animateWave = (anim: Animated.Value, delay: number) => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(anim, {
            toValue: 32,
            duration: 600,
            useNativeDriver: false,
          }),
          Animated.timing(anim, {
            toValue: 8,
            duration: 600,
            useNativeDriver: false,
          }),
        ])
      ).start();
    };

    waveAnims.forEach((anim, i) => {
      setTimeout(() => animateWave(anim, i * 100), i * 100);
    });

    // Pulse animation loop
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  if (!fontsLoaded) {
    return <View style={{ flex: 1, backgroundColor: '#f7faf8' }} />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Navigator</Text>
          <View style={styles.stepBadge}>
            <Text style={styles.stepText}>ÉTAPE 1</Text>
          </View>
        </View>

        {/* Main Content */}
        <View style={styles.main}>
          {/* Mayela Introduction */}
          <View style={styles.introContainer}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatarInner}>
                <MaterialIcons name="psychology" size={32} color="#ffffff" />
              </View>
            </View>
            <Text style={styles.greetingText}>
              Salut ! Je suis Mayela, ton assistant.{'\n'}
              <Text style={styles.greetingSubText}>Pour commencer, quel est ton prénom ?</Text>
            </Text>
          </View>

          {/* Input Area */}
          <View style={styles.inputArea}>
            <View style={styles.inputContainer}>
              <TextInput 
                style={styles.textInput}
                placeholder="Écris ton prénom ici..."
                placeholderTextColor="#707975"
              />
              <TouchableOpacity style={styles.submitBtn} onPress={() => router.push('/(tabs)/dashboard')}>
                <MaterialIcons name="arrow-forward" size={24} color="#ffffff" />
              </TouchableOpacity>
            </View>

            {/* Sectors Bento Grid */}
            <View style={styles.sectorsWrapper}>
              <Text style={styles.sectorsLabel}>OU SÉLECTIONNE TON SECTEUR</Text>
              <View style={styles.grid}>
                <TouchableOpacity style={styles.gridItem} onPress={() => router.push('/(tabs)/dashboard')}>
                  <MaterialIcons name="storefront" size={24} color="#004a3b" />
                  <Text style={styles.gridItemText}>Commerce</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.gridItem} onPress={() => router.push('/(tabs)/dashboard')}>
                  <MaterialIcons name="local-shipping" size={24} color="#004a3b" />
                  <Text style={styles.gridItemText}>Transport</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.gridItem} onPress={() => router.push('/(tabs)/dashboard')}>
                  <MaterialIcons name="construction" size={24} color="#004a3b" />
                  <Text style={styles.gridItemText}>BTP</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.gridItem} onPress={() => router.push('/(tabs)/dashboard')}>
                  <MaterialIcons name="restaurant" size={24} color="#004a3b" />
                  <Text style={styles.gridItemText}>Restauration</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        {/* Voice Input Floating Area */}
        <View style={styles.footer} pointerEvents="box-none">
          {/* Waveform Visualizer */}
          <View style={styles.waveform}>
            {waveAnims.map((anim, index) => (
              <Animated.View 
                key={index} 
                style={[
                  styles.waveBar, 
                  { height: anim, backgroundColor: index === 2 ? '#fcaa33' : '#004a3b' }
                ]} 
              />
            ))}
          </View>

          {/* Signature Voice Button */}
          <TouchableOpacity activeOpacity={0.8} style={styles.voiceButtonContainer}>
            <Animated.View style={[
              styles.voiceAura, 
              { transform: [{ scale: pulseAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.2] }) }], opacity: pulseAnim.interpolate({ inputRange: [0, 1], outputRange: [0.3, 0] }) }
            ]} />
            <BlurView intensity={20} tint="light" style={styles.voiceBlur}>
              <MaterialIcons name="mic" size={40} color="#6b4200" />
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
    backgroundColor: '#f7faf8',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 16,
    zIndex: 10,
  },
  headerTitle: {
    fontFamily: 'WorkSans_800ExtraBold',
    fontSize: 20,
    color: '#004a3b',
    letterSpacing: -0.5,
  },
  stepBadge: {
    backgroundColor: '#e6e9e7',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
  },
  stepText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    color: '#404945',
    letterSpacing: 0.5,
  },
  main: {
    flex: 1,
    paddingHorizontal: 24,
    paddingBottom: 100, // Make room for floating footer
    justifyContent: 'center',
    maxWidth: 500,
    alignSelf: 'center',
    width: '100%',
  },
  introContainer: {
    marginBottom: 40,
    gap: 24,
  },
  avatarContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#fcaa33', // secondary-container
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#fcaa33',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 10,
  },
  avatarInner: {
    width: '100%',
    height: '100%',
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  greetingText: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 32,
    color: '#181c1b',
    lineHeight: 40,
    letterSpacing: -0.5,
  },
  greetingSubText: {
    color: '#707975',
  },
  inputArea: {
    gap: 32,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  textInput: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    paddingHorizontal: 24,
    paddingVertical: 20,
    fontSize: 18,
    fontFamily: 'Inter_400Regular',
    color: '#181c1b',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  submitBtn: {
    position: 'absolute',
    right: 12,
    width: 40,
    height: 40,
    backgroundColor: '#004a3b',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectorsWrapper: {
    gap: 12,
  },
  sectorsLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    color: '#707975',
    letterSpacing: 0.5,
    marginLeft: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  gridItem: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#f1f4f2',
    padding: 16,
    borderRadius: 24,
    gap: 8,
  },
  gridItemText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 14,
    color: '#181c1b',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 32,
    alignItems: 'center',
    justifyContent: 'flex-end',
    zIndex: 50,
  },
  waveform: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 4,
    marginBottom: 24,
    height: 32,
    opacity: 0.4,
  },
  waveBar: {
    width: 6,
    borderRadius: 3,
  },
  voiceButtonContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fcaa33',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#181c1b',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.12,
    shadowRadius: 32,
    elevation: 15,
  },
  voiceAura: {
    position: 'absolute',
    top: -4,
    left: -4,
    right: -4,
    bottom: -4,
    borderRadius: 44,
    borderWidth: 2,
    borderColor: '#fcaa33',
  },
  voiceBlur: {
    width: '100%',
    height: '100%',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
});

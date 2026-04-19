import React, { useState, useRef, useEffect } from 'react';
import { View, TouchableOpacity, StyleSheet, Animated, Text, Dimensions } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { AiAgentService } from '../api/ai-agent';

/**
 * Mayela's Cash - Interface Voice-First
 * Bouton permanent flottant avec animation de pulsation.
 */

export default function FloatingMic() {
  const [isListening, setIsListening] = useState(false);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (isListening) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, { toValue: 1.2, duration: 600, useNativeDriver: true }),
          Animated.timing(pulseAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [isListening]);

  const toggleListening = async () => {
    const newState = !isListening;
    setIsListening(newState);

    if (!newState) {
      // Simulation d'une commande vocale une fois le micro relâché
      // Dans une version réelle, on utiliserait Whisper/STT ici
      await AiAgentService.processCommand("J'ai vendu pour 50 000 de matériaux");
    }
  };

  return (
    <View style={styles.container}>
      <Animated.view style={[styles.pulseCircle, { transform: [{ scale: pulseAnim }], opacity: isListening ? 0.4 : 0 }]} />
      
      <TouchableOpacity 
        style={[styles.button, isListening && styles.buttonActive]} 
        onPress={toggleListening}
        activeOpacity={0.8}
      >
        <MaterialIcons 
          name={isListening ? "stop" : "mic"} 
          size={32} 
          color="#ffffff" 
        />
      </TouchableOpacity>
      
      {isListening && (
        <BlurView intensity={80} tint="light" style={styles.listeningOverlay}>
          <Text style={styles.listeningText}>Gloire, je t'écoute...</Text>
        </BlurView>
      )}
    </View>
  );
}

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    zIndex: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseCircle: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fcaa33',
  },
  button: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#004a3b',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  buttonActive: {
    backgroundColor: '#fcaa33',
  },
  listeningOverlay: {
    position: 'absolute',
    bottom: 80,
    right: 0,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    width: 200,
    alignItems: 'center',
    overflow: 'hidden',
  },
  listeningText: {
    fontFamily: 'WorkSans_700Bold',
    fontSize: 14,
    color: '#004a3b',
  }
});

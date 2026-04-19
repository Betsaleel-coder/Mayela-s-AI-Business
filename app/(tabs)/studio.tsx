import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Image, TextInput, Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import * as Sharing from 'expo-sharing';

const BRANDING_KEY = 'MAYELA_BRANDING';
const HISTORY_KEY = 'MAYELA_DOC_HISTORY';

export default function StudioScreen() {
  const router = useRouter();
  const [logo, setLogo] = useState<string | null>(null);
  const [businessName, setBusinessName] = useState('');
  const [address, setAddress] = useState('');
  const [siret, setSiret] = useState('');
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    loadBranding();
    loadHistory();
  }, []);

  const loadBranding = async () => {
    try {
      const data = await AsyncStorage.getItem(BRANDING_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        setLogo(parsed.logo);
        setBusinessName(parsed.businessName);
        setAddress(parsed.address);
        setSiret(parsed.siret);
      }
    } catch (e) {
      console.error('Failed to load branding', e);
    }
  };

  const loadHistory = async () => {
    try {
      const data = await AsyncStorage.getItem(HISTORY_KEY);
      if (data) setHistory(JSON.parse(data));
    } catch (e) {}
  };

  const shareDoc = async (uri: string) => {
    try {
      await Sharing.shareAsync(uri);
    } catch (e) {
      Alert.alert('Erreur', 'Impossible de partager le fichier.');
    }
  };

  const saveBranding = async () => {
    try {
      const data = { logo, businessName, address, siret };
      await AsyncStorage.setItem(BRANDING_KEY, JSON.stringify(data));
      Alert.alert('Succès', 'Votre identité de marque a été mise à jour.');
    } catch (e) {
      Alert.alert('Erreur', 'Impossible de sauvegarder.');
    }
  };

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setLogo(result.assets[0].uri);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Studio</Text>
          <Text style={styles.subtitle}>Espace de création professionnelle</Text>
        </View>

        {/* AI Assistant Section */}
        <TouchableOpacity 
          style={styles.aiCard}
          onPress={() => router.push('/studio/assistant')}
        >
          <View style={styles.aiIconArea}>
            <MaterialIcons name="auto-awesome" size={32} color="#ffffff" />
          </View>
          <View style={styles.aiContent}>
            <Text style={styles.aiTitle}>Assistant Mayela Intelligence</Text>
            <Text style={styles.aiDesc}>Rédiger un contrat, une proposition ou un cahier des charges avec l'IA.</Text>
          </View>
          <MaterialIcons name="chevron-right" size={24} color="#fcaa33" />
        </TouchableOpacity>

        {/* Branding Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Identité visuelle & En-tête</Text>
          <View style={styles.card}>
            <TouchableOpacity style={styles.logoPicker} onPress={pickImage}>
              {logo ? (
                <Image source={{ uri: logo }} style={styles.logoImage} />
              ) : (
                <View style={styles.logoPlaceholder}>
                  <MaterialIcons name="add-a-photo" size={24} color="#004a3b" />
                  <Text style={styles.logoPlaceholderText}>Ajouter un logo</Text>
                </View>
              )}
            </TouchableOpacity>

            <View style={styles.form}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Nom de l'entreprise</Text>
                <TextInput
                  style={styles.input}
                  value={businessName}
                  onChangeText={setBusinessName}
                  placeholder="Ex: Mayela Consultancy"
                />
              </View>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>SIRET / Matricule</Text>
                <TextInput
                  style={styles.input}
                  value={siret}
                  onChangeText={setSiret}
                  placeholder="ID fiscal ou légal"
                />
              </View>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Adresse du siège</Text>
                <TextInput
                  style={[styles.input, { height: 80 }]}
                  value={address}
                  onChangeText={setAddress}
                  multiline
                  placeholder="Votre adresse complète"
                />
              </View>

              <TouchableOpacity style={styles.saveBtn} onPress={saveBranding}>
                <Text style={styles.saveBtnText}>Enregistrer ma marque</Text>
                <MaterialIcons name="check-circle" size={20} color="#ffffff" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* History Section */}
        {history.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Documents Récents</Text>
            {history.slice(0, 3).map(doc => (
              <View key={doc.id} style={styles.historyItem}>
                <View style={styles.historyIcon}>
                  <MaterialIcons name="picture-as-pdf" size={24} color="#004a3b" />
                </View>
                <View style={styles.historyInfo}>
                  <Text style={styles.docTitle}>{doc.title}</Text>
                  <Text style={styles.docDate}>{doc.date}</Text>
                </View>
                <TouchableOpacity onPress={() => shareDoc(doc.uri)} style={styles.shareBtn}>
                  <MaterialIcons name="share" size={20} color="#fcaa33" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f7faf8',
  },
  container: {
    paddingHorizontal: 24,
  },
  header: {
    paddingVertical: 24,
  },
  title: {
    fontFamily: 'WorkSans_800ExtraBold',
    fontSize: 32,
    color: '#004a3b',
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#707975',
    marginTop: 4,
  },
  aiCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#004a3b',
    borderRadius: 32,
    padding: 24,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  aiIconArea: {
    width: 56,
    height: 56,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  aiContent: {
    flex: 1,
  },
  aiTitle: {
    fontFamily: 'WorkSans_700Bold',
    fontSize: 18,
    color: '#ffffff',
  },
  aiDesc: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
    lineHeight: 18,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    color: '#707975',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 32,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 15,
    elevation: 2,
  },
  logoPicker: {
    width: 120,
    height: 120,
    borderRadius: 20,
    backgroundColor: '#f1f4f2',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#e2f5ec',
    borderStyle: 'dashed',
  },
  logoImage: {
    width: '100%',
    height: '100%',
  },
  logoPlaceholder: {
    alignItems: 'center',
  },
  logoPlaceholderText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    color: '#004a3b',
    marginTop: 8,
  },
  form: {
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: '#181c1b',
  },
  input: {
    backgroundColor: '#f7faf8',
    borderRadius: 16,
    padding: 16,
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    color: '#181c1b',
    borderWidth: 1,
    borderColor: '#eef2f0',
  },
  saveBtn: {
    backgroundColor: '#fcaa33',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    borderRadius: 20,
    gap: 10,
    marginTop: 12,
    shadowColor: '#fcaa33',
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 4,
  },
  saveBtnText: {
    fontFamily: 'WorkSans_700Bold',
    fontSize: 16,
    color: '#ffffff',
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 24,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#f1f4f2',
  },
  historyIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#e2f5ec',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  historyInfo: {
    flex: 1,
  },
  docTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 15,
    color: '#181c1b',
  },
  docDate: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: '#707975',
    marginTop: 2,
  },
  shareBtn: {
    padding: 10,
  },
});

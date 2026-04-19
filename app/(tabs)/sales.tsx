import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { generateDocumentPDF, DocItem } from '../../services/pdfGenerator';

const SERVICES_LIST = [
  { id: '1', name: 'Conseil Business', price: 150, type: 'h' },
  { id: '2', name: 'Pack Branding', price: 850, type: 'fixe' },
  { id: '3', name: 'Maintenance Tech', price: 0, type: 'devis' },
  { id: '4', name: 'Campagne Ads', price: 400, type: 'mois' },
];

export default function ProposalScreen() {
  const [proposalItems, setProposalItems] = useState<{ id: string, name: string, price: number, type: string, qty: number }[]>([]);
  const [projectNote, setProjectNote] = useState('');

  const handleGeneratePDF = async () => {
    try {
      const items: DocItem[] = proposalItems.map(i => ({
        name: i.name,
        qty: i.qty,
        price: i.price
      }));
      
      const content = projectNote 
        ? `Note de projet :\n${projectNote}\n\nDétail des services :\n` + items.map(i => `- ${i.name} (${i.qty} units)`).join('\n')
        : items;

      await generateDocumentPDF('PROPOSITION COMMERCIALE', content, 'proposal');
      Alert.alert('Succès', 'La proposition a été générée et est prête à l\'envoi.');
    } catch (e) {
      Alert.alert('Erreur', 'Impossible de générer le document.');
    }
  };

  const addToProposal = (service: typeof SERVICES_LIST[0]) => {
    setProposalItems(prev => {
      const existing = prev.find(item => item.id === service.id);
      if (existing) {
        return prev.map(item => item.id === service.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...service, qty: 1 }];
    });
  };

  const total = proposalItems.reduce((sum, item) => sum + (item.price * item.qty), 0);

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <View style={styles.container}>
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Nouvelle Offre</Text>
              <Text style={styles.subtitle}>Crée une proposition sur mesure</Text>
            </View>
            <TouchableOpacity style={styles.historyBtn}>
              <MaterialIcons name="history" size={24} color="#004a3b" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            {/* Service Selection */}
            <Text style={styles.sectionLabel}>SÉLECTIONNER DES SERVICES</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.servicePicker}>
              {SERVICES_LIST.map(service => (
                <TouchableOpacity 
                  key={service.id} 
                  style={styles.serviceChip}
                  onPress={() => addToProposal(service)}
                >
                  <Text style={styles.serviceChipName}>{service.name}</Text>
                  <Text style={styles.serviceChipPrice}>
                    {service.price > 0 ? `${service.price}€` : 'Sur devis'}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Proposal Detail Card */}
            <View style={styles.proposalCard}>
              <Text style={styles.cardTitle}>Détail de la Proposition</Text>
              
              {proposalItems.length === 0 ? (
                <View style={styles.emptyState}>
                  <MaterialIcons name="note_add" size={40} color="#f1f4f2" />
                  <Text style={styles.emptyText}>Aucun service sélectionné</Text>
                </View>
              ) : (
                <View style={styles.itemsList}>
                  {proposalItems.map(item => (
                    <View key={item.id} style={styles.itemRow}>
                      <View style={styles.itemMain}>
                        <Text style={styles.itemName}>{item.name}</Text>
                        <Text style={styles.itemSub}>{item.qty} x {item.price > 0 ? `${item.price}€/${item.type}` : 'Tarif à définir'}</Text>
                      </View>
                      <Text style={styles.itemTotal}>{item.price > 0 ? `${item.price * item.qty}€` : '–'}</Text>
                    </View>
                  ))}
                </View>
              )}

              {/* Project Scope/Note */}
              <View style={styles.noteSection}>
                <Text style={styles.noteLabel}>Note sur la portée du projet</Text>
                <TextInput
                  style={styles.noteInput}
                  placeholder="Décris brièvement le besoin du prospect..."
                  multiline
                  value={projectNote}
                  onChangeText={setProjectNote}
                  placeholderTextColor="#b0b9b5"
                />
              </View>
            </View>
            
            <View style={{ height: 160 }} />
          </ScrollView>

          {/* Footer CTA */}
          <View style={styles.footer}>
            <BlurView intensity={30} tint="light" style={styles.footerContent}>
              <View style={styles.summaryInfo}>
                <Text style={styles.summaryLabel}>Estimation Totale</Text>
                <Text style={styles.summaryValue}>{total > 0 ? `${total} €` : 'À définir'}</Text>
              </View>
              <TouchableOpacity 
                style={[styles.generateBtn, proposalItems.length === 0 && styles.disabledBtn]}
                disabled={proposalItems.length === 0}
                onPress={handleGeneratePDF}
              >
                <Text style={styles.generateBtnText}>Générer l'Offre</Text>
                <MaterialIcons name="send" size={20} color="#ffffff" />
              </TouchableOpacity>
            </BlurView>
          </View>
        </View>
      </KeyboardAvoidingView>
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
    paddingVertical: 24,
  },
  title: {
    fontFamily: 'WorkSans_800ExtraBold',
    fontSize: 28,
    color: '#004a3b',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#707975',
    marginTop: 2,
  },
  historyBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  content: {
    paddingHorizontal: 24,
  },
  sectionLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    color: '#707975',
    letterSpacing: 1,
    marginBottom: 16,
  },
  servicePicker: {
    flexDirection: 'row',
    marginBottom: 32,
  },
  serviceChip: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 16,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#f1f4f2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  serviceChipName: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: '#181c1b',
  },
  serviceChipPrice: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: '#707975',
    marginTop: 2,
  },
  proposalCard: {
    backgroundColor: '#ffffff',
    borderRadius: 32,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 20,
    elevation: 2,
  },
  cardTitle: {
    fontFamily: 'WorkSans_700Bold',
    fontSize: 18,
    color: '#181c1b',
    marginBottom: 20,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontFamily: 'Inter_400Regular',
    color: '#b0b9b5',
    marginTop: 12,
  },
  itemsList: {
    gap: 16,
    marginBottom: 24,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f4f2',
  },
  itemMain: {
    flex: 1,
  },
  itemName: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 15,
    color: '#181c1b',
  },
  itemSub: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: '#707975',
    marginTop: 2,
  },
  itemTotal: {
    fontFamily: 'WorkSans_700Bold',
    fontSize: 16,
    color: '#004a3b',
  },
  noteSection: {
    marginTop: 16,
  },
  noteLabel: {
    fontFamily: 'Inter_500Medium',
    fontSize: 14,
    color: '#181c1b',
    marginBottom: 12,
  },
  noteInput: {
    backgroundColor: '#f7faf8',
    borderRadius: 16,
    padding: 16,
    height: 100,
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#181c1b',
    textAlignVertical: 'top',
  },
  footer: {
    position: 'absolute',
    bottom: 90,
    left: 16,
    right: 16,
    borderRadius: 32,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  footerContent: {
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryInfo: {
    gap: 4,
  },
  summaryLabel: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    color: '#707975',
  },
  summaryValue: {
    fontFamily: 'WorkSans_800ExtraBold',
    fontSize: 24,
    color: '#181c1b',
  },
  generateBtn: {
    backgroundColor: '#fcaa33',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    shadowColor: '#fcaa33',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },
  generateBtnText: {
    fontFamily: 'WorkSans_700Bold',
    fontSize: 16,
    color: '#ffffff',
  },
  disabledBtn: {
    backgroundColor: '#e6e9e7',
    shadowOpacity: 0,
    elevation: 0,
  },
});


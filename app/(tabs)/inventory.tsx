import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, TextInput, FlatList } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

const MOCK_SERVICES = [
  { id: '1', name: 'Conseil Stratégique', price: '150 € /h', desc: 'Accompagnement business et optimisation de process.', category: 'Business', icon: 'insights' },
  { id: '2', name: 'Logistique & Transport', price: 'Forfait', desc: 'Gestion complète de la chaîne de livraison urbaine.', category: 'Opérations', icon: 'local-shipping' },
  { id: '3', name: 'Maintenance BTP', price: 'Sur devis', desc: 'Entretien et rénovation technique des bâtiments.', category: 'Technique', icon: 'construction' },
  { id: '4', name: 'Design d\'Identité', price: '850 €', desc: 'Branding complet et charte graphique premium.', category: 'Créatif', icon: 'brush' },
  { id: '5', name: 'Gestion de Campagnes', price: '400 € /m', desc: 'Pilotage de la présence digitale et ads.', category: 'Marketing', icon: 'campaign' },
];

export default function ServicesScreen() {
  const [search, setSearch] = useState('');

  const renderItem = ({ item }: { item: typeof MOCK_SERVICES[0] }) => (
    <View style={styles.serviceCard}>
      <View style={styles.cardHeader}>
        <View style={styles.iconWrapper}>
          <MaterialIcons name={item.icon as any} size={24} color="#004a3b" />
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{item.category}</Text>
        </View>
      </View>
      
      <View style={styles.cardContent}>
        <Text style={styles.serviceName}>{item.name}</Text>
        <Text style={styles.serviceDesc} numberOfLines={2}>{item.desc}</Text>
      </View>

      <View style={styles.cardFooter}>
        <Text style={styles.priceText}>{item.price}</Text>
        <TouchableOpacity style={styles.detailsBtn}>
          <Text style={styles.detailsBtnText}>Éditer</Text>
          <MaterialIcons name="chevron-right" size={16} color="#fcaa33" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Catalogue</Text>
            <Text style={styles.subtitle}>Gère tes offres de services</Text>
          </View>
          <TouchableOpacity style={styles.addBtn}>
            <MaterialIcons name="add" size={24} color="#ffffff" />
          </TouchableOpacity>
        </View>

        <View style={styles.searchContainer}>
          <MaterialIcons name="search" size={20} color="#707975" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Rechercher un service..."
            value={search}
            onChangeText={setSearch}
            placeholderTextColor="#707975"
          />
        </View>

        <FlatList
          data={MOCK_SERVICES.filter(s => s.name.toLowerCase().includes(search.toLowerCase()))}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          numColumns={1}
        />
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
    fontSize: 32,
    color: '#004a3b',
    letterSpacing: -1,
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#707975',
    marginTop: 2,
  },
  addBtn: {
    backgroundColor: '#004a3b',
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#004a3b',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 5,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 24,
    height: 54,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    color: '#181c1b',
  },
  listContent: {
    paddingBottom: 100,
  },
  serviceCard: {
    backgroundColor: '#ffffff',
    borderRadius: 28,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 12,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#f1f4f2',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#e2f5ec',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: '#f1f4f2',
    borderRadius: 99,
  },
  badgeText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 10,
    color: '#404945',
    textTransform: 'uppercase',
  },
  cardContent: {
    marginBottom: 20,
  },
  serviceName: {
    fontFamily: 'WorkSans_700Bold',
    fontSize: 18,
    color: '#181c1b',
    marginBottom: 6,
  },
  serviceDesc: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#707975',
    lineHeight: 20,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#f7f9f8',
  },
  priceText: {
    fontFamily: 'WorkSans_700Bold',
    fontSize: 16,
    color: '#004a3b',
  },
  detailsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  detailsBtnText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: '#fcaa33',
  },
});


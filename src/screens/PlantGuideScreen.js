import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ref, onValue } from 'firebase/database';
import { realtimeDb } from '../../firebase'; 

import BottomMenu from '../components/BottomMenu';
import PlantCard from '../components/PlantCard';
import SearchBar from '../components/SearchBar';

const PlantGuideScreen = ({ onBack, onSelectPlant, onNavigate }) => {
  const [plants, setPlants] = useState([]);         
  const [filteredPlants, setFilteredPlants] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState(''); 

  useEffect(() => {
    const plantsRef = ref(realtimeDb, 'plants');
    const unsubscribe = onValue(plantsRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const plantsList = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        setPlants(plantsList);
        setFilteredPlants(plantsList); 
      } else {
        setPlants([]);
        setFilteredPlants([]);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSearch = (text) => {
    setSearchText(text); 
    if (text) {
      const newData = plants.filter(item => {
        const itemData = item.nome ? item.nome.toUpperCase() : ''.toUpperCase();
        const textData = text.toUpperCase();
        return itemData.indexOf(textData) > -1;
      });
      setFilteredPlants(newData);
    } else {
      setFilteredPlants(plants);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#114232" />
        </TouchableOpacity>
        <View style={{ flex: 1 }} />
      </View>

      <Text style={styles.title}>Conheça as plantas ideais para apartamento</Text>

      <SearchBar 
        value={searchText}
        onChangeText={handleSearch}
        placeholder="Procure por nome (ex: Jiboia)"
      />

      {loading ? (
        <ActivityIndicator size="large" color="#114232" style={{ marginTop: 50 }} />
      ) : (
        <ScrollView contentContainerStyle={styles.grid}>
          {filteredPlants.map((plant) => (
            <PlantCard 
              key={plant.id} 
              plant={plant} 
              onPress={() => onSelectPlant(plant)} 
            />
          ))}
          {filteredPlants.length === 0 && (
            <Text style={styles.notFoundText}>Nenhuma planta encontrada.</Text>
          )}
          <View style={{ height: 80 }} /> 
        </ScrollView>
      )}

      <View style={styles.menuContainer}>
        <BottomMenu activeScreen="LIBRARY" onNavigate={onNavigate} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5EE', paddingHorizontal: 20 },
  header: { marginTop: 50, flexDirection: 'row', alignItems: 'center' },
  backButton: { width: 40, height: 40, backgroundColor: 'white', borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#114232', marginTop: 20, marginBottom: 20 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  notFoundText: { width: '100%', textAlign: 'center', color: '#999', marginTop: 20 },
  menuContainer: { position: 'absolute', bottom: 0, left: 0, right: 0 }
});

export default PlantGuideScreen;
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ref, onValue } from 'firebase/database';
import { realtimeDb } from '../../firebase'; 

import BottomMenu from '../components/BottomMenu';
import PlantCard from '../components/PlantCard';
import SearchBar from '../components/SearchBar'; 

const MyPlantsScreen = ({ onNavigate, onBack, userId, onSelectPlant }) => {
  const [myPlants, setMyPlants] = useState([]);
  const [filteredPlants, setFilteredPlants] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState(''); 

  useEffect(() => {
    if (!userId) return; 

    // Caminho para as plantas do usuário específico
    const myPlantsRef = ref(realtimeDb, `users/${userId}/my_plants`);
    
    const unsubscribe = onValue(myPlantsRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const plantsList = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        setMyPlants(plantsList);
        setFilteredPlants(plantsList); 
      } else {
        setMyPlants([]);
        setFilteredPlants([]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [userId]);

  const handleSearch = (text) => {
    setSearchText(text);
    if (text) {
      const filtered = myPlants.filter(plant => 
        plant.nome.toLowerCase().startsWith(text.toLowerCase()) || 
        plant.cientifico.toLowerCase().startsWith(text.toLowerCase())
      );
      setFilteredPlants(filtered);
    } else {
      setFilteredPlants(myPlants);
    }
  };

  return (
    <View style={styles.container}>
      
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#114232" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Meu Jardim</Text>
        <View style={{ width: 40 }} />
      </View>

      <Text style={styles.subtitle}>
        Você tem {myPlants.length} planta(s) sendo cuidadas.
      </Text>

      {myPlants.length > 0 && (
        <SearchBar 
          value={searchText}
          onChangeText={handleSearch}
          placeholder="Buscar no meu jardim..."
        />
      )}

      {loading ? (
        <ActivityIndicator size="large" color="#114232" style={{ marginTop: 50 }} />
      ) : (
        <ScrollView 
          style={styles.scrollList} // Adicionado flex: 1 aqui
          contentContainerStyle={styles.grid}
        >
          {filteredPlants.map((plant) => (
            <PlantCard 
              key={plant.id} 
              plant={plant} 
              onPress={() => onSelectPlant(plant)} 
            />
          ))}
          
          {myPlants.length > 0 && filteredPlants.length === 0 && (
             <Text style={{ textAlign: 'center', width: '100%', color: '#999', marginTop: 20 }}>
               Nenhuma planta encontrada.
             </Text>
          )}
          
          {myPlants.length === 0 && (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Seu jardim está vazio.</Text>
              <Text style={styles.emptySubText}>Vá até a Biblioteca para adicionar plantas.</Text>
              <TouchableOpacity onPress={() => onNavigate('LIBRARY')} style={styles.addButton}>
                 <Text style={{color: 'white', fontWeight: 'bold'}}>Ir para Biblioteca</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Espaçador explícito para garantir rolagem acima do menu */}
          <View style={{ width: '100%', height: 120 }} />
        </ScrollView>
      )}

      <View style={styles.menuContainer}>
        <BottomMenu activeScreen="MY_PLANTS" onNavigate={onNavigate} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5EE', paddingHorizontal: 20 },
  header: { marginTop: 50, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  backButton: { width: 40, height: 40, backgroundColor: 'white', borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#114232' },
  subtitle: { fontSize: 16, color: '#666', marginTop: 10, marginBottom: 20 },
  
  // Garante que o ScrollView ocupe o espaço disponível
  scrollList: {
    flex: 1,
  },
  grid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    justifyContent: 'space-between', 
    // paddingBottom removido daqui e substituído pela View espaçadora para melhor controle com flexWrap
  },
  
  menuContainer: { position: 'absolute', bottom: 0, left: 0, right: 0 },
  emptyContainer: { alignItems: 'center', marginTop: 50, width: '100%' },
  emptyText: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  emptySubText: { fontSize: 14, color: '#666', marginTop: 5, marginBottom: 20 },
  addButton: { backgroundColor: '#1F7A56', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8 }
});

export default MyPlantsScreen;
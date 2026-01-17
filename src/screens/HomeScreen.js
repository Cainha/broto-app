import React, { useEffect, useState } from 'react';
import { 
  View, Text, StyleSheet, ScrollView, TouchableOpacity 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ref, onValue } from 'firebase/database';
import { realtimeDb } from '../../firebase'; 

// Importa os componentes
import BottomMenu from '../components/BottomMenu';
import SearchBar from '../components/SearchBar'; 
import DailyTasks from '../components/DailyTasks';

// Recebe userId e onLogout do App.js
const HomeScreen = ({ onNavigateToLibrary, onNavigateToMyPlants, onNavigate, userId, onLogout }) => {
  const [userName, setUserName] = useState('Broto'); // Nome padrão enquanto carrega

  // Busca o nome do usuário no Firebase
  useEffect(() => {
    if (userId) {
      const userRef = ref(realtimeDb, `users/${userId}`);
      
      const unsubscribe = onValue(userRef, (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.val();
          if (data.fullName) {
            // Pega apenas o primeiro nome para exibir
            const firstName = data.fullName.split(' ')[0];
            setUserName(firstName);
          }
        }
      });

      return () => unsubscribe();
    }
  }, [userId]);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* CABEÇALHO REORGANIZADO */}
        <View style={styles.header}>
          
          {/* Lado Esquerdo: Foto e Textos */}
          <View style={styles.headerLeft}>
            <View style={styles.profileCircle} />
            <View style={styles.headerTexts}>
              {/* Nome dinâmico aqui */}
              <Text style={styles.greeting}>Olá, <Text style={{fontWeight: 'bold'}}>{userName}</Text></Text>
              <Text style={styles.subGreeting}>Vamos cuidar do jardim?</Text>
            </View>
          </View>

          {/* Lado Direito: Botão Logout */}
          <TouchableOpacity onPress={onLogout} style={styles.logoutButton}>
            <Ionicons name="log-out-outline" size={24} color="#114232" />
          </TouchableOpacity>

        </View>

        {/* BUSCA */}
        <SearchBar onPress={onNavigateToLibrary} />

        {/* --- COMPONENTE DE TAREFAS --- */}
        <DailyTasks userId={userId} />

        {/* ATALHOS RÁPIDOS */}
        <Text style={styles.sectionTitle}>Acesso Rápido</Text>

        <TouchableOpacity style={styles.actionCard} onPress={onNavigateToMyPlants}>
          <View style={[styles.iconBox, { backgroundColor: '#E3F2FD' }]}>
            <Ionicons name="leaf" size={28} color="#2196F3" />
          </View>
          <View>
            <Text style={styles.actionTitle}>Meu Jardim</Text>
            <Text style={styles.actionSubtitle}>Gerencie suas plantas</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard} onPress={onNavigateToLibrary}>
          <View style={[styles.iconBox, { backgroundColor: '#FFF3E0' }]}>
            <Ionicons name="book" size={28} color="#FF9800" />
          </View>
          <View>
            <Text style={styles.actionTitle}>Biblioteca</Text>
            <Text style={styles.actionSubtitle}>Adicionar novas plantas</Text>
          </View>
        </TouchableOpacity>

      </ScrollView>

      <View style={styles.menuContainer}>
        <BottomMenu 
          activeScreen="HOME" 
          onNavigate={(screen) => {
            if (screen === 'LIBRARY' && onNavigateToLibrary) onNavigateToLibrary();
            else if (screen === 'MY_PLANTS' && onNavigateToMyPlants) onNavigateToMyPlants();
            else if (onNavigate) onNavigate(screen);
          }} 
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5EE' },
  scrollContent: { padding: 20, paddingBottom: 100 },
  
  // Header Novo
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginTop: 40, 
    marginBottom: 20 
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1, 
  },
  headerTexts: {
    marginLeft: 15,
  },
  greeting: { fontSize: 22, color: '#114232' },
  subGreeting: { color: '#666', fontSize: 14, marginTop: 4 },
  profileCircle: { width: 45, height: 45, borderRadius: 22.5, backgroundColor: '#114232' },
  logoutButton: { padding: 5 },

  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#114232', marginBottom: 15, marginTop: 10 },
  actionCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', padding: 15, borderRadius: 15, marginBottom: 15, elevation: 1 },
  iconBox: { width: 50, height: 50, borderRadius: 15, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  actionTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  actionSubtitle: { color: '#888', fontSize: 12 },
  menuContainer: { position: 'absolute', bottom: 0, left: 0, right: 0 }
});

export default HomeScreen;
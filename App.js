import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet, Alert } from 'react-native';

// Firebase Imports
import { realtimeDb } from './firebase'; 
import { ref, set, remove } from 'firebase/database';

// Importa TODAS as telas
import LoginScreen from './src/screens/LoginScreen';
import CadastroScreen from './src/screens/CadastroScreen';
import HomeScreen from './src/screens/HomeScreen';
import PlantGuideScreen from './src/screens/PlantGuideScreen';
import PlantDetailScreen from './src/screens/PlantDetailScreen'; 
import MyPlantsScreen from './src/screens/MyPlantsScreen'; 
import MyPlantDetailScreen from './src/screens/MyPlantDetailScreen'; 
import LoadingScreen from './src/screens/LoadingScreen'; // Mantivemos o nome LoadingScreen

export default function App() {
  // Começa na tela de LOADING (que agora é a de boas-vindas com botão)
  const [currentScreen, setCurrentScreen] = useState('LOADING');
  const [selectedPlant, setSelectedPlant] = useState(null); 
  const [userId, setUserId] = useState(null);

  const navigateTo = (screen) => {
    setCurrentScreen(screen);
  };

  // Função de Logout
  const handleLogout = () => {
    Alert.alert(
      "Sair",
      "Deseja sair da sua conta?",
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Sair", 
          onPress: () => {
            setUserId(null); 
            setCurrentScreen('LOGIN'); 
          } 
        }
      ]
    );
  };

  const handleAddPlantToUser = (plant) => {
    if (!userId) {
      Alert.alert("Erro", "Você precisa estar logado para salvar plantas.");
      return;
    }
    const newPlantRef = ref(realtimeDb, `users/${userId}/my_plants/${plant.id}`);
    
    set(newPlantRef, plant)
      .then(() => {
        Alert.alert("Sucesso", `${plant.nome} foi adicionada ao seu jardim!`);
      })
      .catch((error) => {
        Alert.alert("Erro", "Não foi possível adicionar a planta.");
        console.error(error);
      });
  };

  const handleRemovePlantFromUser = (plant) => {
    if (!userId) return;
    const plantRef = ref(realtimeDb, `users/${userId}/my_plants/${plant.id}`);

    remove(plantRef)
      .then(() => {
        Alert.alert("Removida", `${plant.nome} não está mais no seu jardim.`);
        navigateTo('MY_PLANTS'); 
      })
      .catch((error) => {
        Alert.alert("Erro", "Não foi possível remover a planta.");
      });
  };

  const renderScreen = () => {
    switch (currentScreen) {
      // --- TELA DE BOAS-VINDAS (LOADING) ---
      case 'LOADING':
        return (
          <LoadingScreen 
            onFinish={() => setCurrentScreen('LOGIN')} 
          />
        );
      
      // --- TELAS DE AUTENTICAÇÃO ---
      case 'LOGIN':
        return (
          <LoginScreen 
            onNavigateToRegister={() => setCurrentScreen('CADASTRO')}
            onLogin={(id) => {
              setUserId(id);
              setCurrentScreen('HOME');
            }} 
          />
        );
      case 'CADASTRO':
        return (
          <CadastroScreen 
            onBack={() => setCurrentScreen('LOGIN')}
            onRegisterSuccess={() => setCurrentScreen('LOGIN')}
          />
        );

      // --- FLUXO PRINCIPAL ---
      case 'HOME':
        return (
          <HomeScreen 
            onNavigateToLibrary={() => setCurrentScreen('LIBRARY')}
            onNavigateToMyPlants={() => setCurrentScreen('MY_PLANTS')} 
            onNavigate={navigateTo}
            userId={userId} 
            onLogout={handleLogout} 
          />
        );
      case 'LIBRARY':
        return (
          <PlantGuideScreen 
            onBack={() => setCurrentScreen('HOME')}
            onSelectPlant={(plant) => {
              setSelectedPlant(plant);     
              setCurrentScreen('DETAILS'); 
            }}
            onNavigate={navigateTo}
          />
        );
      case 'DETAILS': 
        return (
          <PlantDetailScreen 
            plant={selectedPlant}
            onBack={() => setCurrentScreen('LIBRARY')}
            onAddPlant={handleAddPlantToUser} 
          />
        );
      case 'MY_PLANTS': 
        return (
          <MyPlantsScreen 
            userId={userId}
            onBack={() => setCurrentScreen('HOME')}
            onNavigate={navigateTo}
            onSelectPlant={(plant) => {
              setSelectedPlant(plant);
              setCurrentScreen('MY_PLANT_DETAILS');
            }}
          />
        );
      case 'MY_PLANT_DETAILS': 
        return (
          <MyPlantDetailScreen
            plant={selectedPlant}
            onBack={() => setCurrentScreen('MY_PLANTS')}
            onRemovePlant={handleRemovePlantFromUser}
          />
        );
      default:
        return <LoginScreen />;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      {renderScreen()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#114232',
  },
});
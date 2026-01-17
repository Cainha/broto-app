import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Importando a logo (Certifique-se que o caminho está correto)
const logoBroto = require('../../assets/logo broto.png');

const { width } = Dimensions.get('window');

const LoadingScreen = ({ onFinish }) => {
  
  const handlePress = () => {
    if (onFinish) {
      onFinish();
    } else {
      console.warn("A função de navegação 'onFinish' não foi recebida.");
    }
  };

  return (
    <View style={styles.container}>
      
      {/* Conteúdo Central */}
      <View style={styles.content}>
        <Image 
          source={logoBroto} 
          style={styles.logo} 
          resizeMode="contain" 
          // Acessibilidade para a Imagem
          accessible={true}
          accessibilityLabel="Logo do aplicativo Broto"
          accessibilityRole="image"
        />
        
        <Text 
          style={styles.title}
          accessibilityRole="header"
        >
          Gerencie suas plantas de forma fácil
        </Text>
        
        <Text style={styles.subtitle}>
          Não esqueça mais de regar suas plantas. Nós cuidamos de lembrar você.
        </Text>
      </View>

      {/* Botão Inferior */}
      <TouchableOpacity 
        style={styles.button} 
        onPress={handlePress}
        // Acessibilidade para o Botão
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel="Acessar o aplicativo"
        accessibilityHint="Toque duas vezes para ir para a tela de login"
      >
        <Text style={styles.buttonText}>Acessar</Text>
      </TouchableOpacity>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#003f31', // Cor de fundo Verde Escuro
    justifyContent: 'space-between', // Espaça o conteúdo do botão
    paddingVertical: 60,
    paddingHorizontal: 30,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: width * 0.7,
    height: width * 0.7,
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#f8f3e7', // Cor Clara
    textAlign: 'center',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 16,
    color: '#f8f3e7', // Cor Clara
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 10,
  },
  button: {
    backgroundColor: '#e2f96e', // Verde Limão do botão
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    borderRadius: 8,
    elevation: 3, // Sombra Android
    shadowColor: '#000', // Sombra iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  buttonText: {
    color: '#003f31', // Texto Verde Escuro no botão
    fontSize: 18,
    fontWeight: 'bold',
  }
});

export default LoadingScreen;
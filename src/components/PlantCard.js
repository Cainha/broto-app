import React from 'react';
import { View, Text, ImageBackground, StyleSheet, TouchableOpacity } from 'react-native';

const PlantCard = ({ plant, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <ImageBackground 
        source={{ uri: plant.foto }} 
        style={styles.imageBackground}
        imageStyle={{ borderRadius: 12 }}
      >
        {/* Gradiente escuro para o texto aparecer melhor */}
        <View style={styles.overlay}>
          <Text style={styles.name}>{plant.nome}</Text>
          <Text style={styles.scientific}>{plant.cientifico}</Text>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '48%', // Ocupa quase metade da tela para fazer o grid
    height: 180,
    marginBottom: 15,
    borderRadius: 12,
    backgroundColor: '#CCC', // Cor de fundo enquanto carrega
    elevation: 3, // Sombra no Android
    shadowColor: '#000', // Sombra no iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  imageBackground: {
    flex: 1,
    justifyContent: 'flex-end', // Texto fica embaixo
  },
  overlay: {
    backgroundColor: 'rgba(0,0,0,0.5)', // Fundo preto transparente
    padding: 10,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  name: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  scientific: {
    color: '#DDD',
    fontSize: 10,
    fontStyle: 'italic',
  }
});

export default PlantCard;
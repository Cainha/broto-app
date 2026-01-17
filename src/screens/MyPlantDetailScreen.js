import React from 'react';
import { 
  View, 
  Text, 
  ImageBackground, 
  StyleSheet, 
  Dimensions, 
  TouchableOpacity, 
  ScrollView,
  Alert 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons'; 

const { height } = Dimensions.get('window');

// Componente para as etiquetas (água, luz, etc)
const InfoTag = ({ icon, label, value }) => (
  <View style={styles.tagContainer}>
    <Ionicons name={icon} size={20} color="#114232" style={{ marginRight: 8 }} />
    <Text style={styles.tagLabel}>{value}</Text> 
  </View>
);

const MyPlantDetailScreen = ({ plant, onBack, onRemovePlant }) => {
  if (!plant) return <View style={styles.container} />;

  const imageSource = plant.foto ? { uri: plant.foto } : null;

  // Função para confirmar a remoção
  const handleRemovePress = () => {
    Alert.alert(
      "Remover Planta",
      `Tem certeza que deseja remover ${plant.nome} do seu jardim? Isso também apagará as tarefas relacionadas.`,
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Sim, remover", 
          style: "destructive", // Estilo vermelho no iOS
          onPress: () => onRemovePlant(plant) 
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView bounces={false} contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* Imagem de Fundo */}
        <ImageBackground 
          source={imageSource} 
          style={[styles.headerImage, !plant.foto && { backgroundColor: '#CCC' }]} 
        >
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Ionicons name="arrow-back" size={24} color="#114232" />
          </TouchableOpacity>
        </ImageBackground>

        {/* Corpo com Detalhes */}
        <View style={styles.bodyContainer}>
          
          <Text style={styles.title}>{plant.nome}</Text>
          <Text style={styles.subtitle}>{plant.cientifico}</Text>

          <Text style={styles.description}>
            {plant.descricao}
          </Text>

          {/* Grid de Informações */}
          <View style={styles.tagsGrid}>
            <InfoTag icon="leaf-outline" value={plant.dificuldade} />
            <InfoTag icon="water-outline" value={plant.agua} />
            <InfoTag icon="sunny-outline" value={plant.luz} />
            <InfoTag icon="skull-outline" value={plant.toxicidade} />
          </View>

          {/* Botão de Remover (Vermelho) */}
          <View style={styles.buttonContainer}>
             <TouchableOpacity style={styles.removeButton} onPress={handleRemovePress}>
                <Ionicons name="trash-outline" size={20} color="white" style={{marginRight: 10}} />
                <Text style={styles.removeButtonText}>Remover do Jardim</Text>
             </TouchableOpacity>
          </View>

        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5EE' },
  headerImage: {
    width: '100%',
    height: height * 0.45, 
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    paddingTop: 50,
    paddingLeft: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    backgroundColor: 'white',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bodyContainer: {
    flex: 1,
    backgroundColor: '#F5F5EE',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -40, 
    padding: 25,
    minHeight: height * 0.6,
  },
  title: { fontSize: 28, fontWeight: 'bold', color: '#114232' },
  subtitle: { fontSize: 16, color: '#1F7A56', fontStyle: 'italic', marginBottom: 15 },
  description: { fontSize: 14, color: '#333', lineHeight: 22, marginBottom: 20, textAlign: 'justify' },
  tagsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 20 },
  tagContainer: { width: '48%', flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', borderColor: '#CCC', borderWidth: 1, borderRadius: 8, padding: 10, marginBottom: 10 },
  tagLabel: { fontSize: 12, color: '#333', fontWeight: '500', flex: 1 },
  buttonContainer: { marginTop: 20 },
  
  // Estilos do Botão Remover
  removeButton: {
    backgroundColor: '#D32F2F', // Vermelho
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: 8,
  },
  removeButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  }
});

export default MyPlantDetailScreen;
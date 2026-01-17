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
import CustomButton from '../components/CustomButton'; 

const { height } = Dimensions.get('window');

const InfoTag = ({ icon, label, value }) => (
  <View style={styles.tagContainer}>
    <Ionicons name={icon} size={20} color="#114232" style={{ marginRight: 8 }} />
    <Text style={styles.tagLabel}>{value}</Text> 
  </View>
);

const PlantDetailScreen = ({ plant, onBack, onAddPlant }) => {
  if (!plant) return <View style={styles.container} />;

  const imageSource = plant.foto ? { uri: plant.foto } : null;

  // Função que abre o Dialog de Confirmação
  const handleAddPress = () => {
    Alert.alert(
      "Adicionar ao Jardim",
      `Deseja adicionar a planta ${plant.nome} às suas plantas?`,
      [
        {
          text: "Cancelar",
          style: "cancel"
        },
        { 
          text: "Sim, adicionar", 
          onPress: () => onAddPlant(plant) 
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView bounces={false} contentContainerStyle={{ paddingBottom: 40 }}>
        
        <ImageBackground 
          source={imageSource} 
          style={[styles.headerImage, !plant.foto && { backgroundColor: '#CCC' }]} 
        >
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Ionicons name="arrow-back" size={24} color="#114232" />
          </TouchableOpacity>
        </ImageBackground>

        <View style={styles.bodyContainer}>
          <Text style={styles.title}>{plant.nome}</Text>
          <Text style={styles.subtitle}>{plant.cientifico}</Text>

          <Text style={styles.description}>
            {plant.descricao}
          </Text>

          <View style={styles.tagsGrid}>
            <InfoTag icon="leaf-outline" value={plant.dificuldade} />
            <InfoTag icon="water-outline" value={plant.agua} />
            <InfoTag icon="sunny-outline" value={plant.luz} />
            <InfoTag icon="skull-outline" value={plant.toxicidade} />
            
            {/* NOVA TAG: FREQUÊNCIA DE REGA */}
            <InfoTag 
              icon="calendar-outline" 
              value={`Regar a cada ${plant.frequencia_rega || '?'} dias`} 
            />
          </View>

          {/* Botão chama o alerta agora */}
          <View style={styles.buttonContainer}>
             <CustomButton 
               text="Adicionar planta" 
               onPress={handleAddPress} 
               type="PRIMARY"
             />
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
  buttonContainer: { marginTop: 20 }
});

export default PlantDetailScreen;
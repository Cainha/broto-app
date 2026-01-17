import React, { useEffect, useState } from 'react';
import { 
  View, Text, StyleSheet, TouchableOpacity, ActivityIndicator 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ref, onValue, update } from 'firebase/database';
import { realtimeDb } from '../../firebase';

const TEST_ID = 'usuario_teste';

const DailyTasks = ({ userId }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const currentId = userId || TEST_ID;

  // 1. Busca as plantas do utilizador
  useEffect(() => {
    const myPlantsRef = ref(realtimeDb, `users/${currentId}/my_plants`);
    
    const unsubscribe = onValue(myPlantsRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const plantsList = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        setTasks(plantsList);
      } else {
        setTasks([]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [currentId]);

  // Função auxiliar: Verifica se a planta precisa de água HOJE
  const needsWatering = (plant) => {
    if (!plant.lastWatered) return true; 

    const lastWateredDate = new Date(plant.lastWatered);
    const today = new Date();
    
    const diffTime = Math.abs(today - lastWateredDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 

    // Pega a frequência do banco ou usa padrão 4
    const frequency = plant.frequencia_rega || 4;

    return diffDays >= frequency;
  };

  const getNextWateringText = (plant) => {
    if (!plant.lastWatered) return "Nunca regada";
    
    const frequency = plant.frequencia_rega || 4;
    
    const last = new Date(plant.lastWatered);
    const next = new Date(last);
    next.setDate(last.getDate() + frequency);
    
    return `Próxima: ${next.getDate()}/${next.getMonth() + 1}`;
  };

  const handleWatering = (plant) => {
    const plantRef = ref(realtimeDb, `users/${currentId}/my_plants/${plant.id}`);
    
    const isThirsty = needsWatering(plant);
    const newStatus = isThirsty ? Date.now() : null; 

    update(plantRef, {
      lastWatered: newStatus
    });
  };

  const pendingCount = tasks.filter(p => needsWatering(p)).length;

  if (loading) return <ActivityIndicator size="small" color="#114232" />;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Cuidados de Hoje</Text>
        <View style={[
          styles.badge, 
          pendingCount === 0 ? styles.badgeSuccess : styles.badgePending
        ]}>
          <Text style={[
            styles.badgeText,
            pendingCount === 0 ? styles.textSuccess : styles.textPending
          ]}>
            {pendingCount === 0 ? "Concluído" : `${pendingCount} pendentes`}
          </Text>
        </View>
      </View>

      {/* Abas Visuais - Apenas "Hoje" agora */}
      <View style={styles.tabsContainer}>
        <View style={styles.activeTab}>
          <Text style={styles.activeTabText}>Hoje</Text>
        </View>
      </View>

      {tasks.length === 0 ? (
        <Text style={styles.emptyText}>Seu jardim está vazio. Adicione plantas na Biblioteca!</Text>
      ) : (
        tasks.map((plant) => {
          const isThirsty = needsWatering(plant); 
          const frequency = plant.frequencia_rega || 4;

          return (
            <TouchableOpacity 
              key={plant.id} 
              style={[styles.taskItem, !isThirsty && styles.taskItemDone]} 
              onPress={() => handleWatering(plant)}
              activeOpacity={0.7}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={[styles.iconBox, !isThirsty ? styles.iconBoxDone : styles.iconBoxPending]}>
                  <Ionicons 
                    name={!isThirsty ? "checkmark" : "water"} 
                    size={20} 
                    color={!isThirsty ? "white" : "#2196F3"} 
                  />
                </View>

                <View style={{ marginLeft: 15 }}>
                  <Text style={[styles.taskTitle, !isThirsty && styles.textDone]}>
                    {isThirsty ? "Regar hoje" : "Tudo certo"}
                  </Text>
                  
                  <Text style={styles.taskSubtitle}>
                    {plant.nome} • {isThirsty ? `A cada ${frequency} dias` : getNextWateringText(plant)}
                  </Text>
                </View>
              </View>

              <View style={[styles.checkbox, !isThirsty && styles.checkboxDone]}>
                {!isThirsty && <Ionicons name="checkmark" size={14} color="white" />}
              </View>
            </TouchableOpacity>
          );
        })
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    elevation: 2,
    marginBottom: 20,
    marginTop: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#114232',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgePending: { backgroundColor: '#FFF3E0' },
  badgeSuccess: { backgroundColor: '#E8F5E9' },
  badgeText: { fontSize: 12, fontWeight: 'bold' },
  textPending: { color: '#FF9800' },
  textSuccess: { color: '#1F7A56' },
  
  // Abas simplificadas
  tabsContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    alignItems: 'flex-start',
  },
  activeTab: {
    backgroundColor: '#F5F5F5',
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 8,
  },
  activeTabText: { fontWeight: 'bold', color: '#114232' },

  taskItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    backgroundColor: 'white',
  },
  taskItemDone: {
    backgroundColor: '#F9F9F9',
    borderColor: '#E8F5E9',
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconBoxPending: { backgroundColor: '#E3F2FD' },
  iconBoxDone: { backgroundColor: '#1F7A56' },
  taskTitle: { fontWeight: 'bold', color: '#333', fontSize: 16 },
  taskSubtitle: { color: '#666', fontSize: 13 },
  textDone: { color: '#888' }, 
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#DDD',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxDone: {
    backgroundColor: '#1F7A56',
    borderColor: '#1F7A56',
  },
  emptyText: { color: '#999', textAlign: 'center', fontStyle: 'italic', padding: 10 },
});

export default DailyTasks;
import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const BottomMenu = ({ activeScreen, onNavigate }) => {
  
  const getIconName = (screenName, iconBase) => {
    return activeScreen === screenName ? iconBase : `${iconBase}-outline`;
  };

  const getColor = (screenName) => {
    return activeScreen === screenName ? '#114232' : '#999';
  };

  return (
    <View style={styles.container}>
      
      {/* Botão HOME */}
      <TouchableOpacity onPress={() => onNavigate('HOME')} style={styles.menuItem}>
        <Ionicons 
          name={getIconName('HOME', 'home')} 
          size={24} 
          color={getColor('HOME')} 
        />
      </TouchableOpacity>

      {/* Botão MINHAS PLANTAS */}
      <TouchableOpacity onPress={() => onNavigate('MY_PLANTS')} style={styles.menuItem}>
        <Ionicons 
          name={getIconName('MY_PLANTS', 'leaf')} 
          size={24} 
          color={getColor('MY_PLANTS')} 
        />
      </TouchableOpacity>

      {/* Botão BIBLIOTECA */}
      <TouchableOpacity onPress={() => onNavigate('LIBRARY')} style={styles.menuItem}>
        <Ionicons 
          name={getIconName('LIBRARY', 'book')} 
          size={24} 
          color={getColor('LIBRARY')} 
        />
      </TouchableOpacity>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  menuItem: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
    flex: 1, // Para distribuir o espaço igualmente agora que são só 3
  }
});

export default BottomMenu;
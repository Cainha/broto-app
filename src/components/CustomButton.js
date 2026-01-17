import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const CustomButton = ({ onPress, text, type = 'PRIMARY' }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.container,
        type === 'PRIMARY' ? styles.containerPrimary : styles.containerSecondary,
      ]}
    >
      <Text
        style={[
          styles.text,
          type === 'PRIMARY' ? styles.textPrimary : styles.textSecondary,
        ]}
      >
        {text}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    padding: 15,
    alignItems: 'center',
    borderRadius: 8,
    marginVertical: 5,
  },
  containerPrimary: {
    backgroundColor: '#003f31', // Verde escuro
  },
  containerSecondary: {
    backgroundColor: 'transparent', // Fundo transparente
    borderWidth: 1,
    borderColor: '#003f31', // Borda verde
    marginTop: 10,
  },
  text: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  textPrimary: {
    color: 'white',
  },
  textSecondary: {
    color: '#003f31', // Texto verde
  },
});

export default CustomButton;
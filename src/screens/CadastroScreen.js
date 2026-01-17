import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Dimensions,
  Platform,
  KeyboardAvoidingView,
  TouchableOpacity,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Componentes reutilizáveis
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

// Firebase
import { realtimeDb } from '../../firebase';
import { ref, set } from 'firebase/database';

const { height } = Dimensions.get('window');

const CadastroScreen = ({ onBack, onRegisterSuccess }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false); // Estado do Checkbox

  const handleRegister = () => {
    // 1. Validação dos campos
    if (!name.trim() || !email.trim() || !password) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }

    if (!agreed) {
      Alert.alert('Atenção', 'Você precisa aceitar os Termos de Uso.');
      return;
    }

    // 2. Salvar no Firebase
    const trimmedEmail = email.trim();
    // Substitui pontos por underline para criar a chave no banco
    const safeEmailKey = trimmedEmail.replace(/\./g, '_'); 
    
    set(ref(realtimeDb, 'users/' + safeEmailKey), {
      fullName: name,
      email: trimmedEmail,
      password: password, // Nota: Em app real, nunca salve senha pura!
    })
    .then(() => {
      Alert.alert('Sucesso', 'Conta criada com sucesso!');
      if (onRegisterSuccess) onRegisterSuccess(); // Volta pro login automaticamente
    })
    .catch((error) => {
      Alert.alert('Erro', 'Não foi possível criar a conta: ' + error.message);
    });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.fullScreen}
    >
      <ScrollView contentContainerStyle={styles.container} bounces={false}>
        
        {/* --- CABEÇALHO VERDE --- */}
        <View style={styles.headerContainer}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Ionicons name="arrow-back" size={24} color="#114232" />
          </TouchableOpacity>
        </View>

        {/* --- CORPO CREME --- */}
        <View style={styles.bodyContainer}>
          <Text style={styles.title}>Cadastre-se</Text>

          {/* Inputs */}
          <CustomInput
            placeholder="Nome"
            value={name}
            setValue={setName}
          />
          <CustomInput
            placeholder="E-mail"
            value={email}
            setValue={setEmail}
            keyboardType="email-address"
          />
          <CustomInput
            placeholder="Senha"
            value={password}
            setValue={setPassword}
            secureTextEntry={true}
          />

          {/* Checkbox Personalizado */}
          <TouchableOpacity 
            style={styles.checkboxContainer} 
            onPress={() => setAgreed(!agreed)}
          >
            <Ionicons 
              name={agreed ? "checkbox" : "square-outline"} 
              size={24} 
              color={agreed ? "#1F7A56" : "#CCC"} 
            />
            <Text style={styles.checkboxText}>
              Aceito os Termos de Uso e a <Text style={styles.linkText}>Política de Privacidade</Text>
            </Text>
          </TouchableOpacity>

          {/* Botão de Registro */}
          <View style={{ marginTop: 10 }}>
            <CustomButton 
              text="Registrar-se" 
              onPress={handleRegister} 
              type="PRIMARY" 
            />
          </View>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  fullScreen: { flex: 1, backgroundColor: '#003f31' },
  container: { minHeight: height },
  
  headerContainer: {
    backgroundColor: '#114232',
    height: height * 0.35,
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  backButton: {
    width: 45,
    height: 45,
    backgroundColor: 'white',
    borderRadius: 22.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  bodyContainer: {
    flex: 1,
    backgroundColor: '#f8f3e7',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -30,
    paddingHorizontal: 25,
    paddingTop: 30,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#003f31',
    marginBottom: 20,
  },

  // Estilos do Checkbox
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 5,
  },
  checkboxText: {
    marginLeft: 10,
    color: '#666',
    fontSize: 14,
    flex: 1, // Para o texto quebrar linha se precisar
  },
  linkText: {
    color: '#1F7A56',
    fontWeight: 'bold',
  },
});

export default CadastroScreen;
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

import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

import { realtimeDb } from '../../firebase'; 
import { ref, get } from 'firebase/database';

const { height } = Dimensions.get('window');

// MUDANÇA: Adicionado 'onBack' nas props
const LoginScreen = ({ onNavigateToRegister, onLogin, onBack }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    const trimmedEmail = email.trim();

    if (!trimmedEmail || !password) {
      Alert.alert('Atenção', 'Por favor, preencha o e-mail e a senha.');
      return;
    }

    const safeEmailKey = trimmedEmail.replace(/\./g, '_');
    const userRef = ref(realtimeDb, 'users/' + safeEmailKey);

    get(userRef)
      .then((snapshot) => {
        if (!snapshot.exists()) {
          Alert.alert('Erro', 'Usuário não encontrado. Verifique o e-mail ou crie uma conta.');
          return;
        }
        const data = snapshot.val();
        
        if (data.password !== password) {
          Alert.alert('Erro', 'Senha incorreta.');
          return;
        }

        if (onLogin) {
          onLogin(safeEmailKey); 
        }
      })
      .catch((error) => {
        console.log('Erro login:', error);
        Alert.alert('Erro', 'Falha ao conectar com o servidor.');
      });
  };

  const handleCreateAccount = () => {
    if (onNavigateToRegister) {
      onNavigateToRegister();
    }
  };

  const handleGoBack = () => {
    // MUDANÇA: Agora chama a função onBack para navegar
    if (onBack) {
      onBack();
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.fullScreen}
    >
      <ScrollView contentContainerStyle={styles.container} bounces={false}>
        
        <View style={styles.headerContainer}>
          <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
            <Ionicons name="arrow-back" size={24} color="#114232" />
          </TouchableOpacity>
        </View>

        <View style={styles.bodyContainer}>
          
          <View style={styles.contentWrapper}>
            <Text style={styles.title}>Bem-vindo de volta!</Text>
            <Text style={styles.subtitle}>Entre na sua conta</Text>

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

            <View style={styles.buttonSpacer}>
              <CustomButton 
                text="Entrar" 
                onPress={handleLogin} 
                type="PRIMARY" 
              />
            </View>

            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>ou</Text>
              <View style={styles.dividerLine} />
            </View>

            <CustomButton 
              text="Criar conta" 
              onPress={handleCreateAccount} 
              type="SECONDARY" 
            />
          </View>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  fullScreen: { 
    flex: 1, 
    backgroundColor: '#003f31' // Cor atualizada
  },
  container: { 
    minHeight: height, 
  },
  headerContainer: {
    backgroundColor: '#003f31', // Cor atualizada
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
    backgroundColor: '#F5F5EE', 
    borderTopLeftRadius: 30, 
    borderTopRightRadius: 30, 
    marginTop: -30, 
    paddingHorizontal: 25,
    paddingTop: 40,
    paddingBottom: 20,
  },
  contentWrapper: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#003f31', // Cor atualizada
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  buttonSpacer: {
    marginTop: 10,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 25,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#CCC',
  },
  dividerText: {
    marginHorizontal: 10,
    color: '#888',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default LoginScreen;
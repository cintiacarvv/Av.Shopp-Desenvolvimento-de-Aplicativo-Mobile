import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useAppContext } from '../../context/AppContext';
import { CustomInput, CustomButton } from '../../components/UI';
import { theme } from '../../theme/theme';

const validationSchema = Yup.object().shape({
  username: Yup.string().required('O nome de usuário é obrigatório'),
  password: Yup.string().min(6, 'A senha deve ter pelo menos 6 caracteres').required('A senha é obrigatória'),
});

const LoginScreen = ({ navigation }) => {
  const { login } = useAppContext();
  const [loading, setLoading] = useState(false);

  const handleLogin = async (values) => {
    setLoading(true);
    // Usando a API DummyJSON com as credenciais padrão deles, caso seja um teste. 
    // Como a atividade exige a DummyJSON, o usuário pode testar com 'emilys', 'emilyspass'
    const result = await login(values.username, values.password);
    setLoading(false);
    
    if (!result.success) {
      Alert.alert('Erro no Login', result.message);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        style={{flex: 1}} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.container}>
          <View style={styles.header}>
            <View style={styles.logoCircle}>
              <Text style={styles.logoLetter}>C</Text>
            </View>
            <Text style={styles.appName}>CintiaFashion</Text>
            <Text style={styles.author}>por Cintia Carvalho de Souza</Text>
          </View>

          <Formik
            initialValues={{ username: '', password: '' }}
            validationSchema={validationSchema}
            onSubmit={handleLogin}
          >
            {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
              <View style={styles.formContainer}>
                <CustomInput
                  placeholder="Nome de usuário (ex: emilys)"
                  onChangeText={handleChange('username')}
                  onBlur={handleBlur('username')}
                  value={values.username}
                  error={touched.username && errors.username}
                  autoCapitalize="none"
                />

                <CustomInput
                  placeholder="Senha"
                  onChangeText={handleChange('password')}
                  onBlur={handleBlur('password')}
                  value={values.password}
                  secureTextEntry
                  error={touched.password && errors.password}
                />

                <CustomButton 
                  title="Esqueci minha senha" 
                  variant="outline" 
                  onPress={() => navigation.navigate('ForgotPassword')}
                  style={{ borderWidth: 0, alignItems: 'flex-end', marginTop: -10, marginBottom: 20, padding: 0 }}
                  textStyle={{ color: theme.colors.textSecondary, fontWeight: 'normal' }}
                />

                <CustomButton 
                  title={loading ? "Entrando..." : "Entrar"} 
                  onPress={handleSubmit} 
                />

                <View style={styles.dividerContainer}>
                  <View style={styles.divider} />
                  <Text style={styles.dividerText}>ou</Text>
                  <View style={styles.divider} />
                </View>

                <CustomButton 
                  title="Não tem conta? Criar conta" 
                  variant="outline" 
                  onPress={() => navigation.navigate('Register')}
                  style={{ borderWidth: 0 }}
                />
              </View>
            )}
          </Formik>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.card,
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: theme.spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: theme.spacing.xxl,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.md,
  },
  logoLetter: {
    fontSize: 40,
    fontWeight: 'bold',
    color: theme.colors.white,
  },
  appName: {
    fontSize: theme.typography.h1.fontSize,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  author: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
  },
  formContainer: {
    width: '100%',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: theme.spacing.md,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: theme.colors.border,
  },
  dividerText: {
    marginHorizontal: theme.spacing.md,
    color: theme.colors.textSecondary,
  },
});

export default LoginScreen;

import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useAppContext } from '../../context/AppContext';
import { CustomInput, CustomButton } from '../../components/UI';
import { theme } from '../../theme/theme';
import { ArrowLeft } from 'lucide-react-native';

const validationSchema = Yup.object().shape({
  fullName: Yup.string().required('Nome completo é obrigatório'),
  cpf: Yup.string()
    .matches(/^\d{3}\.\d{3}\.\d{3}\-\d{2}$|^\d{11}$/, 'CPF inválido')
    .required('CPF é obrigatório'),
  email: Yup.string().email('E-mail inválido').required('E-mail é obrigatório'),
  phone: Yup.string().required('Telefone é obrigatório'),
  birthDate: Yup.string().required('Data de nascimento é obrigatória'),
  password: Yup.string().min(6, 'Mínimo de 6 caracteres').required('Senha é obrigatória'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'As senhas devem ser iguais')
    .required('Confirmação de senha é obrigatória'),
});

const RegisterScreen = ({ navigation }) => {
  const { register } = useAppContext();

  const handleRegister = async (values) => {
    // Para simplificar, salvaremos no Contexto global os dados. DummyJSON auth não tem rota p/ persistir novos.
    await register({
      username: values.email,
      email: values.email,
      fullName: values.fullName,
      cpf: values.cpf,
      phone: values.phone,
      birthDate: values.birthDate,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.container}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
             <ArrowLeft color={theme.colors.text} size={24} />
          </TouchableOpacity>
          
          <Text style={styles.title}>Criar conta</Text>

          <Formik
            initialValues={{ fullName: '', cpf: '', email: '', phone: '', birthDate: '', password: '', confirmPassword: '' }}
            validationSchema={validationSchema}
            onSubmit={handleRegister}
          >
            {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
              <View style={styles.formContainer}>
                <CustomInput
                  placeholder="Nome completo"
                  onChangeText={handleChange('fullName')}
                  onBlur={handleBlur('fullName')}
                  value={values.fullName}
                  error={touched.fullName && errors.fullName}
                />
                
                <CustomInput
                  placeholder="CPF"
                  onChangeText={handleChange('cpf')}
                  onBlur={handleBlur('cpf')}
                  value={values.cpf}
                  error={touched.cpf && errors.cpf}
                  keyboardType="numeric"
                />

                <CustomInput
                  placeholder="E-mail"
                  onChangeText={handleChange('email')}
                  onBlur={handleBlur('email')}
                  value={values.email}
                  error={touched.email && errors.email}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />

                <CustomInput
                  placeholder="Telefone"
                  onChangeText={handleChange('phone')}
                  onBlur={handleBlur('phone')}
                  value={values.phone}
                  error={touched.phone && errors.phone}
                  keyboardType="phone-pad"
                />

                <CustomInput
                  placeholder="Data de nascimento (DD/MM/AAAA)"
                  onChangeText={handleChange('birthDate')}
                  onBlur={handleBlur('birthDate')}
                  value={values.birthDate}
                  error={touched.birthDate && errors.birthDate}
                />

                <CustomInput
                  placeholder="Senha"
                  onChangeText={handleChange('password')}
                  onBlur={handleBlur('password')}
                  value={values.password}
                  secureTextEntry
                  error={touched.password && errors.password}
                />

                <CustomInput
                  placeholder="Confirmar senha"
                  onChangeText={handleChange('confirmPassword')}
                  onBlur={handleBlur('confirmPassword')}
                  value={values.confirmPassword}
                  secureTextEntry
                  error={touched.confirmPassword && errors.confirmPassword}
                />

                <CustomButton 
                  title="Criar conta" 
                  onPress={handleSubmit} 
                  style={{ marginTop: theme.spacing.md }}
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
  safeArea: { flex: 1, backgroundColor: theme.colors.card },
  container: { flexGrow: 1, padding: theme.spacing.lg },
  backButton: { marginBottom: theme.spacing.md },
  title: { fontSize: theme.typography.h2.fontSize, fontWeight: 'bold', color: theme.colors.text, marginBottom: theme.spacing.xl },
  formContainer: { width: '100%' },
});

export default RegisterScreen;

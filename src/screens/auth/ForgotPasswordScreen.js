import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { CustomInput, CustomButton } from '../../components/UI';
import { theme } from '../../theme/theme';
import { ArrowLeft } from 'lucide-react-native';

const validationSchema = Yup.object().shape({
  email: Yup.string().email('E-mail inválido').required('E-mail é obrigatório'),
});

const ForgotPasswordScreen = ({ navigation }) => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
           <ArrowLeft color={theme.colors.text} size={24} />
        </TouchableOpacity>
        
        <Text style={styles.title}>Recuperar senha</Text>
        <Text style={styles.subtitle}>Digite seu e-mail para receber o link de redefinição.</Text>

        {!submitted ? (
          <Formik
            initialValues={{ email: '' }}
            validationSchema={validationSchema}
            onSubmit={() => setSubmitted(true)}
          >
            {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
              <View style={styles.formContainer}>
                <CustomInput
                  placeholder="E-mail cadastrado"
                  onChangeText={handleChange('email')}
                  onBlur={handleBlur('email')}
                  value={values.email}
                  error={touched.email && errors.email}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />

                <CustomButton 
                  title="Enviar link de redefinição" 
                  onPress={handleSubmit} 
                  style={{ marginTop: theme.spacing.md }}
                />
              </View>
            )}
          </Formik>
        ) : (
          <View style={styles.successContainer}>
            <Text style={styles.successTitle}>✓ E-mail enviado!</Text>
            <Text style={styles.successText}>Verifique sua caixa de entrada e siga as instruções.</Text>
            <CustomButton 
              title="Voltar ao login" 
              variant="outline" 
              onPress={() => navigation.navigate('Login')} 
              style={{ marginTop: theme.spacing.xl, borderWidth: 0 }}
            />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: theme.colors.card },
  container: { flex: 1, padding: theme.spacing.lg },
  backButton: { marginBottom: theme.spacing.md },
  title: { fontSize: theme.typography.h2.fontSize, fontWeight: 'bold', color: theme.colors.text, marginBottom: theme.spacing.xs },
  subtitle: { fontSize: theme.typography.body.fontSize, color: theme.colors.textSecondary, marginBottom: theme.spacing.xl },
  formContainer: { width: '100%' },
  successContainer: {
    backgroundColor: '#E8F5E9',
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.md,
    marginTop: theme.spacing.md,
  },
  successTitle: { fontSize: theme.typography.h3.fontSize, fontWeight: 'bold', color: theme.colors.success, marginBottom: theme.spacing.sm },
  successText: { fontSize: theme.typography.body.fontSize, color: theme.colors.text },
});

export default ForgotPasswordScreen;

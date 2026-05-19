import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useAppContext } from '../../context/AppContext';
import { CustomInput, CustomButton } from '../../components/UI';
import { theme } from '../../theme/theme';
import { ArrowLeft, CheckCircle } from 'lucide-react-native';

const checkoutSchema = Yup.object().shape({
  cep: Yup.string().required('CEP é obrigatório'),
  rua: Yup.string().required('Rua é obrigatória'),
  numero: Yup.string().required('Número é obrigatório'),
  bairro: Yup.string().required('Bairro é obrigatório'),
  cidade: Yup.string().required('Cidade é obrigatória'),
  cartao: Yup.string().required('Número do cartão é obrigatório'),
  validade: Yup.string().required('Validade é obrigatória'),
  cvv: Yup.string().required('CVV é obrigatório'),
  nomeCartao: Yup.string().required('Nome no cartão é obrigatório'),
});

const CheckoutScreen = ({ navigation }) => {
  const { checkout, getCartTotal } = useAppContext();
  const [success, setSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [points, setPoints] = useState(0);

  const handleFinalize = async (values) => {
    const total = getCartTotal();
    const address = `${values.rua}, ${values.numero} - ${values.bairro}, ${values.cidade} - CEP: ${values.cep}`;
    const payment = `Cartão final ${values.cartao.slice(-4)}`;
    
    const order = await checkout(address, payment);
    setOrderId(order.id);
    setPoints(Math.floor(total / 10));
    setSuccess(true);
  };

  if (success) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.successContainer}>
          <CheckCircle size={80} color={theme.colors.success} />
          <Text style={styles.successTitle}>Pedido confirmado!</Text>
          <Text style={styles.successSubtitle}>#{orderId}</Text>
          
          <View style={styles.pointsBadge}>
            <Text style={styles.pointsText}>+{points} pontos de recompensa ganhos!</Text>
          </View>
          
          <CustomButton 
            title="Rastrear pedido" 
            onPress={() => navigation.navigate('Orders')} 
            style={{ marginTop: theme.spacing.xl }}
          />
          <CustomButton 
            title="Continuar comprando" 
            variant="outline" 
            onPress={() => navigation.navigate('HomeTab')} 
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
           <ArrowLeft color={theme.colors.text} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={{ width: 24 }} />
      </View>

      <KeyboardAvoidingViewWrapper>
        <Formik
          initialValues={{ cep: '', rua: '', numero: '', complemento: '', bairro: '', cidade: '', cartao: '', validade: '', cvv: '', nomeCartao: '' }}
          validationSchema={checkoutSchema}
          onSubmit={handleFinalize}
        >
          {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
            <View style={styles.formContainer}>
              <Text style={styles.sectionTitle}>Endereço de entrega</Text>
              <CustomInput placeholder="CEP" onChangeText={handleChange('cep')} onBlur={handleBlur('cep')} value={values.cep} error={touched.cep && errors.cep} keyboardType="numeric" />
              <CustomInput placeholder="Rua" onChangeText={handleChange('rua')} onBlur={handleBlur('rua')} value={values.rua} error={touched.rua && errors.rua} />
              <View style={styles.row}>
                <View style={{ flex: 1, marginRight: 8 }}><CustomInput placeholder="Número" onChangeText={handleChange('numero')} onBlur={handleBlur('numero')} value={values.numero} error={touched.numero && errors.numero} keyboardType="numeric" /></View>
                <View style={{ flex: 1, marginLeft: 8 }}><CustomInput placeholder="Complemento" onChangeText={handleChange('complemento')} onBlur={handleBlur('complemento')} value={values.complemento} /></View>
              </View>
              <CustomInput placeholder="Bairro" onChangeText={handleChange('bairro')} onBlur={handleBlur('bairro')} value={values.bairro} error={touched.bairro && errors.bairro} />
              <CustomInput placeholder="Cidade" onChangeText={handleChange('cidade')} onBlur={handleBlur('cidade')} value={values.cidade} error={touched.cidade && errors.cidade} />

              <Text style={[styles.sectionTitle, { marginTop: theme.spacing.lg }]}>Forma de pagamento (Cartão)</Text>
              <CustomInput placeholder="Número do cartão" onChangeText={handleChange('cartao')} onBlur={handleBlur('cartao')} value={values.cartao} error={touched.cartao && errors.cartao} keyboardType="numeric" />
              <View style={styles.row}>
                <View style={{ flex: 1, marginRight: 8 }}><CustomInput placeholder="MM/AA" onChangeText={handleChange('validade')} onBlur={handleBlur('validade')} value={values.validade} error={touched.validade && errors.validade} /></View>
                <View style={{ flex: 1, marginLeft: 8 }}><CustomInput placeholder="CVV" onChangeText={handleChange('cvv')} onBlur={handleBlur('cvv')} value={values.cvv} error={touched.cvv && errors.cvv} keyboardType="numeric" secureTextEntry /></View>
              </View>
              <CustomInput placeholder="Nome impresso no cartão" onChangeText={handleChange('nomeCartao')} onBlur={handleBlur('nomeCartao')} value={values.nomeCartao} error={touched.nomeCartao && errors.nomeCartao} />

              <View style={styles.totalContainer}>
                <Text style={styles.totalLabel}>Total a pagar:</Text>
                <Text style={styles.totalValue}>R$ {getCartTotal().toFixed(2)}</Text>
              </View>

              <CustomButton title="Confirmar Pedido" onPress={handleSubmit} style={{ marginTop: theme.spacing.md, marginBottom: theme.spacing.xl }} />
            </View>
          )}
        </Formik>
      </KeyboardAvoidingViewWrapper>
    </SafeAreaView>
  );
};

// Wrapper auxiliar
import { KeyboardAvoidingView, Platform } from 'react-native';
const KeyboardAvoidingViewWrapper = ({ children }) => {
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={{ padding: theme.spacing.md }}>
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: theme.colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: theme.spacing.md, backgroundColor: theme.colors.card, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  headerTitle: { fontSize: theme.typography.h3.fontSize, fontWeight: 'bold', color: theme.colors.text },
  formContainer: { flex: 1 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: theme.colors.text, marginBottom: theme.spacing.md },
  row: { flexDirection: 'row', width: '100%' },
  totalContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: theme.spacing.md, paddingVertical: theme.spacing.md, borderTopWidth: 1, borderTopColor: theme.colors.border },
  totalLabel: { fontSize: 18, color: theme.colors.text },
  totalValue: { fontSize: 24, fontWeight: 'bold', color: theme.colors.primaryDark },
  successContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: theme.spacing.xl, backgroundColor: theme.colors.card },
  successTitle: { fontSize: 24, fontWeight: 'bold', color: theme.colors.text, marginTop: theme.spacing.md },
  successSubtitle: { fontSize: 16, color: theme.colors.textSecondary, marginTop: theme.spacing.xs },
  pointsBadge: { backgroundColor: '#E8F5E9', padding: theme.spacing.md, borderRadius: theme.borderRadius.md, marginVertical: theme.spacing.xl, borderWidth: 1, borderColor: theme.colors.success },
  pointsText: { color: theme.colors.success, fontWeight: 'bold', fontSize: 16 },
});

export default CheckoutScreen;

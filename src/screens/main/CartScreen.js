import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useAppContext } from '../../context/AppContext';
import { CustomButton } from '../../components/UI';
import { theme } from '../../theme/theme';
import { Minus, Plus, Trash2 } from 'lucide-react-native';

const CartScreen = ({ navigation }) => {
  const { cart, updateCartItemQuantity, getCartTotal } = useAppContext();

  const handleCheckout = () => {
    if (cart.length === 0) return;
    navigation.navigate('Checkout');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Carrinho</Text>
        <Text style={styles.itemCount}>{cart.length} itens</Text>
      </View>

      {cart.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Seu carrinho está vazio.</Text>
          <CustomButton title="Ver produtos" onPress={() => navigation.navigate('HomeTab')} style={{ marginTop: 20 }} />
        </View>
      ) : (
        <>
          <ScrollView contentContainerStyle={styles.listContainer}>
            {cart.map((item) => (
              <View key={item.id} style={styles.cartItem}>
                <Image source={{ uri: item.image }} style={styles.itemImage} />
                <View style={styles.itemDetails}>
                  <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
                  <Text style={styles.itemPrice}>R$ {item.price.toFixed(2)}</Text>
                  
                  <View style={styles.quantityContainer}>
                    <TouchableOpacity onPress={() => updateCartItemQuantity(item.id, item.quantity - 1)} style={styles.qtyBtn}>
                      {item.quantity === 1 ? <Trash2 size={16} color={theme.colors.error} /> : <Minus size={16} color={theme.colors.text} />}
                    </TouchableOpacity>
                    <Text style={styles.qtyText}>{item.quantity}</Text>
                    <TouchableOpacity onPress={() => updateCartItemQuantity(item.id, item.quantity + 1)} style={styles.qtyBtn}>
                      <Plus size={16} color={theme.colors.text} />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>

          <View style={styles.footer}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>R$ {getCartTotal().toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Frete</Text>
              <Text style={styles.summaryValue}>Grátis</Text>
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>R$ {getCartTotal().toFixed(2)}</Text>
            </View>
            <CustomButton title="Finalizar compra" onPress={handleCheckout} />
          </View>
        </>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: theme.colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: theme.spacing.lg, backgroundColor: theme.colors.card, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  headerTitle: { fontSize: theme.typography.h2.fontSize, fontWeight: 'bold', color: theme.colors.text },
  itemCount: { fontSize: theme.typography.body.fontSize, color: theme.colors.textSecondary },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: theme.spacing.xl },
  emptyText: { fontSize: theme.typography.body.fontSize, color: theme.colors.textSecondary },
  listContainer: { padding: theme.spacing.md },
  cartItem: { flexDirection: 'row', backgroundColor: theme.colors.card, borderRadius: theme.borderRadius.md, padding: theme.spacing.md, marginBottom: theme.spacing.md, borderWidth: 1, borderColor: theme.colors.border },
  itemImage: { width: 80, height: 80, borderRadius: theme.borderRadius.sm, backgroundColor: theme.colors.border },
  itemDetails: { flex: 1, marginLeft: theme.spacing.md },
  itemName: { fontSize: theme.typography.body.fontSize, color: theme.colors.text, marginBottom: theme.spacing.xs },
  itemPrice: { fontSize: theme.typography.body.fontSize, fontWeight: 'bold', color: theme.colors.primaryDark, marginBottom: theme.spacing.sm },
  quantityContainer: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: theme.colors.border, borderRadius: theme.borderRadius.md, alignSelf: 'flex-start' },
  qtyBtn: { padding: 8 },
  qtyText: { fontSize: 16, fontWeight: 'bold', marginHorizontal: 12 },
  footer: { backgroundColor: theme.colors.card, padding: theme.spacing.lg, borderTopWidth: 1, borderTopColor: theme.colors.border },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: theme.spacing.sm },
  summaryLabel: { color: theme.colors.textSecondary },
  summaryValue: { color: theme.colors.text, fontWeight: 'bold' },
  totalRow: { marginTop: theme.spacing.sm, paddingTop: theme.spacing.sm, borderTopWidth: 1, borderTopColor: theme.colors.border, marginBottom: theme.spacing.md },
  totalLabel: { fontSize: 18, fontWeight: 'bold', color: theme.colors.text },
  totalValue: { fontSize: 24, fontWeight: 'bold', color: theme.colors.primaryDark },
});

export default CartScreen;

import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { useAppContext } from '../../context/AppContext';
import { theme } from '../../theme/theme';
import { ArrowLeft, Package } from 'lucide-react-native';

const OrdersScreen = ({ navigation }) => {
  const { orders } = useAppContext();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
           <ArrowLeft color={theme.colors.text} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Meus Pedidos</Text>
        <View style={{ width: 24 }} />
      </View>

      {orders.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Package size={60} color={theme.colors.border} />
          <Text style={styles.emptyText}>Você ainda não fez nenhum pedido.</Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          renderItem={({ item }) => (
            <View style={styles.orderCard}>
              <View style={styles.orderHeader}>
                <Text style={styles.orderId}>{item.id}</Text>
                <View style={styles.statusBadge}>
                  <Text style={styles.statusText}>{item.status}</Text>
                </View>
              </View>
              <Text style={styles.orderDate}>{new Date(item.date).toLocaleDateString('pt-BR')}</Text>
              
              <View style={styles.orderItems}>
                <Text style={styles.itemsText}>{item.items.length} itens</Text>
                <Text style={styles.orderTotal}>R$ {item.total.toFixed(2)}</Text>
              </View>
              
              <TouchableOpacity style={styles.trackButton}>
                <Text style={styles.trackButtonText}>Rastrear pedido</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: theme.colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: theme.spacing.md, backgroundColor: theme.colors.card, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  headerTitle: { fontSize: theme.typography.h3.fontSize, fontWeight: 'bold', color: theme.colors.text },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: theme.spacing.xl },
  emptyText: { fontSize: theme.typography.body.fontSize, color: theme.colors.textSecondary, marginTop: theme.spacing.md },
  listContainer: { padding: theme.spacing.md },
  orderCard: { backgroundColor: theme.colors.card, borderRadius: theme.borderRadius.md, padding: theme.spacing.md, marginBottom: theme.spacing.md, borderWidth: 1, borderColor: theme.colors.border },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  orderId: { fontSize: 16, fontWeight: 'bold', color: theme.colors.text },
  statusBadge: { backgroundColor: '#E8F5E9', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  statusText: { color: theme.colors.success, fontSize: 12, fontWeight: 'bold' },
  orderDate: { fontSize: 14, color: theme.colors.textSecondary, marginBottom: theme.spacing.md },
  orderItems: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacing.md, paddingVertical: theme.spacing.sm, borderTopWidth: 1, borderBottomWidth: 1, borderColor: theme.colors.border },
  itemsText: { fontSize: 14, color: theme.colors.text },
  orderTotal: { fontSize: 16, fontWeight: 'bold', color: theme.colors.primaryDark },
  trackButton: { alignSelf: 'flex-start' },
  trackButtonText: { color: theme.colors.primaryDark, fontWeight: 'bold' },
});

export default OrdersScreen;

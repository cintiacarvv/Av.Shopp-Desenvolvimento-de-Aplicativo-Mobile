import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, Image, TouchableOpacity } from 'react-native';
import { useAppContext } from '../../context/AppContext';
import { theme } from '../../theme/theme';
import { Trash2 } from 'lucide-react-native';

const FavoritesScreen = ({ navigation }) => {
  const { favorites, toggleFavorite } = useAppContext();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Favoritos ({favorites.length})</Text>
      </View>

      {favorites.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Nenhum produto favoritado.</Text>
        </View>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContainer}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={styles.card} 
              onPress={() => navigation.navigate('ProductDetails', { product: item })}
            >
              <Image source={{ uri: item.image }} style={styles.cardImage} />
              <View style={styles.cardInfo}>
                <Text style={styles.cardTitle} numberOfLines={2}>{item.name}</Text>
                <Text style={styles.cardPrice}>R$ {item.price.toFixed(2)}</Text>
              </View>
              <TouchableOpacity onPress={() => toggleFavorite(item)} style={styles.removeButton}>
                <Trash2 size={20} color={theme.colors.error} />
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: theme.colors.background },
  header: { padding: theme.spacing.lg, backgroundColor: theme.colors.card, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  headerTitle: { fontSize: theme.typography.h2.fontSize, fontWeight: 'bold', color: theme.colors.text },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: theme.typography.body.fontSize, color: theme.colors.textSecondary },
  listContainer: { padding: theme.spacing.md },
  card: { flexDirection: 'row', backgroundColor: theme.colors.card, borderRadius: theme.borderRadius.md, marginBottom: theme.spacing.md, padding: theme.spacing.md, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.border },
  cardImage: { width: 60, height: 60, borderRadius: theme.borderRadius.sm, backgroundColor: theme.colors.border },
  cardInfo: { flex: 1, marginLeft: theme.spacing.md },
  cardTitle: { fontSize: theme.typography.body.fontSize, color: theme.colors.text, marginBottom: 4 },
  cardPrice: { fontSize: theme.typography.body.fontSize, fontWeight: 'bold', color: theme.colors.primaryDark },
  removeButton: { padding: 8 },
});

export default FavoritesScreen;

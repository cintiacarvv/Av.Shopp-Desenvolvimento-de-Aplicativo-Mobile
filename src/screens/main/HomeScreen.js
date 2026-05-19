import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, Image, TouchableOpacity, TextInput } from 'react-native';
import { useAppContext } from '../../context/AppContext';
import { theme } from '../../theme/theme';
import { Search, Star } from 'lucide-react-native';

const ProductCard = ({ product, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={() => onPress(product)}>
    <Image source={{ uri: product.image }} style={styles.cardImage} />
    <View style={styles.cardInfo}>
      <Text style={styles.cardTitle} numberOfLines={2}>{product.name}</Text>
      <View style={styles.ratingContainer}>
        {[1, 2, 3, 4, 5].map((star) => (
          <Star 
            key={star} 
            size={12} 
            color={star <= Math.floor(product.rating) ? '#F1C40F' : theme.colors.border} 
            fill={star <= Math.floor(product.rating) ? '#F1C40F' : 'transparent'} 
          />
        ))}
        <Text style={styles.reviewCount}>({product.reviews})</Text>
      </View>
      <Text style={styles.cardPrice}>R$ {product.price.toFixed(2)}</Text>
    </View>
  </TouchableOpacity>
);

const HomeScreen = ({ navigation }) => {
  const { products } = useAppContext();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.appName}>CintiaFashion</Text>
          <View style={styles.authorBadge}>
            <Text style={styles.authorText}>Cintia Carvalho de Souza</Text>
          </View>
        </View>
        
        <View style={styles.searchContainer}>
          <Search size={20} color={theme.colors.textSecondary} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar produtos..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => (
          <View style={styles.listHeader}>
            <Text style={styles.sectionTitle}>Em destaque</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <ProductCard 
            product={item} 
            onPress={(product) => navigation.navigate('ProductDetails', { product })} 
          />
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: theme.colors.background },
  header: { padding: theme.spacing.lg, backgroundColor: theme.colors.card, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacing.md },
  appName: { fontSize: theme.typography.h2.fontSize, fontWeight: 'bold', color: theme.colors.text },
  authorBadge: { backgroundColor: theme.colors.primary, paddingHorizontal: 8, paddingVertical: 4, borderRadius: theme.borderRadius.sm },
  authorText: { fontSize: 10, fontWeight: 'bold', color: theme.colors.text },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.background, borderRadius: theme.borderRadius.md, paddingHorizontal: theme.spacing.sm, borderWidth: 1, borderColor: theme.colors.border },
  searchIcon: { marginRight: theme.spacing.sm },
  searchInput: { flex: 1, height: 40, color: theme.colors.text },
  listContainer: { padding: theme.spacing.md },
  listHeader: { marginBottom: theme.spacing.md },
  sectionTitle: { fontSize: theme.typography.h3.fontSize, fontWeight: 'bold', color: theme.colors.text },
  row: { justifyContent: 'space-between' },
  card: { width: '48%', backgroundColor: theme.colors.card, borderRadius: theme.borderRadius.md, marginBottom: theme.spacing.md, overflow: 'hidden', borderWidth: 1, borderColor: theme.colors.border },
  cardImage: { width: '100%', height: 150, backgroundColor: theme.colors.border },
  cardInfo: { padding: theme.spacing.sm },
  cardTitle: { fontSize: theme.typography.bodySmall.fontSize, color: theme.colors.text, marginBottom: theme.spacing.xs, height: 40 },
  ratingContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: theme.spacing.xs },
  reviewCount: { fontSize: 10, color: theme.colors.textSecondary, marginLeft: 4 },
  cardPrice: { fontSize: theme.typography.body.fontSize, fontWeight: 'bold', color: theme.colors.primaryDark },
});

export default HomeScreen;

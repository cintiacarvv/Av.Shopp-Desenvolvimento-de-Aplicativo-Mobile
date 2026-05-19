import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { useAppContext } from '../../context/AppContext';
import { CustomButton } from '../../components/UI';
import { theme } from '../../theme/theme';
import { ArrowLeft, Heart, Star, Minus, Plus } from 'lucide-react-native';

const ProductDetailsScreen = ({ route, navigation }) => {
  const { product } = route.params;
  const { addToCart, toggleFavorite, favorites } = useAppContext();
  const [quantity, setQuantity] = useState(1);
  
  const isFavorite = favorites.some(p => p.id === product.id);

  const handleAddToCart = async () => {
    await addToCart(product, quantity);
    Alert.alert('Sucesso', 'Produto adicionado ao carrinho!');
    navigation.goBack();
  };

  const handleFavorite = async () => {
    await toggleFavorite(product);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
            <ArrowLeft color={theme.colors.text} size={24} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleFavorite} style={styles.iconButton}>
            <Heart 
              color={isFavorite ? theme.colors.error : theme.colors.textSecondary} 
              fill={isFavorite ? theme.colors.error : 'transparent'} 
              size={24} 
            />
          </TouchableOpacity>
        </View>

        <Image source={{ uri: product.image }} style={styles.image} />

        <View style={styles.detailsContainer}>
          <Text style={styles.title}>{product.name}</Text>
          
          <View style={styles.ratingContainer}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Star 
                key={star} 
                size={16} 
                color={star <= Math.floor(product.rating) ? '#F1C40F' : theme.colors.border} 
                fill={star <= Math.floor(product.rating) ? '#F1C40F' : 'transparent'} 
              />
            ))}
            <Text style={styles.reviewCount}>{product.rating} ({product.reviews} avaliações)</Text>
          </View>

          <Text style={styles.price}>R$ {product.price.toFixed(2)}</Text>
          <Text style={styles.description}>{product.description}</Text>

          <View style={styles.quantityContainer}>
            <Text style={styles.quantityLabel}>Quantidade</Text>
            <View style={styles.quantityControls}>
              <TouchableOpacity onPress={() => setQuantity(Math.max(1, quantity - 1))} style={styles.qtyBtn}>
                <Minus size={16} color={theme.colors.text} />
              </TouchableOpacity>
              <Text style={styles.qtyText}>{quantity}</Text>
              <TouchableOpacity onPress={() => setQuantity(quantity + 1)} style={styles.qtyBtn}>
                <Plus size={16} color={theme.colors.text} />
              </TouchableOpacity>
            </View>
          </View>

          <CustomButton 
            title="Comprar / Adicionar ao Carrinho" 
            onPress={handleAddToCart} 
            style={styles.buyButton} 
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: theme.colors.background },
  container: { flexGrow: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: theme.spacing.md, position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 },
  iconButton: { backgroundColor: 'rgba(255,255,255,0.8)', padding: 8, borderRadius: 20 },
  image: { width: '100%', height: 350, backgroundColor: theme.colors.border },
  detailsContainer: { padding: theme.spacing.lg, backgroundColor: theme.colors.card, borderTopLeftRadius: 24, borderTopRightRadius: 24, marginTop: -24, flex: 1 },
  title: { fontSize: theme.typography.h2.fontSize, fontWeight: 'bold', color: theme.colors.text, marginBottom: theme.spacing.sm },
  ratingContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: theme.spacing.md },
  reviewCount: { fontSize: theme.typography.bodySmall.fontSize, color: theme.colors.textSecondary, marginLeft: 8 },
  price: { fontSize: 28, fontWeight: 'bold', color: theme.colors.primaryDark, marginBottom: theme.spacing.md },
  description: { fontSize: theme.typography.body.fontSize, color: theme.colors.textSecondary, lineHeight: 24, marginBottom: theme.spacing.xl },
  quantityContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacing.xl },
  quantityLabel: { fontSize: theme.typography.body.fontSize, fontWeight: 'bold', color: theme.colors.text },
  quantityControls: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: theme.colors.border, borderRadius: theme.borderRadius.md },
  qtyBtn: { padding: 12 },
  qtyText: { fontSize: 18, fontWeight: 'bold', marginHorizontal: 16 },
  buyButton: { marginTop: 'auto' }
});

export default ProductDetailsScreen;

import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const AppContext = createContext();

const initialProducts = [
  { id: 1, name: 'Camiseta Básica Branca', price: 49.90, description: 'Camiseta 100% algodão super confortável.', image: 'https://via.placeholder.com/300/F7DC6F/ffffff?text=Camiseta+Branca', category: 'Camisetas', rating: 4.5, reviews: 120 },
  { id: 2, name: 'Calça Jeans Skinny', price: 159.90, description: 'Calça jeans com elastano.', image: 'https://via.placeholder.com/300/F7DC6F/ffffff?text=Calca+Jeans', category: 'Calças', rating: 4.8, reviews: 85 },
  { id: 3, name: 'Jaqueta de Couro', price: 349.90, description: 'Jaqueta sintética estilo motoqueiro.', image: 'https://via.placeholder.com/300/F7DC6F/ffffff?text=Jaqueta', category: 'Casacos', rating: 4.9, reviews: 42 },
  { id: 4, name: 'Tênis Casual Branco', price: 199.90, description: 'Tênis perfeito para o dia a dia.', image: 'https://via.placeholder.com/300/F7DC6F/ffffff?text=Tenis', category: 'Calçados', rating: 4.7, reviews: 210 },
  { id: 5, name: 'Vestido Estampado Floral', price: 129.90, description: 'Vestido leve para o verão.', image: 'https://via.placeholder.com/300/F7DC6F/ffffff?text=Vestido', category: 'Vestidos', rating: 4.6, reviews: 93 },
  { id: 6, name: 'Camisa Social Azul', price: 119.90, description: 'Camisa manga longa slim fit.', image: 'https://via.placeholder.com/300/F7DC6F/ffffff?text=Camisa', category: 'Camisas', rating: 4.4, reviews: 50 },
  { id: 7, name: 'Short Jeans Cintura Alta', price: 89.90, description: 'Shorts confortável e estiloso.', image: 'https://via.placeholder.com/300/F7DC6F/ffffff?text=Short', category: 'Bermudas', rating: 4.7, reviews: 77 },
  { id: 8, name: 'Moletom com Capuz', price: 149.90, description: 'Moletom quentinho e macio.', image: 'https://via.placeholder.com/300/F7DC6F/ffffff?text=Moletom', category: 'Casacos', rating: 4.8, reviews: 150 },
  { id: 9, name: 'Saia Midi Plissada', price: 109.90, description: 'Saia elegante para ocasiões especiais.', image: 'https://via.placeholder.com/300/F7DC6F/ffffff?text=Saia', category: 'Saias', rating: 4.5, reviews: 34 },
  { id: 10, name: 'Blazer Preto Alfaiataria', price: 259.90, description: 'Blazer clássico para o trabalho.', image: 'https://via.placeholder.com/300/F7DC6F/ffffff?text=Blazer', category: 'Casacos', rating: 4.9, reviews: 60 },
  { id: 11, name: 'Polo Piquet Marinho', price: 79.90, description: 'Camisa polo básica.', image: 'https://via.placeholder.com/300/F7DC6F/ffffff?text=Polo', category: 'Camisas', rating: 4.3, reviews: 110 },
  { id: 12, name: 'Calça Jogger Moletinho', price: 99.90, description: 'Calça confortável para esporte ou casa.', image: 'https://via.placeholder.com/300/F7DC6F/ffffff?text=Jogger', category: 'Calças', rating: 4.6, reviews: 88 },
  { id: 13, name: 'Bolsa Tiracolo Pequena', price: 139.90, description: 'Bolsa prática e moderna.', image: 'https://via.placeholder.com/300/F7DC6F/ffffff?text=Bolsa', category: 'Acessórios', rating: 4.7, reviews: 45 },
  { id: 14, name: 'Óculos de Sol Vintage', price: 89.90, description: 'Proteção UV com estilo.', image: 'https://via.placeholder.com/300/F7DC6F/ffffff?text=Oculos', category: 'Acessórios', rating: 4.8, reviews: 130 },
  { id: 15, name: 'Bota Coturno Preta', price: 229.90, description: 'Coturno resistente e estiloso.', image: 'https://via.placeholder.com/300/F7DC6F/ffffff?text=Bota', category: 'Calçados', rating: 4.9, reviews: 200 },
  { id: 16, name: 'Meia Cano Alto Divertida', price: 29.90, description: 'Par de meias com estampa.', image: 'https://via.placeholder.com/300/F7DC6F/ffffff?text=Meias', category: 'Acessórios', rating: 4.8, reviews: 300 },
  { id: 17, name: 'Cinto de Couro Fino', price: 59.90, description: 'Cinto elegante para complementar o look.', image: 'https://via.placeholder.com/300/F7DC6F/ffffff?text=Cinto', category: 'Acessórios', rating: 4.5, reviews: 40 },
  { id: 18, name: 'Chapéu Bucket Hat', price: 49.90, description: 'Chapéu tendência do momento.', image: 'https://via.placeholder.com/300/F7DC6F/ffffff?text=Bucket', category: 'Acessórios', rating: 4.4, reviews: 25 },
  { id: 19, name: 'Regata Esportiva Dry', price: 39.90, description: 'Regata para academia.', image: 'https://via.placeholder.com/300/F7DC6F/ffffff?text=Regata', category: 'Camisetas', rating: 4.7, reviews: 95 },
  { id: 20, name: 'Top Cropped Canelado', price: 34.90, description: 'Top básico e versátil.', image: 'https://via.placeholder.com/300/F7DC6F/ffffff?text=Cropped', category: 'Camisetas', rating: 4.6, reviews: 150 },
];

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [gamification, setGamification] = useState({ points: 0, level: 'Iniciante' });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const storedUser = await AsyncStorage.getItem('@user');
      const storedCart = await AsyncStorage.getItem('@cart');
      const storedOrders = await AsyncStorage.getItem('@orders');
      const storedFavs = await AsyncStorage.getItem('@favorites');
      const storedGamification = await AsyncStorage.getItem('@gamification');

      if (storedUser) setUser(JSON.parse(storedUser));
      if (storedCart) setCart(JSON.parse(storedCart));
      if (storedOrders) setOrders(JSON.parse(storedOrders));
      if (storedFavs) setFavorites(JSON.parse(storedFavs));
      if (storedGamification) setGamification(JSON.parse(storedGamification));
    } catch (e) {
      console.error('Failed to load data', e);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (username, password) => {
    try {
      const response = await axios.post('https://dummyjson.com/auth/login', {
        username,
        password,
      });
      const userData = {
        ...response.data,
        fullName: 'Cintia Carvalho de Souza', // Para o projeto, forçamos o nome exigido
      };
      setUser(userData);
      await AsyncStorage.setItem('@user', JSON.stringify(userData));
      return { success: true };
    } catch (error) {
      return { success: false, message: 'Usuário ou senha inválidos.' };
    }
  };

  const register = async (userData) => {
    // Simulando registro já que DummyJSON não suporta criação real persistida
    setUser(userData);
    await AsyncStorage.setItem('@user', JSON.stringify(userData));
    return { success: true };
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem('@user');
  };

  const addToCart = async (product, quantity = 1) => {
    const existingItem = cart.find(item => item.id === product.id);
    let newCart;
    if (existingItem) {
      newCart = cart.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
      );
    } else {
      newCart = [...cart, { ...product, quantity }];
    }
    setCart(newCart);
    await AsyncStorage.setItem('@cart', JSON.stringify(newCart));
  };

  const updateCartItemQuantity = async (productId, quantity) => {
    let newCart;
    if (quantity <= 0) {
      newCart = cart.filter(item => item.id !== productId);
    } else {
      newCart = cart.map(item => item.id === productId ? { ...item, quantity } : item);
    }
    setCart(newCart);
    await AsyncStorage.setItem('@cart', JSON.stringify(newCart));
  };

  const clearCart = async () => {
    setCart([]);
    await AsyncStorage.removeItem('@cart');
  };

  const checkout = async (address, payment) => {
    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const newOrder = {
      id: 'PED-' + Math.floor(Math.random() * 100000),
      date: new Date().toISOString(),
      items: cart,
      total,
      address,
      payment,
      status: 'Aprovado'
    };
    
    const newOrders = [newOrder, ...orders];
    setOrders(newOrders);
    await AsyncStorage.setItem('@orders', JSON.stringify(newOrders));
    
    // Gamification
    const pointsEarned = Math.floor(total / 10); // 1 ponto a cada R$ 10
    addPoints(pointsEarned);
    
    await clearCart();
    return newOrder;
  };

  const toggleFavorite = async (product) => {
    const isFav = favorites.find(p => p.id === product.id);
    let newFavs;
    if (isFav) {
      newFavs = favorites.filter(p => p.id !== product.id);
    } else {
      newFavs = [...favorites, product];
    }
    setFavorites(newFavs);
    await AsyncStorage.setItem('@favorites', JSON.stringify(newFavs));
  };

  const addPoints = async (points) => {
    const newTotal = gamification.points + points;
    let newLevel = 'Iniciante';
    if (newTotal > 500) newLevel = 'Ouro';
    else if (newTotal > 200) newLevel = 'Prata';
    else if (newTotal > 50) newLevel = 'Bronze';

    const newGamification = { points: newTotal, level: newLevel };
    setGamification(newGamification);
    await AsyncStorage.setItem('@gamification', JSON.stringify(newGamification));
  };

  const getCartTotal = () => {
    return cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  };

  const getCartCount = () => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        products,
        cart,
        addToCart,
        updateCartItemQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
        orders,
        checkout,
        favorites,
        toggleFavorite,
        gamification,
        addPoints
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);

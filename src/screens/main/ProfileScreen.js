import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { useAppContext } from '../../context/AppContext';
import { CustomButton } from '../../components/UI';
import { theme } from '../../theme/theme';
import { Package, Heart, Award, Settings, LogOut, ChevronRight, User as UserIcon } from 'lucide-react-native';

const ProfileScreen = ({ navigation }) => {
  const { user, logout, gamification } = useAppContext();

  const menuItems = [
    { title: 'Meus pedidos', icon: Package, screen: 'Orders' },
    { title: 'Favoritos', icon: Heart, screen: 'FavoritesTab' },
    { title: 'Gamificação & Recompensas', icon: Award, screen: 'Gamification' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Perfil</Text>
        </View>

        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <UserIcon size={40} color={theme.colors.white} />
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user?.fullName || user?.firstName + ' ' + user?.lastName || 'Cintia Carvalho'}</Text>
            <Text style={styles.userEmail}>{user?.email || 'cintia@email.com'}</Text>
            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>Nível {gamification.level}</Text>
              <Text style={styles.pointsText}> • {gamification.points} pts</Text>
            </View>
          </View>
        </View>

        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.menuItem} 
              onPress={() => navigation.navigate(item.screen)}
            >
              <View style={styles.menuItemLeft}>
                <item.icon size={24} color={theme.colors.textSecondary} />
                <Text style={styles.menuItemText}>{item.title}</Text>
              </View>
              <ChevronRight size={20} color={theme.colors.border} />
            </TouchableOpacity>
          ))}
        </View>

        <CustomButton 
          title="Sair" 
          variant="outline" 
          onPress={logout} 
          style={styles.logoutButton} 
          textStyle={{ color: theme.colors.error }} 
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: theme.colors.background },
  container: { flexGrow: 1 },
  header: { padding: theme.spacing.lg, backgroundColor: theme.colors.card, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  headerTitle: { fontSize: theme.typography.h2.fontSize, fontWeight: 'bold', color: theme.colors.text },
  profileCard: { flexDirection: 'row', padding: theme.spacing.lg, backgroundColor: theme.colors.primaryDark, margin: theme.spacing.md, borderRadius: theme.borderRadius.lg, alignItems: 'center' },
  avatarContainer: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.3)', alignItems: 'center', justifyContent: 'center' },
  userInfo: { marginLeft: theme.spacing.md, flex: 1 },
  userName: { fontSize: theme.typography.h3.fontSize, fontWeight: 'bold', color: theme.colors.white, marginBottom: 4 },
  userEmail: { fontSize: theme.typography.body.fontSize, color: 'rgba(255,255,255,0.8)', marginBottom: 8 },
  levelBadge: { flexDirection: 'row', backgroundColor: 'rgba(0,0,0,0.2)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, alignSelf: 'flex-start' },
  levelText: { color: theme.colors.white, fontWeight: 'bold', fontSize: 12 },
  pointsText: { color: theme.colors.white, fontSize: 12 },
  menuContainer: { backgroundColor: theme.colors.card, marginTop: theme.spacing.md, borderTopWidth: 1, borderBottomWidth: 1, borderColor: theme.colors.border },
  menuItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: theme.spacing.lg, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  menuItemLeft: { flexDirection: 'row', alignItems: 'center' },
  menuItemText: { marginLeft: theme.spacing.md, fontSize: theme.typography.body.fontSize, color: theme.colors.text },
  logoutButton: { margin: theme.spacing.xl, borderColor: theme.colors.error },
});

export default ProfileScreen;

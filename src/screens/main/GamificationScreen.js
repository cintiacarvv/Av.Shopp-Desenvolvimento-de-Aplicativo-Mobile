import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { useAppContext } from '../../context/AppContext';
import { CustomButton } from '../../components/UI';
import { theme } from '../../theme/theme';
import { ArrowLeft, Award, Star, Gift } from 'lucide-react-native';

const GamificationScreen = ({ navigation }) => {
  const { gamification } = useAppContext();

  const getLevelColor = () => {
    switch(gamification.level) {
      case 'Bronze': return theme.colors.levelBronze;
      case 'Prata': return theme.colors.levelSilver;
      case 'Ouro': return theme.colors.levelGold;
      default: return theme.colors.primaryDark;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
             <ArrowLeft color={theme.colors.text} size={24} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Recompensas</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={[styles.levelCard, { backgroundColor: getLevelColor() }]}>
          <Award size={48} color={theme.colors.white} style={styles.levelIcon} />
          <Text style={styles.levelTitle}>Nível {gamification.level}</Text>
          <Text style={styles.pointsText}>{gamification.points} pontos acumulados</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Como ganhar pontos?</Text>
          
          <View style={styles.challengeCard}>
            <View style={styles.challengeIcon}><Package size={24} color={theme.colors.primaryDark} /></View>
            <View style={styles.challengeInfo}>
              <Text style={styles.challengeTitle}>Compre produtos</Text>
              <Text style={styles.challengeDesc}>Ganhe 1 ponto a cada R$ 10 em compras</Text>
            </View>
          </View>

          <View style={styles.challengeCard}>
            <View style={styles.challengeIcon}><Star size={24} color={theme.colors.primaryDark} /></View>
            <View style={styles.challengeInfo}>
              <Text style={styles.challengeTitle}>Avalie produtos</Text>
              <Text style={styles.challengeDesc}>Ganhe 50 pontos por avaliação com foto</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Resgatar Pontos</Text>
          
          <View style={styles.rewardCard}>
            <View style={styles.rewardInfo}>
              <Text style={styles.rewardTitle}>Cupom de R$ 10</Text>
              <Text style={styles.rewardPoints}>200 pts</Text>
            </View>
            <CustomButton title="Resgatar" style={styles.rewardButton} disabled={gamification.points < 200} />
          </View>

          <View style={styles.rewardCard}>
            <View style={styles.rewardInfo}>
              <Text style={styles.rewardTitle}>Frete Grátis</Text>
              <Text style={styles.rewardPoints}>500 pts</Text>
            </View>
            <CustomButton title="Resgatar" style={styles.rewardButton} disabled={gamification.points < 500} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Fix missing import
import { Package } from 'lucide-react-native';

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: theme.colors.background },
  container: { flexGrow: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: theme.spacing.md, backgroundColor: theme.colors.card, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  headerTitle: { fontSize: theme.typography.h3.fontSize, fontWeight: 'bold', color: theme.colors.text },
  levelCard: { margin: theme.spacing.lg, padding: theme.spacing.xl, borderRadius: theme.borderRadius.lg, alignItems: 'center', elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4 },
  levelIcon: { marginBottom: theme.spacing.sm },
  levelTitle: { fontSize: 28, fontWeight: 'bold', color: theme.colors.white, marginBottom: 4 },
  pointsText: { fontSize: 16, color: 'rgba(255,255,255,0.9)' },
  section: { paddingHorizontal: theme.spacing.lg, marginBottom: theme.spacing.xl },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: theme.colors.text, marginBottom: theme.spacing.md },
  challengeCard: { flexDirection: 'row', backgroundColor: theme.colors.card, padding: theme.spacing.md, borderRadius: theme.borderRadius.md, marginBottom: theme.spacing.md, borderWidth: 1, borderColor: theme.colors.border, alignItems: 'center' },
  challengeIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: theme.colors.background, alignItems: 'center', justifyContent: 'center', marginRight: theme.spacing.md },
  challengeInfo: { flex: 1 },
  challengeTitle: { fontSize: 16, fontWeight: 'bold', color: theme.colors.text, marginBottom: 2 },
  challengeDesc: { fontSize: 14, color: theme.colors.textSecondary },
  rewardCard: { flexDirection: 'row', backgroundColor: theme.colors.card, padding: theme.spacing.md, borderRadius: theme.borderRadius.md, marginBottom: theme.spacing.md, borderWidth: 1, borderColor: theme.colors.border, alignItems: 'center', justifyContent: 'space-between' },
  rewardInfo: { flex: 1 },
  rewardTitle: { fontSize: 16, fontWeight: 'bold', color: theme.colors.text, marginBottom: 4 },
  rewardPoints: { fontSize: 14, color: theme.colors.primaryDark, fontWeight: 'bold' },
  rewardButton: { paddingVertical: 8, paddingHorizontal: 16, margin: 0, width: 'auto', marginBottom: 0 },
});

export default GamificationScreen;

import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from '@/constants/colors';
import { Quote, Plus, Search, Send } from 'lucide-react-native';

export default function QuotesScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <LinearGradient
        colors={Colors.gradients.background}
        style={styles.gradientBackground}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerContent}>
              <Text style={styles.title}>Quotes</Text>
              <Text style={styles.subtitle}>Create and manage service quotes</Text>
            </View>
          </View>

          {/* Coming Soon */}
          <View style={styles.comingSoon}>
            <LinearGradient
              colors={Colors.gradients.secondary}
              style={styles.comingSoonIcon}
            >
              <Quote color="white" size={48} />
            </LinearGradient>
            <Text style={styles.comingSoonTitle}>Quote Management</Text>
            <Text style={styles.comingSoonSubtitle}>
              Professional quote creation, email delivery, and conversion tracking coming soon!
            </Text>
          </View>

          {/* Quick Actions */}
          <View style={styles.quickActions}>
            <View style={styles.actionCard}>
              <Plus color={Colors.primary} size={24} />
              <Text style={styles.actionTitle}>Create Quote</Text>
              <Text style={styles.actionSubtitle}>For new customers</Text>
            </View>

            <View style={styles.actionCard}>
              <Search color={Colors.secondary} size={24} />
              <Text style={styles.actionTitle}>Search</Text>
              <Text style={styles.actionSubtitle}>Find quotes</Text>
            </View>

            <View style={styles.actionCard}>
              <Send color={Colors.accent} size={24} />
              <Text style={styles.actionTitle}>Send</Text>
              <Text style={styles.actionSubtitle}>Email to clients</Text>
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  gradientBackground: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 24,
  },
  headerContent: {
    backgroundColor: Colors.light.card,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.light.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.light.textSecondary,
  },
  comingSoon: {
    alignItems: 'center',
    paddingVertical: 60,
    marginHorizontal: 20,
  },
  comingSoonIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  comingSoonTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.light.text,
    marginBottom: 12,
    textAlign: 'center',
  },
  comingSoonSubtitle: {
    fontSize: 16,
    color: Colors.light.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  quickActions: {
    marginHorizontal: 20,
    marginTop: 24,
  },
  actionCard: {
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.light.border,
    alignItems: 'center',
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.text,
    marginTop: 12,
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
});
import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from '@/constants/colors';
import { FileText, Plus, Search, Filter } from 'lucide-react-native';

export default function InvoicesScreen() {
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
              <Text style={styles.title}>Invoices</Text>
              <Text style={styles.subtitle}>Manage your billing and payments</Text>
            </View>
          </View>

          {/* Coming Soon */}
          <View style={styles.comingSoon}>
            <LinearGradient
              colors={Colors.gradients.primary}
              style={styles.comingSoonIcon}
            >
              <FileText color="white" size={48} />
            </LinearGradient>
            <Text style={styles.comingSoonTitle}>Invoice Management</Text>
            <Text style={styles.comingSoonSubtitle}>
              Professional invoice creation, payment tracking, and financial reporting coming soon!
            </Text>
          </View>

          {/* Quick Actions */}
          <View style={styles.quickActions}>
            <View style={styles.actionCard}>
              <Plus color={Colors.primary} size={24} />
              <Text style={styles.actionTitle}>Create Invoice</Text>
              <Text style={styles.actionSubtitle}>From completed jobs</Text>
            </View>

            <View style={styles.actionCard}>
              <Search color={Colors.secondary} size={24} />
              <Text style={styles.actionTitle}>Search</Text>
              <Text style={styles.actionSubtitle}>Find invoices</Text>
            </View>

            <View style={styles.actionCard}>
              <Filter color={Colors.accent} size={24} />
              <Text style={styles.actionTitle}>Filter</Text>
              <Text style={styles.actionSubtitle}>By status & date</Text>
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
import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from '@/constants/colors';
import { FileText, Quote, Plus, Search, Send, DollarSign, TrendingUp } from 'lucide-react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function BusinessScreen() {
  const [activeTab, setActiveTab] = useState<'invoices' | 'quotes'>('invoices');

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
              <Text style={styles.title}>Business Management</Text>
              <Text style={styles.subtitle}>Invoices, quotes & financial tools</Text>
            </View>
          </View>

          {/* Tab Switcher */}
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'invoices' && styles.activeTab]}
              onPress={() => setActiveTab('invoices')}
            >
              <FileText color={activeTab === 'invoices' ? 'white' : Colors.light.text} size={20} />
              <Text style={[styles.tabText, activeTab === 'invoices' && styles.activeTabText]}>
                Invoices
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.tab, activeTab === 'quotes' && styles.activeTab]}
              onPress={() => setActiveTab('quotes')}
            >
              <Quote color={activeTab === 'quotes' ? 'white' : Colors.light.text} size={20} />
              <Text style={[styles.tabText, activeTab === 'quotes' && styles.activeTabText]}>
                Quotes
              </Text>
            </TouchableOpacity>
          </View>

          {/* Stats Cards */}
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <LinearGradient
                colors={Colors.gradients.primary}
                style={styles.statIcon}
              >
                <DollarSign color="white" size={24} />
              </LinearGradient>
              <View style={styles.statContent}>
                <Text style={styles.statValue}>$12,450</Text>
                <Text style={styles.statLabel}>Outstanding</Text>
              </View>
            </View>

            <View style={styles.statCard}>
              <LinearGradient
                colors={Colors.gradients.success}
                style={styles.statIcon}
              >
                <TrendingUp color="white" size={24} />
              </LinearGradient>
              <View style={styles.statContent}>
                <Text style={styles.statValue}>$8,320</Text>
                <Text style={styles.statLabel}>This Month</Text>
              </View>
            </View>
          </View>

          {/* Content based on active tab */}
          {activeTab === 'invoices' ? (
            <View style={styles.contentSection}>
              <Text style={styles.sectionTitle}>Recent Invoices</Text>

              <View style={styles.emptyState}>
                <LinearGradient
                  colors={Colors.gradients.primary}
                  style={styles.emptyIcon}
                >
                  <FileText color="white" size={48} />
                </LinearGradient>
                <Text style={styles.emptyTitle}>Invoice Management</Text>
                <Text style={styles.emptySubtitle}>
                  Create professional invoices, track payments, and manage your billing workflow.
                </Text>
              </View>

              <View style={styles.quickActions}>
                <TouchableOpacity style={styles.actionCard}>
                  <Plus color={Colors.primary} size={24} />
                  <Text style={styles.actionTitle}>Create Invoice</Text>
                  <Text style={styles.actionSubtitle}>From completed jobs</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionCard}>
                  <Search color={Colors.secondary} size={24} />
                  <Text style={styles.actionTitle}>Search</Text>
                  <Text style={styles.actionSubtitle}>Find invoices</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View style={styles.contentSection}>
              <Text style={styles.sectionTitle}>Active Quotes</Text>

              <View style={styles.emptyState}>
                <LinearGradient
                  colors={Colors.gradients.secondary}
                  style={styles.emptyIcon}
                >
                  <Quote color="white" size={48} />
                </LinearGradient>
                <Text style={styles.emptyTitle}>Quote Management</Text>
                <Text style={styles.emptySubtitle}>
                  Generate professional quotes, send via email, and convert to invoices seamlessly.
                </Text>
              </View>

              <View style={styles.quickActions}>
                <TouchableOpacity style={styles.actionCard}>
                  <Plus color={Colors.primary} size={24} />
                  <Text style={styles.actionTitle}>Create Quote</Text>
                  <Text style={styles.actionSubtitle}>For new customers</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionCard}>
                  <Send color={Colors.accent} size={24} />
                  <Text style={styles.actionTitle}>Send</Text>
                  <Text style={styles.actionSubtitle}>Email to clients</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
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
  tabContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 24,
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 4,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  activeTab: {
    backgroundColor: Colors.primary,
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.text,
  },
  activeTabText: {
    color: 'white',
  },
  statsContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  statContent: {
    flex: 1,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.light.text,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  contentSection: {
    marginHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.light.text,
    marginBottom: 16,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    marginBottom: 24,
  },
  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.light.text,
    marginBottom: 12,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: Colors.light.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionCard: {
    flex: 1,
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.text,
    marginTop: 12,
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 12,
    color: Colors.light.textSecondary,
  },
});
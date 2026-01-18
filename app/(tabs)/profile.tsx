import React, { useRef, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Animated, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '@/contexts/AppContext';
import { Bell, Settings, HelpCircle, LogOut, Star, Clock, DollarSign, TrendingUp, Wrench, Edit, Shield, CreditCard } from 'lucide-react-native';
import Colors from '@/constants/colors';
import { useRouter } from 'expo-router';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function ProfileScreen() {
  const router = useRouter();
  const { jobs, customers } = useApp();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const completedJobs = jobs.filter(job => job.status === 'completed');
  const totalRevenue = completedJobs.reduce((sum, job) => sum + job.price, 0);
  const averageJobValue = completedJobs.length > 0 ? totalRevenue / completedJobs.length : 0;
  const activeJobs = jobs.filter(j => j.status === 'scheduled' || j.status === 'in-progress').length;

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
          {/* Hero Header */}
          <Animated.View
            style={[
              styles.heroSection,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <LinearGradient
              colors={Colors.gradients.primary}
              style={styles.heroGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.heroContent}>
                <View style={styles.profileSection}>
                  <View style={styles.avatarContainer}>
                    <LinearGradient
                      colors={['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.1)']}
                      style={styles.avatarGradient}
                    >
                      <Text style={styles.profileAvatarText}>BP</Text>
                    </LinearGradient>
                    <TouchableOpacity style={styles.editButton}>
                      <Edit color="white" size={16} />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.profileInfo}>
                    <Text style={styles.profileName}>Brenda Parker</Text>
                    <Text style={styles.profileTitle}>Business Owner</Text>
                    <Text style={styles.profileEmail}>brenda@cleanifypro.com</Text>
                  </View>
                </View>

                <View style={styles.businessCard}>
                  <Text style={styles.businessName}>Brenda's Sparkling Clean</Text>
                  <View style={styles.businessStats}>
                    <View style={styles.businessStat}>
                      <Text style={styles.businessStatValue}>{customers.length}</Text>
                      <Text style={styles.businessStatLabel}>Customers</Text>
                    </View>
                    <View style={styles.businessStat}>
                      <Text style={styles.businessStatValue}>{activeJobs}</Text>
                      <Text style={styles.businessStatLabel}>Active Jobs</Text>
                    </View>
                    <View style={styles.businessStat}>
                      <Text style={styles.businessStatValue}>4.9</Text>
                      <Text style={styles.businessStatLabel}>Rating</Text>
                    </View>
                  </View>
                </View>
              </View>
            </LinearGradient>
          </Animated.View>

          {/* Performance Stats */}
          <Animated.View
            style={[
              styles.statsSection,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <Text style={styles.sectionTitle}>Performance Overview</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <LinearGradient
                  colors={Colors.gradients.success}
                  style={styles.statIcon}
                >
                  <Star color="white" size={24} />
                </LinearGradient>
                <View style={styles.statContent}>
                  <Text style={styles.statValue}>{completedJobs.length}</Text>
                  <Text style={styles.statLabel}>Jobs Completed</Text>
                </View>
              </View>

              <View style={styles.statCard}>
                <LinearGradient
                  colors={Colors.gradients.primary}
                  style={styles.statIcon}
                >
                  <DollarSign color="white" size={24} />
                </LinearGradient>
                <View style={styles.statContent}>
                  <Text style={styles.statValue}>${totalRevenue.toLocaleString()}</Text>
                  <Text style={styles.statLabel}>Total Revenue</Text>
                </View>
              </View>

              <View style={styles.statCard}>
                <LinearGradient
                  colors={Colors.gradients.accent}
                  style={styles.statIcon}
                >
                  <TrendingUp color="white" size={24} />
                </LinearGradient>
                <View style={styles.statContent}>
                  <Text style={styles.statValue}>${averageJobValue.toFixed(0)}</Text>
                  <Text style={styles.statLabel}>Avg Job Value</Text>
                </View>
              </View>

              <View style={styles.statCard}>
                <LinearGradient
                  colors={Colors.gradients.secondary}
                  style={styles.statIcon}
                >
                  <Clock color="white" size={24} />
                </LinearGradient>
                <View style={styles.statContent}>
                  <Text style={styles.statValue}>98%</Text>
                  <Text style={styles.statLabel}>On-Time Rate</Text>
                </View>
              </View>
            </View>
          </Animated.View>

          {/* Quick Actions */}
          <Animated.View
            style={[
              styles.actionsSection,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionsGrid}>
              <TouchableOpacity style={styles.actionCard}>
                <LinearGradient
                  colors={Colors.gradients.primary}
                  style={styles.actionIcon}
                >
                  <Wrench color="white" size={24} />
                </LinearGradient>
                <Text style={styles.actionTitle}>Technician Mode</Text>
                <Text style={styles.actionSubtitle}>Field operations</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionCard}>
                <LinearGradient
                  colors={Colors.gradients.secondary}
                  style={styles.actionIcon}
                >
                  <CreditCard color="white" size={24} />
                </LinearGradient>
                <Text style={styles.actionTitle}>Billing</Text>
                <Text style={styles.actionSubtitle}>Payment methods</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionCard}>
                <LinearGradient
                  colors={Colors.gradients.accent}
                  style={styles.actionIcon}
                >
                  <Shield color="white" size={24} />
                </LinearGradient>
                <Text style={styles.actionTitle}>Security</Text>
                <Text style={styles.actionSubtitle}>Account settings</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionCard}>
                <LinearGradient
                  colors={Colors.gradients.success}
                  style={styles.actionIcon}
                >
                  <HelpCircle color="white" size={24} />
                </LinearGradient>
                <Text style={styles.actionTitle}>Support</Text>
                <Text style={styles.actionSubtitle}>Get help</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Settings Menu */}
          <Animated.View
            style={[
              styles.settingsSection,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <Text style={styles.sectionTitle}>Settings</Text>

            <TouchableOpacity style={styles.menuItem}>
              <View style={styles.menuItemLeft}>
                <Bell color={Colors.light.text} size={20} />
                <Text style={styles.menuItemText}>Notifications</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <View style={styles.menuItemLeft}>
                <Clock color={Colors.light.text} size={20} />
                <Text style={styles.menuItemText}>Business Hours</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <View style={styles.menuItemLeft}>
                <Settings color={Colors.light.text} size={20} />
                <Text style={styles.menuItemText}>Preferences</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.menuItem, styles.logoutItem]}>
              <View style={styles.menuItemLeft}>
                <LogOut color={Colors.danger} size={20} />
                <Text style={[styles.menuItemText, { color: Colors.danger }]}>Log Out</Text>
              </View>
            </TouchableOpacity>
          </Animated.View>

          <Text style={styles.version}>Cleanify Pro v1.0.0</Text>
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

  // Hero Section
  heroSection: {
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 24,
    borderRadius: 24,
    overflow: 'hidden',
  },
  heroGradient: {
    padding: 24,
  },
  heroContent: {
    gap: 20,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatarGradient: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileAvatarText: {
    fontSize: 28,
    fontWeight: '700',
    color: 'white',
  },
  editButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: Colors.primary,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: 'white',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 24,
    fontWeight: '700',
    color: 'white',
    marginBottom: 2,
  },
  profileTitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 2,
  },
  profileEmail: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
  },
  businessCard: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  businessName: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
    marginBottom: 12,
  },
  businessStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  businessStat: {
    alignItems: 'center',
  },
  businessStatValue: {
    fontSize: 20,
    fontWeight: '700',
    color: 'white',
  },
  businessStatLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },

  // Stats Section
  statsSection: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.light.text,
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    width: (SCREEN_WIDTH - 40 - 12) / 2,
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

  // Actions Section
  actionsSection: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    width: (SCREEN_WIDTH - 40 - 12) / 2,
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.text,
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    textAlign: 'center',
  },

  // Settings Section
  settingsSection: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  menuItem: {
    backgroundColor: Colors.light.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuItemText: {
    fontSize: 16,
    color: Colors.light.text,
    fontWeight: '500',
  },
  logoutItem: {
    marginTop: 8,
  },

  version: {
    textAlign: 'center',
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginTop: 20,
  },
});

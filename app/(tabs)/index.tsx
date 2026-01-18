import React, { useRef, useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '@/contexts/AppContext';
import { format, startOfWeek, endOfWeek, eachDayOfInterval, isToday, isSameDay } from 'date-fns';
import {
  Calendar,
  Clock,
  MapPin,
  DollarSign,
  Plus,
  CheckCircle,
  Briefcase,
  Users,
  Bell,
  Camera,
  Navigation,
  BarChart3,
  Zap,
  Sparkles,
  TrendingUp,
} from 'lucide-react-native';
import Colors from '@/constants/colors';
import { useRouter } from 'expo-router';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH;
const SPACING = 16;

export default function DashboardScreen() {
  const { todayJobs, jobs, customers, invoices } = useApp();
  const router = useRouter();

  const totalRevenue = invoices.filter(inv => inv.status === 'paid').reduce((sum, inv) => sum + inv.total, 0);

  // Animation refs
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const [currentTime, setCurrentTime] = useState(new Date());
  const carouselScrollX = useRef(new Animated.Value(0)).current;
  const scrollViewRef = useRef<ScrollView>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Update time every minute
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Auto-scroll carousel
    const autoScroll = setInterval(() => {
      if (todayJobs.length > 1) {
        const nextIndex = (currentIndex + 1) % Math.min(todayJobs.length, 5);
        setCurrentIndex(nextIndex);
        scrollViewRef.current?.scrollTo({
          x: nextIndex * CARD_WIDTH,
          animated: true,
        });
      }
    }, 4000); // Auto scroll every 4 seconds

    return () => clearInterval(autoScroll);
  }, [currentIndex, todayJobs.length]);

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
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim, scaleAnim]);

  // Quick actions
  const quickActions = [
    {
      id: 'new-job',
      title: 'New Job',
      icon: Plus,
      color: Colors.gradients.primary,
      action: () => router.push('/add-job' as any),
    },
    {
      id: 'calendar',
      title: 'Calendar',
      icon: Calendar,
      color: Colors.gradients.secondary,
      action: () => router.push('screens/calendar' as any),
    },
    {
      id: 'invoices',
      title: 'Invoices',
      icon: BarChart3,
      color: Colors.gradients.success,
      action: () => router.push('screens/invoices' as any),
    },
    {
      id: 'business',
      title: 'Business',
      icon: TrendingUp,
      color: Colors.gradients.accent,
      action: () => router.push('screens/business' as any),
    },
  ];

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getMotivationalMessage = () => {
    const messages = [
      "Let's make today productive! ✨",
      "Your business is growing! 📈",
      "Keep up the great work! 💪",
      "Another successful day ahead! 🌟",
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  };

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
              styles.heroHeader,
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
                <View style={styles.heroText}>
                  <Text style={styles.greeting}>{getGreeting()}, Brenda! 👋</Text>
                  <Text style={styles.motivationalText}>{getMotivationalMessage()}</Text>
                  <Text style={styles.currentTime}>
                    {format(currentTime, 'EEEE, MMMM d • h:mm a')}
                  </Text>
                </View>
                <View style={styles.heroStats}>
                  <View style={styles.heroStat}>
                    <Text style={styles.heroStatValue}>{todayJobs.length}</Text>
                    <Text style={styles.heroStatLabel}>Jobs Today</Text>
                  </View>
                  <View style={styles.heroStat}>
                    <Text style={styles.heroStatValue}>${totalRevenue.toLocaleString()}</Text>
                    <Text style={styles.heroStatLabel}>Revenue</Text>
                  </View>
                </View>
              </View>
            </LinearGradient>
          </Animated.View>

          {/* Quick Actions */}
          <Animated.View
            style={[
              styles.quickActionsContainer,
              {
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }],
              },
            ]}
          >
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.quickActionsGrid}>
              {quickActions.map((action) => (
                <TouchableOpacity
                  key={action.id}
                  style={styles.quickActionCard}
                  onPress={action.action}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={action.color}
                    style={styles.quickActionGradient}
                  >
                    <action.icon color="white" size={24} />
                  </LinearGradient>
                  <Text style={styles.quickActionTitle}>{action.title}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </Animated.View>

          {/* Today's Schedule Carousel */}
          <View style={styles.scheduleContainer}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Today's Schedule</Text>
              <TouchableOpacity
                style={styles.viewAllButton}
                onPress={() => router.push('/calendar' as any)}
              >
                <Text style={styles.viewAllText}>View Calendar</Text>
                <Calendar color={Colors.primary} size={16} />
              </TouchableOpacity>
            </View>

            {todayJobs.length === 0 ? (
              <View style={styles.emptySchedule}>
                <LinearGradient
                  colors={Colors.gradients.secondary}
                  style={styles.emptyIcon}
                >
                  <CheckCircle color="white" size={32} />
                </LinearGradient>
                <Text style={styles.emptyTitle}>All Caught Up!</Text>
                <Text style={styles.emptySubtitle}>No jobs scheduled for today</Text>
                <TouchableOpacity
                  style={styles.scheduleJobButton}
                  onPress={() => router.push('/add-job' as any)}
                >
                  <Plus color="white" size={20} />
                  <Text style={styles.scheduleJobText}>Schedule a Job</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.carouselContainer}>

                {/* Carousel Cards */}
                <ScrollView
                  ref={scrollViewRef}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.carouselScrollContent}
                  pagingEnabled={true}
                  decelerationRate="fast"
                  onScroll={Animated.event(
                    [{ nativeEvent: { contentOffset: { x: carouselScrollX } } }],
                    {
                      useNativeDriver: false,
                      listener: (event) => {
                        const offsetX = event.nativeEvent.contentOffset.x;
                        const index = Math.round(offsetX / CARD_WIDTH);
                        setCurrentIndex(index);
                      },
                    }
                  )}
                  scrollEventThrottle={16}
                >
                  {todayJobs.slice(0, 5).map((job, index) => {
                    // Different accent colors for variety
                    const accentColors = [
                      Colors.primary,
                      Colors.secondary,
                      Colors.accent,
                      '#8B5CF6', // Purple
                      Colors.success,
                    ];
                    const accentColor = accentColors[index % accentColors.length];

                    return (
                      <Animated.View
                        key={job.id}
                        style={[
                          styles.carouselCard,
                          {
                            transform: [{
                              scale: carouselScrollX.interpolate({
                                inputRange: [
                                  (index - 1) * CARD_WIDTH,
                                  index * CARD_WIDTH,
                                  (index + 1) * CARD_WIDTH,
                                ],
                                outputRange: [0.95, 1, 0.95],
                                extrapolate: 'clamp',
                              }),
                            }],
                          },
                        ]}
                      >
                        <View style={styles.jobCard}>
                          <LinearGradient
                            colors={[accentColor + '15', accentColor + '08']}
                            style={styles.jobCardGradient}
                          >
                            <TouchableOpacity
                              style={styles.jobCardTouchable}
                              activeOpacity={0.8}
                              onPress={() => router.push(`/job/${job.id}` as any)}
                            >
                            <View style={styles.jobHeader}>
                              <View style={styles.jobMain}>
                                <View style={[styles.jobAvatar, { backgroundColor: accentColor }]}>
                                  <Text style={styles.jobAvatarText}>
                                    {job.customer.name.split(' ').map(n => n[0]).join('')}
                                  </Text>
                                </View>
                                <View style={styles.jobInfo}>
                                  <Text style={styles.jobCustomerName}>
                                    {job.customer.name}
                                  </Text>
                                  <Text style={[styles.jobType, { color: accentColor }]}>
                                    {job.type.replace('-', ' ').toUpperCase()}
                                  </Text>
                                </View>
                              </View>
                              <View style={[styles.jobStatus, { backgroundColor: accentColor }]}>
                                <Text style={styles.jobStatusText}>
                                  {job.status.replace('-', ' ')}
                                </Text>
                              </View>
                            </View>

                            <View style={styles.jobDetails}>
                              <View style={styles.jobDetail}>
                                <Clock color={Colors.light.textSecondary} size={16} />
                                <Text style={styles.jobDetailText}>
                                  {job.scheduledTime} • {job.duration}min
                                </Text>
                              </View>
                              <View style={styles.jobDetail}>
                                <MapPin color={Colors.light.textSecondary} size={16} />
                                <Text style={styles.jobDetailText} numberOfLines={1}>
                                  {job.address}
                                </Text>
                              </View>
                            </View>

                            <View style={styles.jobFooter}>
                              <View style={styles.priceContainer}>
                                <DollarSign color={accentColor} size={16} />
                                <Text style={[styles.jobPrice, { color: accentColor }]}>${job.price}</Text>
                              </View>
                              {job.technician && (
                                <View style={[styles.technicianBadge, { backgroundColor: accentColor + '20', borderColor: accentColor + '40' }]}>
                                  <Text style={[styles.technicianText, { color: accentColor }]}>
                                    {job.technician.name}
                                  </Text>
                                </View>
                              )}
                            </View>
                          </TouchableOpacity>
                          </LinearGradient>
                        </View>
                      </Animated.View>
                    );
                  })}
                </ScrollView>

                {/* Carousel Indicators */}
                {todayJobs.length > 1 && (
                  <View style={styles.indicatorsContainer}>
                    {Array.from({ length: Math.min(todayJobs.length, 5) }).map((_, index) => (
                      <TouchableOpacity
                        key={index}
                        style={[
                          styles.indicator,
                          currentIndex === index && styles.activeIndicator,
                        ]}
                        onPress={() => {
                          setCurrentIndex(index);
                          scrollViewRef.current?.scrollTo({
                            x: index * CARD_WIDTH,
                            animated: true,
                          });
                        }}
                      />
                    ))}
                  </View>
                )}

                {/* {todayJobs.length > 3 && (
                  <TouchableOpacity
                    style={styles.viewMoreButton}
                    onPress={() => router.push('/calendar' as any)}
                  >
                    <Text style={styles.viewMoreText}>
                      View {todayJobs.length - 3} more jobs
                    </Text>
                  </TouchableOpacity>
                )} */}
              </View>
            )}
          </View>

          {/* Upcoming Features Teaser */}
          <View style={styles.teaserContainer}>
            <LinearGradient
              colors={Colors.gradients.accent}
              style={styles.teaserCard}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.teaserContent}>
                <Sparkles color="white" size={24} />
                <View style={styles.teaserText}>
                  <Text style={styles.teaserTitle}>Coming Soon</Text>
                  <Text style={styles.teaserSubtitle}>
                    GPS tracking, photo capture, and digital signatures
                  </Text>
                </View>
                <Zap color="white" size={20} />
              </View>
            </LinearGradient>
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

  // Schedule Container
  scheduleContainer: {
    marginHorizontal: 0,
    marginTop: 24,
  },

  // Hero Header
  heroHeader: {
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 24,
    borderRadius: 24,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  heroGradient: {
    padding: 24,
  },
  heroContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroText: {
    flex: 1,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: 'white',
    marginBottom: 4,
  },
  motivationalText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 8,
  },
  currentTime: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  heroStats: {
    alignItems: 'flex-end',
  },
  heroStat: {
    marginBottom: 8,
  },
  heroStatValue: {
    fontSize: 18,
    fontWeight: '700',
    color: 'white',
    textAlign: 'right',
  },
  heroStatLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'right',
  },

  // Quick Actions
  quickActionsContainer: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.light.text,
    marginBottom: 16,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  quickActionCard: {
    width: (SCREEN_WIDTH - 40 - 24) / 2, // 2 columns with gap
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.light.border,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  quickActionGradient: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  quickActionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.text,
    textAlign: 'center',
  },

  // Schedule
  scheduleContainer: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  viewAllText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },

  // Empty State
  emptySchedule: {
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.light.text,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    textAlign: 'center',
    marginBottom: 20,
  },
  scheduleJobButton: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  scheduleJobText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },

  // Jobs List
  jobsList: {
    gap: 12,
  },
  jobCard: {
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.light.border,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  jobMain: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  jobAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  jobAvatarText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
  jobInfo: {
    flex: 1,
  },
  jobCustomerName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.text,
  },
  jobType: {
    fontSize: 12,
    color: Colors.secondary,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  jobStatus: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: Colors.primary,
  },
  jobStatusText: {
    fontSize: 12,
    color: 'white',
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  jobDetails: {
    gap: 8,
    marginBottom: 12,
  },
  jobDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  jobDetailText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    flex: 1,
  },
  jobFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  jobPrice: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.primary,
  },
  technicianBadge: {
    backgroundColor: Colors.light.surface,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  technicianText: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: '600',
  },
  viewMoreButton: {
    backgroundColor: Colors.light.surface,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  viewMoreText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },

  // Carousel Indicators
  indicatorsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    gap: 8,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.light.border,
  },
  activeIndicator: {
    backgroundColor: Colors.primary,
    width: 20,
  },

  // Carousel Styles
  carouselContainer: {
    marginTop: 16,
  },
  carouselScrollContent: {
    paddingHorizontal: 0,
  },
  carouselCard: {
    width: CARD_WIDTH,
    marginHorizontal: 0,
  },
  jobCard: {
    borderRadius: 20,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  jobCardGradient: {
    borderRadius: 16,
    padding: 20,
  },
  jobCardTouchable: {
    width: '100%',
  },

  // Coming Soon Teaser
  teaserContainer: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  teaserCard: {
    borderRadius: 16,
    padding: 20,
    overflow: 'hidden',
  },
  teaserContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  teaserText: {
    flex: 1,
  },
  teaserTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: 'white',
    marginBottom: 4,
  },
  teaserSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 20,
  },
});

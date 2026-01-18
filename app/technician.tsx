import React, { useRef, useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
  Alert,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '@/contexts/AppContext';
import { format, differenceInMinutes, parseISO } from 'date-fns';
import {
  Clock,
  MapPin,
  Play,
  StopCircle,
  CheckCircle,
  AlertCircle,
  Camera,
  Navigation,
  Phone,
  MessageSquare,
  Star,
  Zap,
  Timer,
  Map,
  User,
  Check,
  X,
  ChevronRight,
} from 'lucide-react-native';
import Colors from '@/constants/colors';
import { Job } from '@/types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function TechnicianScreen() {
  const { todayJobs, updateJob, jobs } = useApp();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentLocation, setCurrentLocation] = useState('Getting location...');
  const [isOnline, setIsOnline] = useState(true);

  // Animation refs
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Update time every second for live timer
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Simulate GPS location updates
    const locationInterval = setInterval(() => {
      const locations = [
        '123 Main St, Downtown',
        '456 Oak Ave, Midtown',
        '789 Pine Rd, Uptown',
        '321 Elm St, Westside',
      ];
      setCurrentLocation(locations[Math.floor(Math.random() * locations.length)]);
    }, 10000);

    // Pulse animation for active job
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );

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

    pulseAnimation.start();

    return () => {
      clearInterval(timeInterval);
      clearInterval(locationInterval);
      pulseAnimation.stop();
    };
  }, [fadeAnim, slideAnim, pulseAnim]);

  // Mock technician data (in real app, this would come from auth)
  const technician = {
    id: '1',
    name: 'Carlos Rodriguez',
    rating: 4.9,
    completedJobs: 247,
    todaysEarnings: 320,
  };

  const myJobs = todayJobs.filter(job => job.technicianId === technician.id);
  const activeJob = myJobs.find(job => job.status === 'in-progress');
  const upcomingJobs = myJobs.filter(job => job.status === 'scheduled');
  const completedToday = myJobs.filter(job => job.status === 'completed');

  const handleClockIn = (job: Job) => {
    Alert.alert(
      'Clock In',
      `Clocking into ${job.customer.name}'s job. GPS location will be verified.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clock In',
          onPress: () => {
            updateJob(job.id, {
              status: 'in-progress',
              clockInTime: new Date(),
              clockInLocation: currentLocation,
            });
          }
        },
      ]
    );
  };

  const handleClockOut = (job: Job) => {
    Alert.alert(
      'Complete Job',
      'Take final photos and get customer signature?',
      [
        { text: 'Skip', style: 'cancel' },
        {
          text: 'Complete',
          onPress: () => {
            updateJob(job.id, {
              status: 'completed',
              clockOutTime: new Date(),
              clockOutLocation: currentLocation,
            });
          }
        },
      ]
    );
  };

  const handleTakePhoto = (job: Job, type: 'before' | 'after') => {
    Alert.alert(
      `${type === 'before' ? 'Before' : 'After'} Photos`,
      `Take ${type} photos for ${job.customer.name}'s job?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Take Photos',
          onPress: () => {
            // In real app, this would open camera
            Alert.alert('Success', `${type} photos captured and uploaded!`);
          }
        },
      ]
    );
  };

  const handleGetSignature = (job: Job) => {
    Alert.alert(
      'Digital Signature',
      `Get signature from ${job.customer.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Get Signature',
          onPress: () => {
            // In real app, this would open signature pad
            Alert.alert('Success', 'Signature captured successfully!');
          }
        },
      ]
    );
  };

  const getElapsedTime = (clockInTime: Date) => {
    const minutes = differenceInMinutes(currentTime, clockInTime);
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
  };

  const getTimeUntilJob = (jobTime: string) => {
    const [hours, minutes] = jobTime.split(':');
    const jobDateTime = new Date();
    jobDateTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);

    const diffMinutes = differenceInMinutes(jobDateTime, currentTime);
    if (diffMinutes < 0) return 'Overdue';
    if (diffMinutes < 60) return `${diffMinutes}m`;
    const hoursDiff = Math.floor(diffMinutes / 60);
    const minsDiff = diffMinutes % 60;
    return `${hoursDiff}h ${minsDiff}m`;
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
          {/* Status Bar */}
          <Animated.View
            style={[
              styles.statusBar,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <LinearGradient
              colors={isOnline ? Colors.gradients.success : Colors.gradients.danger}
              style={styles.statusIndicator}
            >
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>
                {isOnline ? 'Online' : 'Offline'}
              </Text>
            </LinearGradient>

            <View style={styles.locationContainer}>
              <Navigation color={Colors.primary} size={16} />
              <Text style={styles.locationText}>{currentLocation}</Text>
            </View>

            <View style={styles.timeContainer}>
              <Clock color={Colors.light.text} size={16} />
              <Text style={styles.timeText}>
                {format(currentTime, 'h:mm:ss a')}
              </Text>
            </View>
          </Animated.View>

          {/* Header */}
          <Animated.View
            style={[
              styles.header,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <View style={styles.headerContent}>
              <View style={styles.headerMain}>
                <Text style={styles.greeting}>Good morning, Carlos! 🌅</Text>
                <Text style={styles.subtitle}>Ready for another great day?</Text>
              </View>

              <View style={styles.headerStats}>
                <View style={styles.headerStat}>
                  <Text style={styles.headerStatValue}>{technician.rating}</Text>
                  <View style={styles.ratingContainer}>
                    <Star color={Colors.accent} size={12} />
                    <Text style={styles.ratingText}>Rating</Text>
                  </View>
                </View>

                <View style={styles.headerStat}>
                  <Text style={styles.headerStatValue}>${technician.todaysEarnings}</Text>
                  <Text style={styles.headerStatLabel}>Today</Text>
                </View>
              </View>
            </View>
          </Animated.View>

          {/* Quick Stats */}
          <Animated.View
            style={[
              styles.quickStats,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <LinearGradient
                  colors={Colors.gradients.primary}
                  style={styles.statIcon}
                >
                  <CheckCircle color="white" size={20} />
                </LinearGradient>
                <View style={styles.statContent}>
                  <Text style={styles.statValue}>{completedToday.length}</Text>
                  <Text style={styles.statLabel}>Completed</Text>
                </View>
              </View>

              <View style={styles.statItem}>
                <LinearGradient
                  colors={Colors.gradients.secondary}
                  style={styles.statIcon}
                >
                  <Timer color="white" size={20} />
                </LinearGradient>
                <View style={styles.statContent}>
                  <Text style={styles.statValue}>{upcomingJobs.length}</Text>
                  <Text style={styles.statLabel}>Remaining</Text>
                </View>
              </View>

              <View style={styles.statItem}>
                <LinearGradient
                  colors={Colors.gradients.accent}
                  style={styles.statIcon}
                >
                  <Map color="white" size={20} />
                </LinearGradient>
                <View style={styles.statContent}>
                  <Text style={styles.statValue}>{myJobs.length}</Text>
                  <Text style={styles.statLabel}>Total Jobs</Text>
                </View>
              </View>
            </View>
          </Animated.View>

          {/* Active Job */}
          {activeJob && (
            <Animated.View
              style={[
                styles.activeJobSection,
                {
                  opacity: fadeAnim,
                  transform: [
                    { translateY: slideAnim },
                    { scale: pulseAnim },
                  ],
                },
              ]}
            >
              <LinearGradient
                colors={Colors.gradients.primary}
                style={styles.activeJobCard}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <View style={styles.activeJobHeader}>
                  <View style={styles.activeJobPulse}>
                    <View style={styles.pulseDot} />
                    <View style={styles.pulseRing} />
                  </View>

                  <View style={styles.activeJobInfo}>
                    <Text style={styles.activeJobTitle}>ACTIVE JOB</Text>
                    <Text style={styles.activeJobCustomer}>{activeJob.customer.name}</Text>
                    <Text style={styles.activeJobType}>
                      {activeJob.type.replace('-', ' ').toUpperCase()}
                    </Text>
                  </View>

                  <View style={styles.activeJobTime}>
                    <Text style={styles.elapsedTime}>
                      {activeJob.clockInTime && getElapsedTime(activeJob.clockInTime)}
                    </Text>
                    <Text style={styles.elapsedLabel}>Elapsed</Text>
                  </View>
                </View>

                <View style={styles.activeJobDetails}>
                  <View style={styles.activeJobDetail}>
                    <MapPin color="rgba(255,255,255,0.8)" size={16} />
                    <Text style={styles.activeJobDetailText} numberOfLines={2}>
                      {activeJob.address}
                    </Text>
                  </View>

                  <View style={styles.activeJobDetail}>
                    <Clock color="rgba(255,255,255,0.8)" size={16} />
                    <Text style={styles.activeJobDetailText}>
                      Started at {activeJob.clockInTime && format(activeJob.clockInTime, 'h:mm a')}
                    </Text>
                  </View>
                </View>

                {activeJob.specialInstructions && (
                  <View style={styles.instructionsBanner}>
                    <AlertCircle color="white" size={16} />
                    <Text style={styles.instructionsText}>
                      {activeJob.specialInstructions}
                    </Text>
                  </View>
                )}

                <View style={styles.activeJobActions}>
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => handleTakePhoto(activeJob, 'after')}
                  >
                    <Camera color="white" size={18} />
                    <Text style={styles.actionButtonText}>After Photos</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => handleGetSignature(activeJob)}
                  >
                    <Check color="white" size={18} />
                    <Text style={styles.actionButtonText}>Signature</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.actionButton, styles.completeButton]}
                    onPress={() => handleClockOut(activeJob)}
                  >
                    <StopCircle color={Colors.primary} size={18} />
                    <Text style={[styles.actionButtonText, styles.completeButtonText]}>
                      Complete
                    </Text>
                  </TouchableOpacity>
                </View>
              </LinearGradient>
            </Animated.View>
          )}

          {/* Upcoming Jobs */}
          <View style={styles.upcomingSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                {upcomingJobs.length > 0 ? 'Upcoming Jobs' : 'Schedule Complete! 🎉'}
              </Text>
              {upcomingJobs.length > 0 && (
                <Text style={styles.sectionSubtitle}>
                  {upcomingJobs.length} job{upcomingJobs.length !== 1 ? 's' : ''} remaining
                </Text>
              )}
            </View>

            {upcomingJobs.length === 0 ? (
              <View style={styles.completedState}>
                <LinearGradient
                  colors={Colors.gradients.success}
                  style={styles.completedIcon}
                >
                  <CheckCircle color="white" size={48} />
                </LinearGradient>
                <Text style={styles.completedTitle}>All Done!</Text>
                <Text style={styles.completedSubtitle}>
                  Great work today, Carlos! Check back tomorrow for new jobs.
                </Text>
              </View>
            ) : (
              <View style={styles.jobsList}>
                {upcomingJobs.map((job, index) => (
                  <Animated.View
                    key={job.id}
                    style={{
                      opacity: fadeAnim,
                      transform: [{
                        translateY: slideAnim.interpolate({
                          inputRange: [0, 50],
                          outputRange: [0, 50 * (index + 1)]
                        })
                      }],
                    }}
                  >
                    <View style={styles.jobCard}>
                      <View style={styles.jobCardHeader}>
                        <View style={styles.jobCardMain}>
                          <View style={[styles.jobTypeBar, {
                            backgroundColor: Colors.job[job.type] || Colors.primary
                          }]} />

                          <View style={styles.jobCardInfo}>
                            <Text style={styles.jobCardCustomer}>{job.customer.name}</Text>
                            <Text style={styles.jobCardType}>
                              {job.type.replace('-', ' ').toUpperCase()}
                            </Text>
                          </View>
                        </View>

                        <View style={styles.jobCardTime}>
                          <Text style={styles.jobCardTimeValue}>
                            {getTimeUntilJob(job.scheduledTime)}
                          </Text>
                          <Text style={styles.jobCardTimeLabel}>Until start</Text>
                        </View>
                      </View>

                      <View style={styles.jobCardDetails}>
                        <View style={styles.jobCardDetail}>
                          <Clock color={Colors.light.textSecondary} size={14} />
                          <Text style={styles.jobCardDetailText}>
                            {job.scheduledTime} • {job.duration}min
                          </Text>
                        </View>

                        <View style={styles.jobCardDetail}>
                          <MapPin color={Colors.light.textSecondary} size={14} />
                          <Text style={styles.jobCardDetailText} numberOfLines={1}>
                            {job.address}
                          </Text>
                        </View>

                        <View style={styles.jobCardDetail}>
                          <User color={Colors.light.textSecondary} size={14} />
                          <Text style={styles.jobCardDetailText}>
                            ${job.price}
                          </Text>
                        </View>
                      </View>

                      {job.specialInstructions && (
                        <View style={styles.jobNotes}>
                          <AlertCircle color={Colors.warning} size={14} />
                          <Text style={styles.jobNotesText} numberOfLines={2}>
                            {job.specialInstructions}
                          </Text>
                        </View>
                      )}

                      <View style={styles.jobCardActions}>
                        <TouchableOpacity
                          style={styles.quickAction}
                          onPress={() => Alert.alert('Call Customer', `Call ${job.customer.phone}?`)}
                        >
                          <Phone color={Colors.primary} size={16} />
                        </TouchableOpacity>

                        <TouchableOpacity
                          style={styles.quickAction}
                          onPress={() => Alert.alert('Message Customer', `Message ${job.customer.name}?`)}
                        >
                          <MessageSquare color={Colors.primary} size={16} />
                        </TouchableOpacity>

                        <TouchableOpacity
                          style={styles.quickAction}
                          onPress={() => handleTakePhoto(job, 'before')}
                        >
                          <Camera color={Colors.primary} size={16} />
                        </TouchableOpacity>

                        <TouchableOpacity
                          style={[styles.startJobButton]}
                          onPress={() => handleClockIn(job)}
                        >
                          <Play color="white" size={16} />
                          <Text style={styles.startJobText}>Start Job</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </Animated.View>
                ))}
              </View>
            )}
          </View>

          {/* Quick Actions */}
          <View style={styles.quickActionsSection}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.quickActionsGrid}>
              <TouchableOpacity style={styles.quickActionCard}>
                <LinearGradient
                  colors={Colors.gradients.secondary}
                  style={styles.quickActionIcon}
                >
                  <Navigation color="white" size={24} />
                </LinearGradient>
                <Text style={styles.quickActionTitle}>Navigation</Text>
                <Text style={styles.quickActionSubtitle}>Get directions</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.quickActionCard}>
                <LinearGradient
                  colors={Colors.gradients.accent}
                  style={styles.quickActionIcon}
                >
                  <MessageSquare color="white" size={24} />
                </LinearGradient>
                <Text style={styles.quickActionTitle}>Messages</Text>
                <Text style={styles.quickActionSubtitle}>Customer comms</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.quickActionCard}>
                <LinearGradient
                  colors={Colors.gradients.success}
                  style={styles.quickActionIcon}
                >
                  <Star color="white" size={24} />
                </LinearGradient>
                <Text style={styles.quickActionTitle}>Reviews</Text>
                <Text style={styles.quickActionSubtitle}>Request feedback</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.quickActionCard}>
                <LinearGradient
                  colors={Colors.gradients.primary}
                  style={styles.quickActionIcon}
                >
                  <Zap color="white" size={24} />
                </LinearGradient>
                <Text style={styles.quickActionTitle}>Emergency</Text>
                <Text style={styles.quickActionSubtitle}>Get help</Text>
              </TouchableOpacity>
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

  // Status Bar
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: Colors.light.card,
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'white',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: 'white',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationText: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    fontWeight: '500',
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timeText: {
    fontSize: 12,
    color: Colors.light.text,
    fontWeight: '600',
  },

  // Header
  header: {
    marginHorizontal: 20,
    marginTop: 16,
    marginBottom: 24,
  },
  headerContent: {
    backgroundColor: Colors.light.card,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  headerMain: {
    marginBottom: 16,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.light.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  headerStats: {
    flexDirection: 'row',
    gap: 24,
  },
  headerStat: {
    alignItems: 'center',
  },
  headerStatValue: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.primary,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  ratingText: {
    fontSize: 10,
    color: Colors.light.textSecondary,
    fontWeight: '500',
  },
  headerStatLabel: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginTop: 2,
  },

  // Quick Stats
  quickStats: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  statItem: {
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
    fontSize: 24,
    fontWeight: '700',
    color: Colors.light.text,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.light.textSecondary,
  },

  // Active Job
  activeJobSection: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  activeJobCard: {
    borderRadius: 20,
    padding: 20,
    overflow: 'hidden',
  },
  activeJobHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  activeJobPulse: {
    position: 'relative',
    width: 48,
    height: 48,
    marginRight: 16,
  },
  pulseDot: {
    position: 'absolute',
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'white',
    opacity: 0.9,
  },
  pulseRing: {
    position: 'absolute',
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'white',
    opacity: 0.3,
  },
  activeJobInfo: {
    flex: 1,
  },
  activeJobTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.8)',
    letterSpacing: 1,
  },
  activeJobCustomer: {
    fontSize: 20,
    fontWeight: '700',
    color: 'white',
    marginBottom: 2,
  },
  activeJobType: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '600',
  },
  activeJobTime: {
    alignItems: 'flex-end',
  },
  elapsedTime: {
    fontSize: 24,
    fontWeight: '700',
    color: 'white',
  },
  elapsedLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  activeJobDetails: {
    gap: 8,
    marginBottom: 16,
  },
  activeJobDetail: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  activeJobDetailText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    flex: 1,
    lineHeight: 20,
  },
  instructionsBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: 'rgba(255,255,255,0.15)',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
  },
  instructionsText: {
    fontSize: 13,
    color: 'white',
    flex: 1,
    lineHeight: 18,
  },
  activeJobActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: 'white',
  },
  completeButton: {
    backgroundColor: 'white',
  },
  completeButtonText: {
    color: Colors.primary,
  },

  // Upcoming Jobs
  upcomingSection: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.light.text,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginTop: 4,
  },
  completedState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  completedIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  completedTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.light.text,
    marginBottom: 8,
  },
  completedSubtitle: {
    fontSize: 16,
    color: Colors.light.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  jobsList: {
    gap: 16,
  },
  jobCard: {
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  jobCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  jobCardMain: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  jobTypeBar: {
    width: 4,
    height: 40,
    borderRadius: 2,
    marginRight: 12,
  },
  jobCardInfo: {
    flex: 1,
  },
  jobCardCustomer: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.light.text,
  },
  jobCardType: {
    fontSize: 12,
    color: Colors.secondary,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  jobCardTime: {
    alignItems: 'flex-end',
  },
  jobCardTimeValue: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primary,
  },
  jobCardTimeLabel: {
    fontSize: 12,
    color: Colors.light.textSecondary,
  },
  jobCardDetails: {
    gap: 8,
    marginBottom: 12,
  },
  jobCardDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  jobCardDetailText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    flex: 1,
  },
  jobNotes: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: '#FEF3C7',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  jobNotesText: {
    fontSize: 13,
    color: Colors.light.text,
    flex: 1,
    lineHeight: 18,
  },
  jobCardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  quickAction: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.light.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  startJobButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  startJobText: {
    fontSize: 14,
    fontWeight: '600',
    color: 'white',
  },

  // Quick Actions
  quickActionsSection: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  quickActionCard: {
    width: (SCREEN_WIDTH - 40 - 12) / 2,
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  quickActionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.text,
    marginBottom: 4,
  },
  quickActionSubtitle: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    textAlign: 'center',
  },
});

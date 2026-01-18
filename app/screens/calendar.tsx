import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Animated,
  PanResponder,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '@/contexts/AppContext';
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
  isToday,
  parseISO,
} from 'date-fns';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  MapPin,
  User,
  Calendar as CalendarIcon,
  Filter,
} from 'lucide-react-native';
import Colors from '@/constants/colors';
import { useRouter } from 'expo-router';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const DAY_WIDTH = (SCREEN_WIDTH - 40) / 7; // 7 days in a week

export default function CalendarScreen() {
  const { jobs, customers, technicians } = useApp();
  const router = useRouter();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'month' | 'week'>('month');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, [currentDate]);

  // Get calendar data
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);

  const calendarDays = eachDayOfInterval({
    start: calendarStart,
    end: calendarEnd,
  });

  // Filter jobs based on selected filters
  const filteredJobs = jobs.filter(job => {
    if (filterStatus !== 'all' && job.status !== filterStatus) return false;
    return true;
  });

  // Get jobs for a specific date
  const getJobsForDate = (date: Date) => {
    return filteredJobs.filter(job => {
      if (!job.scheduledDate) return false;
      const jobDate = job.scheduledDate instanceof Date ? job.scheduledDate : parseISO(job.scheduledDate);
      return isSameDay(jobDate, date);
    });
  };

  // Get jobs for current month/week view
  const getVisibleJobs = () => {
    if (viewMode === 'month') {
      return filteredJobs.filter(job => {
        if (!job.scheduledDate) return false;
        const jobDate = job.scheduledDate instanceof Date ? job.scheduledDate : parseISO(job.scheduledDate);
        return jobDate >= calendarStart && jobDate <= calendarEnd;
      });
    } else {
      // Week view
      const weekStart = startOfWeek(selectedDate);
      const weekEnd = endOfWeek(selectedDate);
      return filteredJobs.filter(job => {
        if (!job.scheduledDate) return false;
        const jobDate = job.scheduledDate instanceof Date ? job.scheduledDate : parseISO(job.scheduledDate);
        return jobDate >= weekStart && jobDate <= weekEnd;
      });
    }
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev =>
      direction === 'next' ? addMonths(prev, 1) : subMonths(prev, 1)
    );
  };

  const handleDatePress = (date: Date) => {
    setSelectedDate(date);
  };

  const handleJobPress = (jobId: string) => {
    router.push(`/job/${jobId}` as any);
  };

  const getJobStatusColor = (status: string) => {
    return Colors.status[status] || Colors.light.border;
  };

  const getJobTypeColor = (type: string) => {
    switch (type) {
      case 'residential': return Colors.job.residential;
      case 'commercial': return Colors.job.commercial;
      case 'deep-clean': return Colors.job.deepClean;
      case 'move-out': return Colors.job.moveOut;
      default: return Colors.primary;
    }
  };

  const visibleJobs = getVisibleJobs();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <LinearGradient
        colors={Colors.gradients.background}
        style={styles.gradientBackground}
      >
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
          <View style={styles.headerTop}>
            <TouchableOpacity
              style={styles.navButton}
              onPress={() => navigateMonth('prev')}
            >
              <ChevronLeft color={Colors.light.text} size={24} />
            </TouchableOpacity>

            <View style={styles.headerCenter}>
              <Text style={styles.headerTitle}>
                {format(currentDate, 'MMMM yyyy')}
              </Text>
              <Text style={styles.headerSubtitle}>
                {visibleJobs.length} jobs scheduled
              </Text>
            </View>

            <TouchableOpacity
              style={styles.navButton}
              onPress={() => navigateMonth('next')}
            >
              <ChevronRight color={Colors.light.text} size={24} />
            </TouchableOpacity>
          </View>

          <View style={styles.headerActions}>
            <TouchableOpacity
              style={[styles.viewModeButton, viewMode === 'month' && styles.viewModeActive]}
              onPress={() => setViewMode('month')}
            >
              <Text style={[styles.viewModeText, viewMode === 'month' && styles.viewModeTextActive]}>
                Month
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.viewModeButton, viewMode === 'week' && styles.viewModeActive]}
              onPress={() => setViewMode('week')}
            >
              <Text style={[styles.viewModeText, viewMode === 'week' && styles.viewModeTextActive]}>
                Week
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.filterButton}
              onPress={() => {
                // Simple filter toggle for demo
                const statuses = ['all', 'scheduled', 'in-progress', 'completed'];
                const currentIndex = statuses.indexOf(filterStatus);
                const nextIndex = (currentIndex + 1) % statuses.length;
                setFilterStatus(statuses[nextIndex]);
              }}
            >
              <Filter color={Colors.primary} size={20} />
              <Text style={styles.filterText}>
                {filterStatus === 'all' ? 'All' : filterStatus}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.addButton}
              onPress={() => router.push('/add-job' as any)}
            >
              <Plus color="white" size={20} />
            </TouchableOpacity>
          </View>
        </Animated.View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Calendar Grid */}
          <Animated.View
            style={[
              styles.calendarContainer,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            {/* Day Headers */}
            <View style={styles.dayHeaders}>
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <View key={day} style={styles.dayHeader}>
                  <Text style={styles.dayHeaderText}>{day}</Text>
                </View>
              ))}
            </View>

            {/* Calendar Days */}
            <View style={styles.calendarGrid}>
              {calendarDays.map((day, index) => {
                const dayJobs = getJobsForDate(day);
                const isCurrentMonth = isSameMonth(day, currentDate);
                const isSelected = isSameDay(day, selectedDate);
                const isTodayDate = isToday(day);

                return (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.dayCell,
                      !isCurrentMonth && styles.dayCellOtherMonth,
                      isSelected && styles.dayCellSelected,
                      isTodayDate && styles.dayCellToday,
                    ]}
                    onPress={() => handleDatePress(day)}
                  >
                    <Text style={[
                      styles.dayNumber,
                      !isCurrentMonth && styles.dayNumberOtherMonth,
                      isSelected && styles.dayNumberSelected,
                      isTodayDate && styles.dayNumberToday,
                    ]}>
                      {format(day, 'd')}
                    </Text>

                    {/* Job indicators */}
                    <View style={styles.dayJobs}>
                      {dayJobs.slice(0, 3).map((job, jobIndex) => (
                        <View
                          key={job.id}
                          style={[
                            styles.jobIndicator,
                            { backgroundColor: getJobStatusColor(job.status) },
                          ]}
                        />
                      ))}
                      {dayJobs.length > 3 && (
                        <Text style={styles.moreJobsText}>+{dayJobs.length - 3}</Text>
                      )}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </Animated.View>

          {/* Selected Date Jobs */}
          <Animated.View
            style={[
              styles.selectedDateContainer,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <View style={styles.selectedDateHeader}>
              <CalendarIcon color={Colors.primary} size={20} />
              <Text style={styles.selectedDateTitle}>
                {format(selectedDate, 'EEEE, MMMM d')}
              </Text>
            </View>

            <View style={styles.selectedDateJobs}>
              {getJobsForDate(selectedDate).length === 0 ? (
                <View style={styles.noJobsContainer}>
                  <LinearGradient
                    colors={Colors.gradients.secondary}
                    style={styles.noJobsIcon}
                  >
                    <CalendarIcon color="white" size={24} />
                  </LinearGradient>
                  <Text style={styles.noJobsTitle}>No jobs scheduled</Text>
                  <Text style={styles.noJobsSubtitle}>
                    Tap the + button to schedule a job
                  </Text>
                </View>
              ) : (
                getJobsForDate(selectedDate).map((job) => (
                  <TouchableOpacity
                    key={job.id}
                    style={styles.jobCard}
                    onPress={() => handleJobPress(job.id)}
                    activeOpacity={0.8}
                  >
                    <View style={styles.jobCardHeader}>
                      <View style={styles.jobCardMain}>
                        <View style={[styles.jobTypeIndicator, {
                          backgroundColor: getJobTypeColor(job.type)
                        }]} />
                        <View style={styles.jobCardInfo}>
                          <Text style={styles.jobCardCustomer}>
                            {job.customer.name}
                          </Text>
                          <Text style={styles.jobCardType}>
                            {job.type.replace('-', ' ').toUpperCase()}
                          </Text>
                        </View>
                      </View>
                      <View style={[styles.jobStatusBadge, {
                        backgroundColor: getJobStatusColor(job.status)
                      }]}>
                        <Text style={styles.jobStatusText}>
                          {job.status.replace('-', ' ')}
                        </Text>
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
                    </View>

                    <View style={styles.jobCardFooter}>
                      <Text style={styles.jobCardPrice}>${job.price}</Text>
                      {job.technician && (
                        <View style={styles.jobCardTechnician}>
                          <User color={Colors.light.textSecondary} size={14} />
                          <Text style={styles.jobCardTechnicianText}>
                            {job.technician.name}
                          </Text>
                        </View>
                      )}
                    </View>
                  </TouchableOpacity>
                ))
              )}
            </View>
          </Animated.View>

          {/* Weekly Summary */}
          <View style={styles.summaryContainer}>
            <Text style={styles.summaryTitle}>This Week's Summary</Text>
            <View style={styles.summaryStats}>
              <View style={styles.summaryStat}>
                <Text style={styles.summaryStatValue}>
                  {visibleJobs.filter(j => j.status === 'completed').length}
                </Text>
                <Text style={styles.summaryStatLabel}>Completed</Text>
              </View>
              <View style={styles.summaryStat}>
                <Text style={styles.summaryStatValue}>
                  {visibleJobs.filter(j => j.status === 'scheduled').length}
                </Text>
                <Text style={styles.summaryStatLabel}>Scheduled</Text>
              </View>
              <View style={styles.summaryStat}>
                <Text style={styles.summaryStatValue}>
                  ${visibleJobs
                    .filter(j => j.status === 'completed')
                    .reduce((sum, j) => sum + j.price, 0)
                    .toLocaleString()}
                </Text>
                <Text style={styles.summaryStatLabel}>Revenue</Text>
              </View>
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

  // Header
  header: {
    backgroundColor: Colors.light.card,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  navButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.light.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenter: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.light.text,
  },
  headerSubtitle: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  viewModeButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.light.surface,
  },
  viewModeActive: {
    backgroundColor: Colors.primary,
  },
  viewModeText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.textSecondary,
  },
  viewModeTextActive: {
    color: 'white',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: Colors.light.surface,
  },
  filterText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
    textTransform: 'capitalize',
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Calendar
  calendarContainer: {
    margin: 20,
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  dayHeaders: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  dayHeader: {
    width: DAY_WIDTH,
    alignItems: 'center',
    paddingVertical: 8,
  },
  dayHeaderText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.light.textSecondary,
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: DAY_WIDTH,
    height: 80,
    padding: 4,
    alignItems: 'center',
  },
  dayCellOtherMonth: {
    opacity: 0.3,
  },
  dayCellSelected: {
    backgroundColor: Colors.light.primary + '20',
    borderRadius: 8,
  },
  dayCellToday: {
    backgroundColor: Colors.secondary + '20',
    borderRadius: 8,
  },
  dayNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.text,
    marginBottom: 4,
  },
  dayNumberOtherMonth: {
    color: Colors.light.textTertiary,
  },
  dayNumberSelected: {
    color: Colors.primary,
  },
  dayNumberToday: {
    color: Colors.secondary,
    fontWeight: '700',
  },
  dayJobs: {
    flexDirection: 'row',
    gap: 2,
    flexWrap: 'wrap',
  },
  jobIndicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  moreJobsText: {
    fontSize: 10,
    color: Colors.light.textSecondary,
    fontWeight: '600',
  },

  // Selected Date
  selectedDateContainer: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  selectedDateHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  selectedDateTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.light.text,
  },
  selectedDateJobs: {
    gap: 12,
  },
  noJobsContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  noJobsIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  noJobsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.light.text,
    marginBottom: 8,
  },
  noJobsSubtitle: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    textAlign: 'center',
  },
  jobCard: {
    backgroundColor: Colors.light.card,
    borderRadius: 12,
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
  jobTypeIndicator: {
    width: 4,
    height: 32,
    borderRadius: 2,
    marginRight: 12,
  },
  jobCardInfo: {
    flex: 1,
  },
  jobCardCustomer: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.text,
  },
  jobCardType: {
    fontSize: 12,
    color: Colors.secondary,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  jobStatusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  jobStatusText: {
    fontSize: 11,
    color: 'white',
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  jobCardDetails: {
    gap: 6,
    marginBottom: 12,
  },
  jobCardDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  jobCardDetailText: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    flex: 1,
  },
  jobCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  jobCardPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.success,
  },
  jobCardTechnician: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  jobCardTechnicianText: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    fontWeight: '500',
  },

  // Summary
  summaryContainer: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.light.text,
    marginBottom: 16,
  },
  summaryStats: {
    flexDirection: 'row',
    gap: 16,
  },
  summaryStat: {
    flex: 1,
    alignItems: 'center',
  },
  summaryStatValue: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.primary,
  },
  summaryStatLabel: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginTop: 4,
  },
});
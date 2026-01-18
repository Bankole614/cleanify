import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput, Dimensions, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useApp } from "@/contexts/AppContext";
import { format } from "date-fns";
import { Clock, MapPin, DollarSign, Search, FileText, Receipt, Plus } from "lucide-react-native";
import Colors from "@/constants/colors";
import { useRouter } from "expo-router";
import { useState } from "react";
import { JobStatus } from "@/types";

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function JobsScreen() {
  const { jobs, invoices, quotes } = useApp();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'jobs' | 'invoices' | 'quotes'>('jobs');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<JobStatus | 'all'>('all');

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || job.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const filteredInvoices = invoices.filter(invoice => {
    return invoice.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
           invoice.id.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const filteredQuotes = quotes.filter(quote => {
    return quote.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
           quote.id.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return Colors.primary;
      case 'in-progress': return Colors.warning;
      case 'completed': return Colors.success;
      case 'cancelled': return Colors.danger;
      default: return Colors.light.textSecondary;
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'scheduled': return '#E0F2FE';
      case 'in-progress': return '#FEF3C7';
      case 'completed': return '#D1FAE5';
      case 'cancelled': return '#FEE2E2';
      default: return '#F1F5F9';
    }
  };

  const statusFilters: (JobStatus | 'all')[] = ['all', 'scheduled', 'in-progress', 'completed', 'cancelled'];

  return (
    <SafeAreaView style={styles.container}>
      {/* App Bar */}
      <View style={styles.appBar}>
        <Text style={styles.appBarTitle}>
          {activeTab === 'jobs' ? 'Jobs' : activeTab === 'invoices' ? 'Invoices' : 'Quotes'}
        </Text>
      </View>

      <View style={styles.header}>
        <Text style={styles.subtitle}>
          {activeTab === 'jobs' ? `${filteredJobs.length} jobs found` :
           activeTab === 'invoices' ? `${filteredInvoices.length} invoices` :
           `${filteredQuotes.length} quotes`}
        </Text>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'jobs' && styles.activeTab]}
          onPress={() => setActiveTab('jobs')}
        >
          <FileText color={activeTab === 'jobs' ? 'white' : Colors.light.textSecondary} size={20} />
          <Text style={[styles.tabText, activeTab === 'jobs' && styles.activeTabText]}>Jobs</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'invoices' && styles.activeTab]}
          onPress={() => setActiveTab('invoices')}
        >
          <Receipt color={activeTab === 'invoices' ? 'white' : Colors.light.textSecondary} size={20} />
          <Text style={[styles.tabText, activeTab === 'invoices' && styles.activeTabText]}>Invoices</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'quotes' && styles.activeTab]}
          onPress={() => setActiveTab('quotes')}
        >
          <DollarSign color={activeTab === 'quotes' ? 'white' : Colors.light.textSecondary} size={20} />
          <Text style={[styles.tabText, activeTab === 'quotes' && styles.activeTabText]}>Quotes</Text>
        </TouchableOpacity>
      </View>

      {/* Search and Filters */}
      <View style={styles.controlsContainer}>
        <View style={styles.searchContainer}>
          <View style={styles.searchBox}>
            <Search color={Colors.light.textSecondary} size={20} />
            <TextInput
              style={styles.searchInput}
              placeholder={`Search ${activeTab}...`}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholderTextColor={Colors.light.textSecondary}
            />
          </View>
        </View>

        {activeTab === 'jobs' && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterContainer}
          >
            {statusFilters.map((status) => (
              <TouchableOpacity
                key={status}
                style={[
                  styles.filterChip,
                  filterStatus === status && styles.activeFilterChip
                ]}
                onPress={() => setFilterStatus(status)}
              >
                <Text style={[
                  styles.filterChipText,
                  filterStatus === status && styles.activeFilterChipText
                ]}>
                  {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {activeTab === 'jobs' ? (
          // Jobs List
          filteredJobs.map((job) => (
            <TouchableOpacity
              key={job.id}
              style={styles.jobCard}
              activeOpacity={0.7}
              onPress={() => router.push(`/job/${job.id}` as any)}
            >
              <View style={styles.jobHeader}>
                <View style={styles.jobCustomer}>
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>
                      {job.customer.name.split(' ').map(n => n[0]).join('')}
                    </Text>
                  </View>
                  <View style={styles.jobInfo}>
                    <Text style={styles.jobCustomerName}>{job.customer.name}</Text>
                    <Text style={styles.jobType}>{job.type.replace('-', ' ')}</Text>
                  </View>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: getStatusBg(job.status) }]}>
                  <Text style={[styles.statusText, { color: getStatusColor(job.status) }]}>
                    {job.status}
                  </Text>
                </View>
              </View>

              <View style={styles.jobDetails}>
                <View style={styles.jobDetailRow}>
                  <Clock color={Colors.light.textSecondary} size={16} />
                  <Text style={styles.jobDetailText}>
                    {format(new Date(job.scheduledDate), 'MMM dd, yyyy')} at {job.scheduledTime}
                  </Text>
                </View>
                <View style={styles.jobDetailRow}>
                  <MapPin color={Colors.light.textSecondary} size={16} />
                  <Text style={styles.jobDetailText} numberOfLines={1}>{job.address}</Text>
                </View>
              </View>

              <View style={styles.jobFooter}>
                <Text style={styles.jobPrice}>${job.price}</Text>
                {job.technician && (
                  <Text style={styles.technicianText}>{job.technician.name}</Text>
                )}
              </View>
            </TouchableOpacity>
          ))
        ) : activeTab === 'invoices' ? (
          // Invoices List
          filteredInvoices.map((invoice) => (
            <TouchableOpacity
              key={invoice.id}
              style={styles.documentCard}
              activeOpacity={0.7}
              onPress={() => router.push(`/invoice/${invoice.id}` as any)}
            >
              <View style={styles.documentHeader}>
                <View style={styles.documentIcon}>
                  <Receipt color={Colors.primary} size={24} />
                </View>
                <View style={styles.documentInfo}>
                  <Text style={styles.documentTitle}>Invoice #{invoice.id}</Text>
                  <Text style={styles.documentSubtitle}>{invoice.customer.name}</Text>
                </View>
                <View style={[styles.statusBadge, {
                  backgroundColor: invoice.status === 'paid' ? '#D1FAE5' : invoice.status === 'sent' ? '#DBEAFE' : '#FEF3C7'
                }]}>
                  <Text style={[styles.statusText, {
                    color: invoice.status === 'paid' ? Colors.success : invoice.status === 'sent' ? Colors.primary : Colors.warning
                  }]}>
                    {invoice.status}
                  </Text>
                </View>
              </View>

              <View style={styles.documentDetails}>
                <Text style={styles.documentAmount}>${invoice.amount}</Text>
                <Text style={styles.documentDate}>
                  {format(new Date(invoice.date), 'MMM dd, yyyy')}
                </Text>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          // Quotes List
          filteredQuotes.map((quote) => (
            <TouchableOpacity
              key={quote.id}
              style={styles.documentCard}
              activeOpacity={0.7}
              onPress={() => router.push(`/quote/${quote.id}` as any)}
            >
              <View style={styles.documentHeader}>
                <View style={styles.documentIcon}>
                  <DollarSign color={Colors.secondary} size={24} />
                </View>
                <View style={styles.documentInfo}>
                  <Text style={styles.documentTitle}>Quote #{quote.id}</Text>
                  <Text style={styles.documentSubtitle}>{quote.customer.name}</Text>
                </View>
                <View style={[styles.statusBadge, {
                  backgroundColor: quote.status === 'accepted' ? '#D1FAE5' : quote.status === 'sent' ? '#DBEAFE' : '#F3F4F6'
                }]}>
                  <Text style={[styles.statusText, {
                    color: quote.status === 'accepted' ? Colors.success : quote.status === 'sent' ? Colors.primary : Colors.light.textSecondary
                  }]}>
                    {quote.status}
                  </Text>
                </View>
              </View>

              <View style={styles.documentDetails}>
                <Text style={styles.documentAmount}>${quote.amount}</Text>
                <Text style={styles.documentDate}>
                  {format(new Date(quote.date), 'MMM dd, yyyy')}
                </Text>
              </View>
            </TouchableOpacity>
          ))
        )}

        {/* Add Button */}
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => {
            if (activeTab === 'jobs') {
              router.push('/add-job' as any);
            } else if (activeTab === 'invoices') {
              router.push('/add-invoice' as any);
            } else {
              router.push('/add-quote' as any);
            }
          }}
        >
          <Plus color="white" size={24} />
          <Text style={styles.addButtonText}>
            Add {activeTab === 'jobs' ? 'Job' : activeTab === 'invoices' ? 'Invoice' : 'Quote'}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Floating Add Button */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => {
          if (activeTab === 'jobs') {
            router.push('/add-job' as any);
          } else if (activeTab === 'invoices') {
            router.push('/add-invoice' as any);
          } else {
            router.push('/add-quote' as any);
          }
        }}
        activeOpacity={0.8}
      >
        <Plus color="white" size={24} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  appBar: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingTop: Platform.OS === 'ios' ? 50 : 16, // Extra top padding for iOS status bar
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  appBarTitle: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: 'white',
    textAlign: 'center',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: Colors.light.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.light.textSecondary,
    textAlign: 'center',
    fontWeight: '500' as const,
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 16,
    backgroundColor: Colors.light.card,
    borderWidth: 1,
    borderColor: Colors.light.border,
    gap: 8,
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
  activeTab: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
    ...Platform.select({
      ios: {
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.light.textSecondary,
  },
  activeTabText: {
    color: 'white',
  },
  controlsContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  searchContainer: {
    marginBottom: 16,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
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
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: Colors.light.text,
  },
  filterContainer: {
    gap: 12,
    paddingVertical: 4,
  },
  filterChip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 24,
    backgroundColor: Colors.light.card,
    borderWidth: 1,
    borderColor: Colors.light.border,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  activeFilterChip: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
    ...Platform.select({
      ios: {
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: '500' as const,
    color: Colors.light.text,
  },
  activeFilterChipText: {
    color: 'white',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 100, // Extra padding for the add button
  },
  jobCard: {
    backgroundColor: Colors.light.card,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.light.border,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  jobCustomer: {
    flexDirection: 'row',
    flex: 1,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700' as const,
  },
  jobInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  jobCustomerName: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 4,
  },
  jobType: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    textTransform: 'capitalize' as const,
    fontWeight: '500' as const,
  },
  statusBadge: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600' as const,
    textTransform: 'capitalize' as const,
  },
  jobDetails: {
    gap: 12,
    marginBottom: 16,
  },
  jobDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  jobDetailText: {
    fontSize: 15,
    color: Colors.light.textSecondary,
    flex: 1,
    lineHeight: 20,
  },
  jobFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
  },
  jobPrice: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: Colors.success,
  },
  technicianText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    fontWeight: '500' as const,
  },
  documentCard: {
    backgroundColor: Colors.light.card,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.light.border,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  documentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  documentIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.light.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  documentInfo: {
    flex: 1,
  },
  documentTitle: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 4,
  },
  documentSubtitle: {
    fontSize: 15,
    color: Colors.light.textSecondary,
    lineHeight: 20,
  },
  documentDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
  },
  documentAmount: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: Colors.primary,
  },
  documentDate: {
    fontSize: 15,
    color: Colors.light.textSecondary,
  },
  addButton: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 24,
    borderRadius: 16,
    marginTop: 20,
    marginHorizontal: 20,
    gap: 12,
    ...Platform.select({
      ios: {
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  addButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600' as const,
  },
  floatingButton: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
  },
});

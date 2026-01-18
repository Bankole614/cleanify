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
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>
          {activeTab === 'jobs' ? 'Jobs' : activeTab === 'invoices' ? 'Invoices' : 'Quotes'}
        </Text>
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
          <FileText color={activeTab === 'jobs' ? Colors.primary : Colors.light.textSecondary} size={20} />
          <Text style={[styles.tabText, activeTab === 'jobs' && styles.activeTabText]}>Jobs</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'invoices' && styles.activeTab]}
          onPress={() => setActiveTab('invoices')}
        >
          <Receipt color={activeTab === 'invoices' ? Colors.primary : Colors.light.textSecondary} size={20} />
          <Text style={[styles.tabText, activeTab === 'invoices' && styles.activeTabText]}>Invoices</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'quotes' && styles.activeTab]}
          onPress={() => setActiveTab('quotes')}
        >
          <DollarSign color={activeTab === 'quotes' ? Colors.secondary : Colors.light.textSecondary} size={20} />
          <Text style={[styles.tabText, activeTab === 'quotes' && styles.activeTabText]}>Quotes</Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'jobs' && (
        <>
          <View style={styles.searchContainer}>
            <View style={styles.searchBox}>
              <Search color={Colors.light.textSecondary} size={20} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search jobs..."
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholderTextColor={Colors.light.textSecondary}
              />
            </View>
          </View>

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
        </>
      )}

      {activeTab !== 'jobs' && (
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
      )}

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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700' as const,
    color: Colors.light.text,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginTop: 4,
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 8,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: Colors.light.card,
    borderWidth: 1,
    borderColor: Colors.light.border,
    gap: 8,
  },
  activeTab: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.light.textSecondary,
  },
  activeTabText: {
    color: 'white',
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.card,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: Colors.light.text,
  },
  filterContainer: {
    paddingHorizontal: 20,
    gap: 8,
    marginBottom: 16,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.light.card,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  activeFilterChip: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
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
    paddingBottom: 20,
  },
  jobCard: {
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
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
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  jobCustomer: {
    flexDirection: 'row',
    flex: 1,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600' as const,
  },
  jobInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  jobCustomerName: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 2,
  },
  jobType: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    textTransform: 'capitalize' as const,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600' as const,
    textTransform: 'capitalize' as const,
  },
  jobDetails: {
    gap: 8,
    marginBottom: 12,
  },
  jobDetailRow: {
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
  },
  jobPrice: {
    fontSize: 18,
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
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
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
  documentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  documentIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.light.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  documentInfo: {
    flex: 1,
  },
  documentTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 2,
  },
  documentSubtitle: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  documentDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  documentAmount: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.primary,
  },
  documentDate: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  addButton: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginTop: 12,
    gap: 8,
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600' as const,
  },
});

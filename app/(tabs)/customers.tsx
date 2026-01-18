import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useApp } from "@/contexts/AppContext";
import { format } from "date-fns";
import { Search, Mail, Phone, MapPin, Briefcase } from "lucide-react-native";
import Colors from "@/constants/colors";
import { useRouter } from "expo-router";
import { useState } from "react";

export default function CustomersScreen() {
  const { customers, jobs } = useApp();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.phone.includes(searchQuery)
  );

  const getCustomerJobCount = (customerId: string) => {
    return jobs.filter(job => job.customerId === customerId).length;
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Customers</Text>
        <Text style={styles.subtitle}>{filteredCustomers.length} total customers</Text>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <Search color={Colors.light.textSecondary} size={20} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search customers..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={Colors.light.textSecondary}
          />
        </View>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {filteredCustomers.map((customer) => (
          <TouchableOpacity 
            key={customer.id} 
            style={styles.customerCard}
            activeOpacity={0.7}
            onPress={() => router.push(`/customer/${customer.id}` as any)}
          >
            <View style={styles.customerHeader}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {customer.name.split(' ').map(n => n[0]).join('')}
                </Text>
              </View>
              <View style={styles.customerInfo}>
                <Text style={styles.customerName}>{customer.name}</Text>
                <View style={styles.jobsBadge}>
                  <Briefcase color={Colors.light.primary} size={14} />
                  <Text style={styles.jobsCount}>{getCustomerJobCount(customer.id)} jobs</Text>
                </View>
              </View>
            </View>

            <View style={styles.customerDetails}>
              <View style={styles.detailRow}>
                <Mail color={Colors.light.textSecondary} size={16} />
                <Text style={styles.detailText}>{customer.email}</Text>
              </View>
              <View style={styles.detailRow}>
                <Phone color={Colors.light.textSecondary} size={16} />
                <Text style={styles.detailText}>{customer.phone}</Text>
              </View>
              <View style={styles.detailRow}>
                <MapPin color={Colors.light.textSecondary} size={16} />
                <Text style={styles.detailText} numberOfLines={1}>{customer.address}</Text>
              </View>
            </View>

            {customer.lastService && (
              <View style={styles.lastServiceContainer}>
                <Text style={styles.lastServiceText}>
                  Last service: {format(customer.lastService, 'MMM d, yyyy')}
                </Text>
              </View>
            )}

            {customer.notes && (
              <View style={styles.notesContainer}>
                <Text style={styles.notesText} numberOfLines={2}>{customer.notes}</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  customerCard: {
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.light.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  customerHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.light.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: Colors.light.card,
    fontSize: 20,
    fontWeight: '600' as const,
  },
  customerInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  customerName: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 4,
  },
  jobsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  jobsCount: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  customerDetails: {
    gap: 10,
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  detailText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    flex: 1,
  },
  lastServiceContainer: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
  },
  lastServiceText: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    fontStyle: 'italic' as const,
  },
  notesContainer: {
    marginTop: 8,
    padding: 12,
    backgroundColor: Colors.light.background,
    borderRadius: 8,
  },
  notesText: {
    fontSize: 13,
    color: Colors.light.text,
    lineHeight: 18,
  },
});

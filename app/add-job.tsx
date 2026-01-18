import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useApp } from "@/contexts/AppContext";
import { Calendar, Clock, DollarSign, AlignLeft } from "lucide-react-native";
import Colors from "@/constants/colors";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Job, JobType } from "@/types";

export default function AddJobScreen() {
  const { customers, technicians, addJob } = useApp();
  const router = useRouter();

  const [selectedCustomerId, setSelectedCustomerId] = useState<string>('');
  const [selectedTechnicianId, setSelectedTechnicianId] = useState<string>('');
  const [jobType, setJobType] = useState<JobType>('residential');
  const [date, setDate] = useState<string>('');
  const [time, setTime] = useState<string>('');
  const [duration, setDuration] = useState<string>('120');
  const [price, setPrice] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  const jobTypes: JobType[] = ['residential', 'commercial', 'deep-clean', 'move-out'];

  const handleSubmit = () => {
    if (!selectedCustomerId || !date || !time || !price) {
      return;
    }

    const customer = customers.find(c => c.id === selectedCustomerId);
    const technician = technicians.find(t => t.id === selectedTechnicianId);

    if (!customer) return;

    const newJob: Job = {
      id: Date.now().toString(),
      customerId: selectedCustomerId,
      customer,
      technicianId: selectedTechnicianId || undefined,
      technician: technician || undefined,
      status: 'scheduled',
      type: jobType,
      scheduledDate: new Date(date),
      scheduledTime: time,
      duration: parseInt(duration),
      address: customer.address,
      price: parseFloat(price),
      notes,
    };

    addJob(newJob);
    router.back();
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Customer</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.customerScroll}
          >
            {customers.map((customer) => (
              <TouchableOpacity
                key={customer.id}
                style={[
                  styles.customerChip,
                  selectedCustomerId === customer.id && styles.customerChipActive
                ]}
                onPress={() => setSelectedCustomerId(customer.id)}
              >
                <View style={[
                  styles.customerAvatar,
                  selectedCustomerId === customer.id && styles.customerAvatarActive
                ]}>
                  <Text style={[
                    styles.customerAvatarText,
                    selectedCustomerId === customer.id && styles.customerAvatarTextActive
                  ]}>
                    {customer.name.split(' ').map(n => n[0]).join('')}
                  </Text>
                </View>
                <Text style={[
                  styles.customerName,
                  selectedCustomerId === customer.id && styles.customerNameActive
                ]}>{customer.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Job Type</Text>
          <View style={styles.chipContainer}>
            {jobTypes.map((type) => (
              <TouchableOpacity
                key={type}
                style={[
                  styles.typeChip,
                  jobType === type && styles.typeChipActive
                ]}
                onPress={() => setJobType(type)}
              >
                <Text style={[
                  styles.typeChipText,
                  jobType === type && styles.typeChipTextActive
                ]}>
                  {type.replace('-', ' ')}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Technician (Optional)</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.technicianScroll}
          >
            <TouchableOpacity
              style={[
                styles.technicianChip,
                selectedTechnicianId === '' && styles.technicianChipActive
              ]}
              onPress={() => setSelectedTechnicianId('')}
            >
              <Text style={[
                styles.technicianName,
                selectedTechnicianId === '' && styles.technicianNameActive
              ]}>Unassigned</Text>
            </TouchableOpacity>
            {technicians.map((tech) => (
              <TouchableOpacity
                key={tech.id}
                style={[
                  styles.technicianChip,
                  selectedTechnicianId === tech.id && styles.technicianChipActive
                ]}
                onPress={() => setSelectedTechnicianId(tech.id)}
              >
                <View style={[
                  styles.techAvatar,
                  selectedTechnicianId === tech.id && styles.techAvatarActive
                ]}>
                  <Text style={[
                    styles.techAvatarText,
                    selectedTechnicianId === tech.id && styles.techAvatarTextActive
                  ]}>
                    {tech.name.split(' ').map(n => n[0]).join('')}
                  </Text>
                </View>
                <Text style={[
                  styles.technicianName,
                  selectedTechnicianId === tech.id && styles.technicianNameActive
                ]}>{tech.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Schedule</Text>
          <View style={styles.inputRow}>
            <View style={styles.inputContainer}>
              <Calendar color={Colors.light.textSecondary} size={20} />
              <TextInput
                style={styles.input}
                placeholder="Date (YYYY-MM-DD)"
                value={date}
                onChangeText={setDate}
                placeholderTextColor={Colors.light.textSecondary}
              />
            </View>
          </View>
          <View style={styles.inputRow}>
            <View style={styles.inputContainer}>
              <Clock color={Colors.light.textSecondary} size={20} />
              <TextInput
                style={styles.input}
                placeholder="Time (HH:MM AM/PM)"
                value={time}
                onChangeText={setTime}
                placeholderTextColor={Colors.light.textSecondary}
              />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Details</Text>
          <View style={styles.inputRow}>
            <View style={styles.inputContainer}>
              <Clock color={Colors.light.textSecondary} size={20} />
              <TextInput
                style={styles.input}
                placeholder="Duration (minutes)"
                value={duration}
                onChangeText={setDuration}
                keyboardType="numeric"
                placeholderTextColor={Colors.light.textSecondary}
              />
            </View>
          </View>
          <View style={styles.inputRow}>
            <View style={styles.inputContainer}>
              <DollarSign color={Colors.light.textSecondary} size={20} />
              <TextInput
                style={styles.input}
                placeholder="Price"
                value={price}
                onChangeText={setPrice}
                keyboardType="decimal-pad"
                placeholderTextColor={Colors.light.textSecondary}
              />
            </View>
          </View>
          <View style={styles.inputRow}>
            <View style={[styles.inputContainer, styles.textAreaContainer]}>
              <AlignLeft color={Colors.light.textSecondary} size={20} />
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Notes or special instructions"
                value={notes}
                onChangeText={setNotes}
                multiline
                numberOfLines={4}
                placeholderTextColor={Colors.light.textSecondary}
              />
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.cancelButton}
          onPress={() => router.back()}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[
            styles.submitButton,
            (!selectedCustomerId || !date || !time || !price) && styles.submitButtonDisabled
          ]}
          onPress={handleSubmit}
          disabled={!selectedCustomerId || !date || !time || !price}
        >
          <Text style={styles.submitButtonText}>Create Job</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 12,
  },
  customerScroll: {
    maxHeight: 100,
  },
  customerChip: {
    alignItems: 'center',
    marginRight: 16,
    padding: 12,
    borderRadius: 12,
    backgroundColor: Colors.light.card,
    borderWidth: 2,
    borderColor: Colors.light.border,
    minWidth: 80,
  },
  customerChipActive: {
    backgroundColor: '#E0F2FE',
    borderColor: Colors.light.primary,
  },
  customerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.light.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  customerAvatarActive: {
    backgroundColor: Colors.light.primary,
  },
  customerAvatarText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.light.textSecondary,
  },
  customerAvatarTextActive: {
    color: Colors.light.card,
  },
  customerName: {
    fontSize: 12,
    fontWeight: '500' as const,
    color: Colors.light.text,
    textAlign: 'center',
  },
  customerNameActive: {
    color: Colors.light.primary,
    fontWeight: '600' as const,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  typeChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: Colors.light.card,
    borderWidth: 2,
    borderColor: Colors.light.border,
  },
  typeChipActive: {
    backgroundColor: Colors.light.primary,
    borderColor: Colors.light.primary,
  },
  typeChipText: {
    fontSize: 14,
    fontWeight: '500' as const,
    color: Colors.light.text,
    textTransform: 'capitalize' as const,
  },
  typeChipTextActive: {
    color: Colors.light.card,
    fontWeight: '600' as const,
  },
  technicianScroll: {
    maxHeight: 80,
  },
  technicianChip: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
    padding: 12,
    borderRadius: 12,
    backgroundColor: Colors.light.card,
    borderWidth: 2,
    borderColor: Colors.light.border,
  },
  technicianChipActive: {
    backgroundColor: '#E0F2FE',
    borderColor: Colors.light.primary,
  },
  techAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.light.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  techAvatarActive: {
    backgroundColor: Colors.light.secondary,
  },
  techAvatarText: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: Colors.light.textSecondary,
  },
  techAvatarTextActive: {
    color: Colors.light.card,
  },
  technicianName: {
    fontSize: 14,
    fontWeight: '500' as const,
    color: Colors.light.text,
  },
  technicianNameActive: {
    color: Colors.light.primary,
    fontWeight: '600' as const,
  },
  inputRow: {
    marginBottom: 12,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.card,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  textAreaContainer: {
    alignItems: 'flex-start',
    paddingVertical: 14,
  },
  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: Colors.light.text,
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  footer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
    backgroundColor: Colors.light.card,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: Colors.light.background,
    borderWidth: 1,
    borderColor: Colors.light.border,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.light.text,
  },
  submitButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: Colors.light.primary,
    alignItems: 'center',
    shadowColor: Colors.light.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  submitButtonDisabled: {
    backgroundColor: Colors.light.border,
    shadowOpacity: 0,
    elevation: 0,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.light.card,
  },
});

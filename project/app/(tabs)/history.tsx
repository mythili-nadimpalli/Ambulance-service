import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Clock, MapPin, CircleCheck as CheckCircle, Circle as XCircle } from 'lucide-react-native';

const callHistory = [
  {
    id: 'H001',
    patientName: 'Robert Wilson',
    location: '567 Broadway, Center City',
    completedTime: '2 hours ago',
    duration: '23 min',
    status: 'completed',
    priority: 'High',
    medicalInfo: 'Heart attack, transported to General Hospital',
  },
  {
    id: 'H002',
    patientName: 'Lisa Martinez',
    location: '890 First Street, Eastside',
    completedTime: '4 hours ago',
    duration: '18 min',
    status: 'completed',
    priority: 'Medium',
    medicalInfo: 'Broken arm, transported to City Medical',
  },
  {
    id: 'H003',
    patientName: 'David Thompson',
    location: '234 Second Avenue, Westside',
    completedTime: '6 hours ago',
    duration: 'N/A',
    status: 'cancelled',
    priority: 'Low',
    medicalInfo: 'False alarm, patient refused treatment',
  },
  {
    id: 'H004',
    patientName: 'Anna Rodriguez',
    location: '678 Third Street, Southside',
    completedTime: '8 hours ago',
    duration: '31 min',
    status: 'completed',
    priority: 'Critical',
    medicalInfo: 'Stroke, transported to Emergency Hospital',
  },
];

export default function HistoryScreen() {
  const getStatusIcon = (status: string) => {
    return status === 'completed' ? 
      <CheckCircle size={16} color="#059669" /> : 
      <XCircle size={16} color="#DC2626" />;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'critical': return '#DC2626';
      case 'high': return '#EA580C';
      case 'medium': return '#D97706';
      default: return '#059669';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Call History</Text>
        <Text style={styles.subtitle}>Your recent emergency responses</Text>
      </View>

      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {callHistory.map((call) => (
          <View key={call.id} style={styles.historyCard}>
            <View style={styles.historyHeader}>
              <View style={styles.historyHeaderLeft}>
                <Text style={styles.patientName}>{call.patientName}</Text>
                <View style={styles.statusContainer}>
                  {getStatusIcon(call.status)}
                  <Text style={[
                    styles.statusText,
                    { color: call.status === 'completed' ? '#059669' : '#DC2626' }
                  ]}>
                    {call.status === 'completed' ? 'Completed' : 'Cancelled'}
                  </Text>
                </View>
              </View>
              <View style={styles.historyHeaderRight}>
                <Text style={styles.timeText}>{call.completedTime}</Text>
                <View style={styles.priorityBadge}>
                  <View 
                    style={[
                      styles.priorityDot, 
                      { backgroundColor: getPriorityColor(call.priority) }
                    ]} 
                  />
                  <Text style={styles.priorityText}>{call.priority}</Text>
                </View>
              </View>
            </View>

            <View style={styles.historyDetails}>
              <View style={styles.detailRow}>
                <MapPin size={16} color="#6B7280" />
                <Text style={styles.locationText}>{call.location}</Text>
              </View>
              
              <View style={styles.detailRow}>
                <Clock size={16} color="#6B7280" />
                <Text style={styles.durationText}>
                  Duration: {call.duration}
                </Text>
              </View>

              <View style={styles.medicalInfoContainer}>
                <Text style={styles.medicalInfoLabel}>Medical Information:</Text>
                <Text style={styles.medicalInfoText}>{call.medicalInfo}</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 4,
  },
  scrollContainer: {
    flex: 1,
    paddingHorizontal: 24,
  },
  historyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  historyHeaderLeft: {
    flex: 1,
  },
  historyHeaderRight: {
    alignItems: 'flex-end',
  },
  patientName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  timeText: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 8,
  },
  priorityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  priorityDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  priorityText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  historyDetails: {
    gap: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  locationText: {
    flex: 1,
    fontSize: 14,
    color: '#374151',
  },
  durationText: {
    fontSize: 14,
    color: '#374151',
  },
  medicalInfoContainer: {
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#6B7280',
  },
  medicalInfoLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4B5563',
    marginBottom: 4,
  },
  medicalInfoText: {
    fontSize: 14,
    color: '#374151',
  },
});
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Power, Activity } from 'lucide-react-native';

interface Props {
  status: string;
  statusText: string;
  statusColor: string;
  onToggleStatus: () => void;
}

export default function DriverStatusCard({ status, statusText, statusColor, onToggleStatus }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.statusCard}>
        <View style={styles.statusHeader}>
          <View style={styles.statusIndicator}>
            <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
            <Activity size={20} color={statusColor} />
          </View>
          <Text style={styles.statusTitle}>Driver Status</Text>
        </View>
        
        <Text style={[styles.statusText, { color: statusColor }]}>
          {statusText}
        </Text>

        <TouchableOpacity
          style={[
            styles.toggleButton,
            { 
              backgroundColor: status === 'offline' ? '#059669' : '#DC2626',
            }
          ]}
          onPress={onToggleStatus}
        >
          <Power size={20} color="#FFFFFF" />
          <Text style={styles.toggleButtonText}>
            {status === 'offline' ? 'Go Online' : 'Go Offline'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    marginTop: 20,
  },
  statusCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 20,
    textAlign: 'center',
  },
  toggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    paddingVertical: 16,
    gap: 8,
  },
  toggleButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
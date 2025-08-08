import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Animated,
  Dimensions,
} from 'react-native';
import { MapPin, TriangleAlert as AlertTriangle, Navigation, X } from 'lucide-react-native';

const { width } = Dimensions.get('window');

interface CallData {
  id: string;
  patientName: string;
  location: string;
  distance: string;
  priority: string;
  medicalInfo: string;
  coordinates: { lat: number; lng: number };
}

interface Props {
  visible: boolean;
  callData: CallData | null;
  onAcknowledge: () => void;
}

export default function CallNotification({ visible, callData, onAcknowledge }: Props) {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (visible) {
      // Scale in animation
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        tension: 150,
        friction: 8,
      }).start();

      // Pulse animation for urgency
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.05,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();

      // Auto-acknowledge after 10 seconds
      const timer = setTimeout(() => {
        onAcknowledge();
      }, 10000);

      return () => clearTimeout(timer);
    } else {
      scaleAnim.setValue(0);
      pulseAnim.setValue(1);
    }
  }, [visible]);

  if (!callData) return null;

  const getPriorityColor = () => {
    switch (callData.priority.toLowerCase()) {
      case 'critical': return '#DC2626';
      case 'high': return '#EA580C';
      default: return '#D97706';
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <Animated.View 
          style={[
            styles.notificationContainer,
            {
              transform: [
                { scale: scaleAnim },
                { scale: pulseAnim }
              ]
            }
          ]}
        >
          <View style={styles.header}>
            <View style={styles.emergencyIndicator}>
              <AlertTriangle size={24} color="#FFFFFF" />
            </View>
            <View style={styles.headerText}>
              <Text style={styles.title}>CALL ASSIGNED</Text>
              <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor() }]}>
                <Text style={styles.priorityText}>{callData.priority.toUpperCase()} PRIORITY</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.closeButton} onPress={onAcknowledge}>
              <X size={20} color="#6B7280" />
            </TouchableOpacity>
          </View>

          <View style={styles.patientInfo}>
            <Text style={styles.patientName}>{callData.patientName}</Text>
            <View style={styles.locationContainer}>
              <MapPin size={16} color="#6B7280" />
              <Text style={styles.locationText}>{callData.location}</Text>
            </View>
            <View style={styles.distanceContainer}>
              <Navigation size={16} color="#6B7280" />
              <Text style={styles.distanceText}>{callData.distance} away</Text>
            </View>
          </View>

          <View style={styles.medicalContainer}>
            <Text style={styles.medicalLabel}>Medical Information:</Text>
            <Text style={styles.medicalText}>{callData.medicalInfo}</Text>
          </View>

          <TouchableOpacity style={styles.acknowledgeButton} onPress={onAcknowledge}>
            <AlertTriangle size={20} color="#FFFFFF" />
            <Text style={styles.acknowledgeButtonText}>Acknowledge & Proceed</Text>
          </TouchableOpacity>

          <Text style={styles.autoText}>Auto-proceeding in 10 seconds</Text>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  notificationContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    width: width - 48,
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  emergencyIndicator: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
  },
  priorityBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
  },
  priorityText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  patientInfo: {
    marginBottom: 20,
  },
  patientName: {
    fontSize: 22,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 16,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  locationText: {
    fontSize: 16,
    color: '#374151',
    flex: 1,
  },
  distanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  distanceText: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '500',
  },
  medicalContainer: {
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderLeftWidth: 4,
    borderLeftColor: '#DC2626',
  },
  medicalLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#991B1B',
    marginBottom: 8,
  },
  medicalText: {
    fontSize: 16,
    color: '#7F1D1D',
    lineHeight: 22,
  },
  acknowledgeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#DC2626',
    borderRadius: 16,
    paddingVertical: 16,
    gap: 8,
    marginBottom: 12,
  },
  acknowledgeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  autoText: {
    textAlign: 'center',
    fontSize: 12,
    color: '#6B7280',
    fontStyle: 'italic',
  },
});

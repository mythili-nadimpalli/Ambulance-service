import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Animated,
  Dimensions,
  Platform,
} from 'react-native';
import { Phone, PhoneOff, MapPin, Clock, TriangleAlert as AlertTriangle, Navigation } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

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
  onAccept: () => void;
  onDecline: () => void;
}

export default function IncomingCallAlert({ visible, callData, onAccept, onDecline }: Props) {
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
            styles.alertContainer,
            {
              transform: [
                { scale: scaleAnim },
                { scale: pulseAnim }
              ]
            }
          ]}
        >
          <View style={styles.alertHeader}>
            <View style={styles.emergencyIndicator}>
              <AlertTriangle size={24} color="#FFFFFF" />
            </View>
            <Text style={styles.alertTitle}>EMERGENCY CALL</Text>
            <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor() }]}>
              <Text style={styles.priorityText}>{callData.priority.toUpperCase()}</Text>
            </View>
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

          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.declineButton} onPress={onDecline}>
              <PhoneOff size={24} color="#FFFFFF" />
              <Text style={styles.declineButtonText}>Decline</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.acceptButton} onPress={onAccept}>
              <Phone size={24} color="#FFFFFF" />
              <Text style={styles.acceptButtonText}>Accept</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.timeoutText}>Auto-decline in 30 seconds</Text>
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
  alertContainer: {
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
  alertHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  emergencyIndicator: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  alertTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  priorityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  patientInfo: {
    marginBottom: 20,
  },
  patientName: {
    fontSize: 24,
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
  actionButtons: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  declineButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6B7280',
    borderRadius: 16,
    paddingVertical: 16,
    gap: 8,
  },
  declineButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  acceptButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#059669',
    borderRadius: 16,
    paddingVertical: 16,
    gap: 8,
  },
  acceptButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  timeoutText: {
    textAlign: 'center',
    fontSize: 12,
    color: '#6B7280',
    fontStyle: 'italic',
  },
  profileItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  profileItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  profileItemTitle: {
    fontSize: 16,
    color: '#374151',
  },
  profileItemValue: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
});
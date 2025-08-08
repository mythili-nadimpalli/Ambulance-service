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
import { 
  Navigation, 
  MapPin, 
  Phone, 
  X, 
  Hospital,
  Clock,
  Route
} from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

interface NavigationData {
  patientLocation: string;
  hospitalName: string;
  hospitalAddress: string;
  estimatedTime: string;
  distance: string;
  patientName: string;
}

interface Props {
  visible: boolean;
  navigationData: NavigationData | null;
  onClose: () => void;
  onStartNavigation: () => void;
  onCallHospital: () => void;
}

export default function NavigationModal({ 
  visible, 
  navigationData, 
  onClose, 
  onStartNavigation,
  onCallHospital 
}: Props) {
  const scaleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        tension: 150,
        friction: 8,
      }).start();
    } else {
      scaleAnim.setValue(0);
    }
  }, [visible]);

  if (!navigationData) return null;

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
            styles.modalContainer,
            {
              transform: [{ scale: scaleAnim }]
            }
          ]}
        >
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Hospital size={24} color="#DC2626" />
              <Text style={styles.title}>Navigate to Hospital</Text>
            </View>
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <X size={20} color="#6B7280" />
            </TouchableOpacity>
          </View>

          {/* Map Placeholder */}
          <View style={styles.mapContainer}>
            <View style={styles.mapPlaceholder}>
              <View style={styles.routeLine} />
              
              {/* Patient Location Marker */}
              <View style={[styles.marker, styles.patientMarker]}>
                <MapPin size={16} color="#FFFFFF" />
              </View>
              
              {/* Hospital Marker */}
              <View style={[styles.marker, styles.hospitalMarker]}>
                <Hospital size={16} color="#FFFFFF" />
              </View>
              
              {/* Route Info Overlay */}
              <View style={styles.routeInfo}>
                <View style={styles.routeInfoItem}>
                  <Clock size={14} color="#059669" />
                  <Text style={styles.routeInfoText}>{navigationData.estimatedTime}</Text>
                </View>
                <View style={styles.routeInfoItem}>
                  <Route size={14} color="#059669" />
                  <Text style={styles.routeInfoText}>{navigationData.distance}</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Location Details */}
          <View style={styles.locationDetails}>
            <View style={styles.locationSection}>
              <Text style={styles.locationLabel}>Patient Location</Text>
              <Text style={styles.locationText}>{navigationData.patientLocation}</Text>
              <Text style={styles.patientText}>Patient: {navigationData.patientName}</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.locationSection}>
              <Text style={styles.locationLabel}>Destination Hospital</Text>
              <Text style={styles.hospitalName}>{navigationData.hospitalName}</Text>
              <Text style={styles.hospitalAddress}>{navigationData.hospitalAddress}</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.callButton} onPress={onCallHospital}>
              <Phone size={20} color="#FFFFFF" />
              <Text style={styles.callButtonText}>Call Hospital</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.navigateButton} onPress={onStartNavigation}>
              <Navigation size={20} color="#FFFFFF" />
              <Text style={styles.navigateButtonText}>Start Navigation</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.emergencyNote}>
            Emergency route optimized for fastest arrival time
          </Text>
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
    paddingHorizontal: 20,
  },
  modalContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    width: width - 40,
    maxWidth: 420,
    maxHeight: height * 0.85,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapContainer: {
    height: 200,
    margin: 20,
    borderRadius: 12,
    overflow: 'hidden',
  },
  mapPlaceholder: {
    flex: 1,
    backgroundColor: '#F0F9FF',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  routeLine: {
    position: 'absolute',
    top: '30%',
    left: '20%',
    right: '20%',
    height: 3,
    backgroundColor: '#1D4ED8',
    borderRadius: 2,
    transform: [{ rotate: '15deg' }],
  },
  marker: {
    position: 'absolute',
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  patientMarker: {
    backgroundColor: '#DC2626',
    top: '25%',
    left: '15%',
  },
  hospitalMarker: {
    backgroundColor: '#059669',
    bottom: '25%',
    right: '15%',
  },
  routeInfo: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 8,
    padding: 8,
    gap: 4,
  },
  routeInfoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  routeInfoText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#059669',
  },
  locationDetails: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  locationSection: {
    marginBottom: 16,
  },
  locationLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  locationText: {
    fontSize: 16,
    color: '#111827',
    marginBottom: 4,
  },
  patientText: {
    fontSize: 14,
    color: '#DC2626',
    fontWeight: '500',
  },
  hospitalName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  hospitalAddress: {
    fontSize: 14,
    color: '#6B7280',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 16,
  },
  actionButtons: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 16,
  },
  callButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1D4ED8',
    borderRadius: 12,
    paddingVertical: 14,
    gap: 8,
  },
  callButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  navigateButton: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#059669',
    borderRadius: 12,
    paddingVertical: 14,
    gap: 8,
  },
  navigateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  emergencyNote: {
    textAlign: 'center',
    fontSize: 12,
    color: '#6B7280',
    fontStyle: 'italic',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
});
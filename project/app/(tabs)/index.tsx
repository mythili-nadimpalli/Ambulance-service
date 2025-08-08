import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  Dimensions,
} from 'react-native';
import { Navigation, TriangleAlert as AlertTriangle } from 'lucide-react-native';
import CallNotification from '@/components/CallNotification';
import NavigationModal from '@/components/NavigationModal';
import DriverStatusCard from '@/components/DriverStatusCard';
import StatsCard from '@/components/StatsCard';

const { width } = Dimensions.get('window');

type DriverStatus = 'offline' | 'available' | 'busy' | 'en-route';

export default function DashboardScreen() {
  const [status, setStatus] = useState<DriverStatus>('offline');
  const [showNavigation, setShowNavigation] = useState(false);
  const [showCallNotification, setShowCallNotification] = useState(false);
  const [navigationData, setNavigationData] = useState(null);
  const [callData, setCallData] = useState(null);

  // Simulate incoming call assignments from dispatch
  useEffect(() => {
    if (status === 'available') {
      const timer = setTimeout(() => {
        const mockCall = {
          id: '12345',
          patientName: 'John Doe',
          location: '123 Main St, Downtown',
          distance: '2.4 km',
          priority: 'High',
          medicalInfo: 'Chest pain, conscious and responsive',
          coordinates: { lat: 40.7128, lng: -74.0060 },
        };
        setCallData(mockCall);
        setShowCallNotification(true);
      }, 8000);

      return () => clearTimeout(timer);
    }
  }, [status]);

  const toggleStatus = () => {
    if (status === 'offline') {
      setStatus('available');
    } else {
      setStatus('offline');
    }
  };

  const handleCallAssignment = () => {
    setShowCallNotification(false);
    setStatus('en-route');
    
    // Set navigation data for hospital route
    const mockNavigationData = {
      patientLocation: callData?.location || '123 Main St, Downtown',
      hospitalName: 'General Emergency Hospital',
      hospitalAddress: '456 Hospital Drive, Medical District',
      estimatedTime: '8 min',
      distance: '3.2 km',
      patientName: callData?.patientName || 'John Doe',
    };
    
    setNavigationData(mockNavigationData);
    setShowNavigation(true);
  };

  const handleStartNavigation = () => {
    setShowNavigation(false);
    Alert.alert('Navigation Started', 'Opening GPS navigation to hospital...');
  };

  const handleCallHospital = () => {
    Alert.alert('Calling Hospital', 'Connecting to General Emergency Hospital...');
  };

  const handleCloseNavigation = () => {
    setShowNavigation(false);
  };

  const getStatusColor = () => {
    switch (status) {
      case 'available': return '#059669';
      case 'busy': return '#DC2626';
      case 'en-route': return '#EA580C';
      default: return '#6B7280';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'available': return 'Available for Dispatch';
      case 'busy': return 'Busy - On Call';
      case 'en-route': return 'En Route to Patient';
      default: return 'Offline';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Good morning, Driver</Text>
        <Text style={styles.driverId}>ID: AMB-001</Text>
      </View>

      <DriverStatusCard 
        status={status}
        statusText={getStatusText()}
        statusColor={getStatusColor()}
        onToggleStatus={toggleStatus}
      />

      <View style={styles.statsContainer}>
        <StatsCard title="Today's Calls" value="12" icon="phone" />
        <StatsCard title="Response Time" value="4.2 min" icon="clock" />
        <StatsCard title="Distance" value="58 km" icon="navigation" />
      </View>

      {status === 'available' && (
        <View style={styles.waitingContainer}>
          <View style={styles.pulseContainer}>
            <View style={[styles.pulse, styles.pulse1]} />
            <View style={[styles.pulse, styles.pulse2]} />
            <View style={[styles.pulse, styles.pulse3]} />
            <AlertTriangle size={32} color="#059669" />
          </View>
          <Text style={styles.waitingText}>Ready for dispatch...</Text>
          <Text style={styles.waitingSubtext}>Waiting for dispatch assignment from control center</Text>
        </View>
      )}

      {status === 'en-route' && (
        <View style={styles.dispatchContainer}>
          <Text style={styles.dispatchTitle}>Active Emergency</Text>
          <View style={styles.patientInfo}>
            <Text style={styles.patientName}>{callData?.patientName || 'Patient Assignment'}</Text>
            <Text style={styles.patientLocation}>{callData?.location || 'Location will be provided by dispatch'}</Text>
            <Text style={styles.medicalInfo}>{callData?.medicalInfo || 'Medical details from control center'}</Text>
          </View>
          <TouchableOpacity 
            style={styles.navigationButton}
            onPress={() => setShowNavigation(true)}
          >
            <Navigation size={20} color="#FFFFFF" />
            <Text style={styles.navigationButtonText}>View Route to Hospital</Text>
          </TouchableOpacity>
        </View>
      )}

      <CallNotification
        visible={showCallNotification}
        callData={callData}
        onAcknowledge={handleCallAssignment}
      />

      <NavigationModal
        visible={showNavigation}
        navigationData={navigationData}
        onClose={handleCloseNavigation}
        onStartNavigation={handleStartNavigation}
        onCallHospital={handleCallHospital}
      />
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
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },
  driverId: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginTop: 20,
    gap: 12,
  },
  waitingContainer: {
    alignItems: 'center',
    marginTop: 40,
    paddingHorizontal: 24,
  },
  pulseContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    width: 80,
    height: 80,
    marginBottom: 20,
  },
  pulse: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: '#059669',
    borderRadius: 40,
    opacity: 0.6,
  },
  pulse1: {
    width: 60,
    height: 60,
    animation: 'pulse 2s infinite',
  },
  pulse2: {
    width: 80,
    height: 80,
    animation: 'pulse 2s infinite 0.5s',
  },
  pulse3: {
    width: 100,
    height: 100,
    animation: 'pulse 2s infinite 1s',
  },
  waitingText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
  },
  waitingSubtext: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 8,
  },
  dispatchContainer: {
    margin: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#DC2626',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  dispatchTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#DC2626',
    marginBottom: 16,
  },
  patientInfo: {
    marginBottom: 20,
  },
  patientName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  patientLocation: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 8,
  },
  medicalInfo: {
    fontSize: 14,
    color: '#DC2626',
    fontWeight: '500',
  },
  navigationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1D4ED8',
    borderRadius: 12,
    paddingVertical: 14,
    gap: 8,
  },
  navigationButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

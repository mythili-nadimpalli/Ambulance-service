import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { Phone, Clock, Navigation } from 'lucide-react-native';

interface Props {
  title: string;
  value: string;
  icon: 'phone' | 'clock' | 'navigation';
}

export default function StatsCard({ title, value, icon }: Props) {
  const getIcon = () => {
    switch (icon) {
      case 'phone': return <Phone size={20} color="#1D4ED8" />;
      case 'clock': return <Clock size={20} color="#1D4ED8" />;
      case 'navigation': return <Navigation size={20} color="#1D4ED8" />;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        {getIcon()}
      </View>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EBF4FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  value: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  title: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    fontWeight: '500',
  },
});
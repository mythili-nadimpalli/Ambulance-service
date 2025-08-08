import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Switch,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Bell, 
  Shield, 
  Settings, 
  LogOut,
  Truck,
  Award
} from 'lucide-react-native';

export default function ProfileScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [autoAcceptEnabled, setAutoAcceptEnabled] = useState(false);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: () => router.replace('/login')
        },
      ]
    );
  };

  const ProfileItem = ({ icon, title, value, onPress }: any) => (
    <TouchableOpacity style={styles.profileItem} onPress={onPress}>
      <View style={styles.profileItemLeft}>
        {icon}
        <Text style={styles.profileItemTitle}>{title}</Text>
      </View>
      {value && <Text style={styles.profileItemValue}>{value}</Text>}
    </TouchableOpacity>
  );

  const SettingsItem = ({ icon, title, value, onToggle, showSwitch = false }: any) => (
    <View style={styles.settingsItem}>
      <View style={styles.profileItemLeft}>
        {icon}
        <Text style={styles.profileItemTitle}>{title}</Text>
      </View>
      {showSwitch ? (
        <Switch
          value={value}
          onValueChange={onToggle}
          trackColor={{ false: '#E5E7EB', true: '#059669' }}
          thumbColor={value ? '#FFFFFF' : '#FFFFFF'}
        />
      ) : (
        value && <Text style={styles.profileItemValue}>{value}</Text>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <User size={32} color="#FFFFFF" />
          </View>
          <View style={styles.driverInfo}>
            <Text style={styles.driverName}>Alex Johnson</Text>
            <Text style={styles.driverId}>Driver ID: AMB-001</Text>
            <View style={styles.ratingContainer}>
              <Award size={16} color="#EAB308" />
              <Text style={styles.rating}>4.9 • 1,247 calls</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Personal Information</Text>
        <ProfileItem
          icon={<Phone size={20} color="#6B7280" />}
          title="Phone Number"
          value="+1 (555) 123-4567"
        />
        <ProfileItem
          icon={<Mail size={20} color="#6B7280" />}
          title="Email Address"
          value="alex.johnson@emergency.com"
        />
        <ProfileItem
          icon={<MapPin size={20} color="#6B7280" />}
          title="Base Location"
          value="Central Emergency Station"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Vehicle Information</Text>
        <ProfileItem
          icon={<Truck size={20} color="#6B7280" />}
          title="Vehicle ID"
          value="AMB-Unit-007"
        />
        <ProfileItem
          icon={<Shield size={20} color="#6B7280" />}
          title="License Status"
          value="Active • Expires 12/2025"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Settings</Text>
        <SettingsItem
          icon={<Bell size={20} color="#6B7280" />}
          title="Emergency Notifications"
          value={notificationsEnabled}
          onToggle={setNotificationsEnabled}
          showSwitch={true}
        />
        <SettingsItem
          icon={<Settings size={20} color="#6B7280" />}
          title="Auto-Accept High Priority"
          value={autoAcceptEnabled}
          onToggle={setAutoAcceptEnabled}
          showSwitch={true}
        />
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <LogOut size={20} color="#DC2626" />
        <Text style={styles.logoutButtonText}>Logout</Text>
      </TouchableOpacity>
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
  avatarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
  },
  driverInfo: {
    flex: 1,
  },
  driverName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  driverId: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },
  section: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 24,
    marginBottom: 16,
    borderRadius: 16,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  profileItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F9FAFB',
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F9FAFB',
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
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 24,
    marginTop: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: '#FCA5A5',
  },
  logoutButtonText: {
    color: '#DC2626',
    fontSize: 16,
    fontWeight: '600',
  },
});
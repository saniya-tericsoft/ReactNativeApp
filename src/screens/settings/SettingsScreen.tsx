import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';

export const SettingsScreen: React.FC = () => {
  const [settings, setSettings] = useState({
    darkMode: false,
    notifications: true,
    locationServices: true,
    analytics: false,
    autoSync: true,
    biometricAuth: false,
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const settingSections = [
    {
      title: 'Appearance',
      items: [
        {
          id: 'darkMode',
          title: 'Dark Mode',
          description: 'Switch to dark theme',
          type: 'switch',
          icon: '🌙',
        },
      ],
    },
    {
      title: 'Privacy & Security',
      items: [
        {
          id: 'notifications',
          title: 'Push Notifications',
          description: 'Receive push notifications',
          type: 'switch',
          icon: '🔔',
        },
        {
          id: 'locationServices',
          title: 'Location Services',
          description: 'Allow app to access location',
          type: 'switch',
          icon: '📍',
        },
        {
          id: 'biometricAuth',
          title: 'Biometric Authentication',
          description: 'Use fingerprint or face ID',
          type: 'switch',
          icon: '👆',
        },
      ],
    },
    {
      title: 'Data & Storage',
      items: [
        {
          id: 'analytics',
          title: 'Analytics',
          description: 'Help improve the app',
          type: 'switch',
          icon: '📊',
        },
        {
          id: 'autoSync',
          title: 'Auto Sync',
          description: 'Automatically sync data',
          type: 'switch',
          icon: '🔄',
        },
      ],
    },
    {
      title: 'Account',
      items: [
        {
          id: 'account',
          title: 'Account Settings',
          description: 'Manage your account',
          type: 'navigate',
          icon: '👤',
          onPress: () => Alert.alert('Info', 'Account Settings functionality would be implemented here'),
        },
        {
          id: 'privacy',
          title: 'Privacy Policy',
          description: 'Read our privacy policy',
          type: 'navigate',
          icon: '🔒',
          onPress: () => Alert.alert('Info', 'Privacy Policy functionality would be implemented here'),
        },
        {
          id: 'terms',
          title: 'Terms of Service',
          description: 'Read our terms of service',
          type: 'navigate',
          icon: '📄',
          onPress: () => Alert.alert('Info', 'Terms of Service functionality would be implemented here'),
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          id: 'help',
          title: 'Help Center',
          description: 'Get help and support',
          type: 'navigate',
          icon: '❓',
          onPress: () => Alert.alert('Info', 'Help Center functionality would be implemented here'),
        },
        {
          id: 'contact',
          title: 'Contact Us',
          description: 'Get in touch with us',
          type: 'navigate',
          icon: '📧',
          onPress: () => Alert.alert('Info', 'Contact Us functionality would be implemented here'),
        },
        {
          id: 'feedback',
          title: 'Send Feedback',
          description: 'Share your thoughts',
          type: 'navigate',
          icon: '💬',
          onPress: () => Alert.alert('Info', 'Send Feedback functionality would be implemented here'),
        },
      ],
    },
  ];

  const renderSettingItem = (item: any) => {
    if (item.type === 'switch') {
      return (
        <View style={styles.settingItem}>
          <View style={styles.settingContent}>
            <View style={styles.settingIcon}>
              <Text style={styles.settingIconText}>{item.icon}</Text>
            </View>
            <View style={styles.settingText}>
              <Text style={styles.settingTitle}>{item.title}</Text>
              <Text style={styles.settingDescription}>{item.description}</Text>
            </View>
          </View>
          <Switch
            value={settings[item.id as keyof typeof settings]}
            onValueChange={() => toggleSetting(item.id)}
            trackColor={{ false: '#E5E5EA', true: '#007AFF' }}
            thumbColor={settings[item.id as keyof typeof settings] ? '#fff' : '#f4f3f4'}
          />
        </View>
      );
    }

    return (
      <TouchableOpacity
        style={styles.settingItem}
        onPress={item.onPress}
        activeOpacity={0.7}
      >
        <View style={styles.settingContent}>
          <View style={styles.settingIcon}>
            <Text style={styles.settingIconText}>{item.icon}</Text>
          </View>
          <View style={styles.settingText}>
            <Text style={styles.settingTitle}>{item.title}</Text>
            <Text style={styles.settingDescription}>{item.description}</Text>
          </View>
        </View>
        <Text style={styles.settingArrow}>›</Text>
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>Customize your experience</Text>
      </View>

      {settingSections.map((section, sectionIndex) => (
        <View key={sectionIndex} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          <View style={styles.sectionContainer}>
            {section.items.map((item, itemIndex) => (
              <View key={item.id}>
                {renderSettingItem(item)}
                {itemIndex < section.items.length - 1 && <View style={styles.separator} />}
              </View>
            ))}
          </View>
        </View>
      ))}

      <View style={styles.section}>
        <TouchableOpacity
          style={styles.dangerButton}
          onPress={() => Alert.alert('Delete Account', 'Are you sure you want to delete your account? This action cannot be undone.', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Delete', style: 'destructive' },
          ])}
          activeOpacity={0.7}
        >
          <Text style={styles.dangerButtonText}>Delete Account</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>App Version 1.0.0</Text>
        <Text style={styles.footerText}>© 2024 Your Company</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 24,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  sectionContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  settingContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingIconText: {
    fontSize: 16,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  settingArrow: {
    fontSize: 20,
    color: '#ccc',
    marginLeft: 8,
  },
  separator: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginLeft: 44,
  },
  dangerButton: {
    backgroundColor: '#FF3B30',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  dangerButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  footer: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  footerText: {
    fontSize: 14,
    color: '#999',
    marginBottom: 4,
  },
});

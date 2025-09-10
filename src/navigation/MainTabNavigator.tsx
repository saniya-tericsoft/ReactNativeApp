import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { HomeScreen } from '../screens/home';
import { SearchScreen } from '../screens/search';
import { NotificationsScreen } from '../screens/notifications';
import { ProfileScreen } from '../screens/profile';
import { CartScreen } from '../screens/cart';
import { useAppSelector } from '../store/hooks';

type TabName = 'Home' | 'Search' | 'Notifications' | 'Profile' | 'Cart';

interface MainTabNavigatorProps {
  onLogout?: () => void;
}

export const MainTabNavigator: React.FC<MainTabNavigatorProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<TabName>('Home');
  const { totalItems } = useAppSelector(state => state.cart);

  const tabs = [
    { name: 'Home' as TabName, icon: '🏠', label: 'Home' },
    { name: 'Search' as TabName, icon: '🔍', label: 'Search' },
    { name: 'Notifications' as TabName, icon: '🔔', label: 'Notifications' },
    { name: 'Profile' as TabName, icon: '👤', label: 'Profile' },
    { name: 'Cart' as TabName, icon: '🛒', label: 'Cart', badge: totalItems },
  ];

  const renderScreen = () => {
    switch (activeTab) {
      case 'Home':
        return <HomeScreen />;
      case 'Search':
        return <SearchScreen />;
      case 'Notifications':
        return <NotificationsScreen />;
      case 'Profile':
        return <ProfileScreen onLogout={onLogout} />;
      case 'Cart':
        return <CartScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.screenContainer}>
        {renderScreen()}
      </View>
      <View style={styles.tabBar}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.name}
            style={[
              styles.tab,
              activeTab === tab.name && styles.activeTab,
            ]}
            onPress={() => setActiveTab(tab.name)}
            activeOpacity={0.7}
          >
            <View style={styles.tabIconContainer}>
              <Text
                style={[
                  styles.tabIcon,
                  activeTab === tab.name && styles.activeTabIcon,
                ]}
              >
                {tab.icon}
              </Text>
              {tab.badge && tab.badge > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>
                    {tab.badge > 99 ? '99+' : tab.badge}
                  </Text>
                </View>
              )}
            </View>
            <Text
              style={[
                styles.tabLabel,
                activeTab === tab.name && styles.activeTabLabel,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  screenContainer: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
    paddingBottom: 8,
    paddingTop: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  activeTab: {
    backgroundColor: '#f0f8ff',
    borderRadius: 8,
    marginHorizontal: 2,
  },
  tabIconContainer: {
    position: 'relative',
    marginBottom: 4,
  },
  tabIcon: {
    fontSize: 20,
    color: '#8E8E93',
  },
  activeTabIcon: {
    color: '#007AFF',
  },
  badge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#FF3B30',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '500',
    color: '#8E8E93',
    textAlign: 'center',
  },
  activeTabLabel: {
    color: '#007AFF',
    fontWeight: '600',
  },
});

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';

export const SearchScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [recentSearches] = useState([
    'React Native',
    'TypeScript',
    'Mobile Development',
    'UI/UX Design',
    'JavaScript',
  ]);

  const [suggestions] = useState([
    { id: 1, title: 'React Native Tutorial', category: 'Tutorial' },
    { id: 2, title: 'TypeScript Best Practices', category: 'Guide' },
    { id: 3, title: 'Mobile App Design', category: 'Design' },
    { id: 4, title: 'JavaScript Fundamentals', category: 'Course' },
    { id: 5, title: 'UI Components Library', category: 'Resource' },
  ]);

  const [trendingTopics] = useState([
    { id: 1, title: 'React Native 0.72', count: '2.3k' },
    { id: 2, title: 'TypeScript 5.0', count: '1.8k' },
    { id: 3, title: 'Mobile Performance', count: '1.5k' },
    { id: 4, title: 'UI Design Trends', count: '1.2k' },
  ]);

  const renderSuggestionItem = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.suggestionItem} activeOpacity={0.7}>
      <View style={styles.suggestionContent}>
        <Text style={styles.suggestionTitle}>{item.title}</Text>
        <Text style={styles.suggestionCategory}>{item.category}</Text>
      </View>
      <Text style={styles.suggestionArrow}>›</Text>
    </TouchableOpacity>
  );

  const renderTrendingItem = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.trendingItem} activeOpacity={0.7}>
      <Text style={styles.trendingTitle}>{item.title}</Text>
      <Text style={styles.trendingCount}>{item.count} searches</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Search</Text>
        <Text style={styles.subtitle}>Find what you're looking for</Text>
      </View>

      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search for anything..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#999"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              style={styles.clearButton}
              onPress={() => setSearchQuery('')}
            >
              <Text style={styles.clearButtonText}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {searchQuery.length === 0 ? (
          <>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recent Searches</Text>
              <View style={styles.recentSearchesContainer}>
                {recentSearches.map((search, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.recentSearchItem}
                    onPress={() => setSearchQuery(search)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.recentSearchIcon}>🕒</Text>
                    <Text style={styles.recentSearchText}>{search}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Trending Topics</Text>
              <FlatList
                data={trendingTopics}
                renderItem={renderTrendingItem}
                keyExtractor={(item) => item.id.toString()}
                scrollEnabled={false}
              />
            </View>
          </>
        ) : (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Search Results</Text>
            <FlatList
              data={suggestions}
              renderItem={renderSuggestionItem}
              keyExtractor={(item) => item.id.toString()}
              scrollEnabled={false}
            />
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <View style={styles.categoriesGrid}>
            <TouchableOpacity style={styles.categoryCard} activeOpacity={0.7}>
              <Text style={styles.categoryIcon}>📱</Text>
              <Text style={styles.categoryTitle}>Mobile</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.categoryCard} activeOpacity={0.7}>
              <Text style={styles.categoryIcon}>💻</Text>
              <Text style={styles.categoryTitle}>Web</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.categoryCard} activeOpacity={0.7}>
              <Text style={styles.categoryIcon}>🎨</Text>
              <Text style={styles.categoryTitle}>Design</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.categoryCard} activeOpacity={0.7}>
              <Text style={styles.categoryIcon}>⚡</Text>
              <Text style={styles.categoryTitle}>Performance</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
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
  searchSection: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 12,
    color: '#999',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  clearButton: {
    padding: 4,
  },
  clearButtonText: {
    fontSize: 16,
    color: '#999',
  },
  content: {
    flex: 1,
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
  recentSearchesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  recentSearchItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  recentSearchIcon: {
    fontSize: 14,
    marginRight: 8,
    color: '#999',
  },
  recentSearchText: {
    fontSize: 14,
    color: '#333',
  },
  suggestionItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  suggestionContent: {
    flex: 1,
  },
  suggestionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  suggestionCategory: {
    fontSize: 14,
    color: '#666',
  },
  suggestionArrow: {
    fontSize: 20,
    color: '#ccc',
    marginLeft: 8,
  },
  trendingItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  trendingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  trendingCount: {
    fontSize: 14,
    color: '#666',
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
});

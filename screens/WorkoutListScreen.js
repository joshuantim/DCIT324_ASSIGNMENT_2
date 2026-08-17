import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import WorkoutCard from '../components/WorkoutCard';
import workouts from '../data/workouts';

// Unique category list derived from workout data
const categories = ['All', ...new Set(workouts.map((w) => w.category))];

const WorkoutListScreen = ({ navigation }) => {
  // ---- State: independent favourite toggle per card ----
  const [favourites, setFavourites] = useState({});
  // ---- State: active category filter ----
  const [activeCategory, setActiveCategory] = useState('All');

  const toggleFavourite = (id) => {
    setFavourites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Filter workouts by selected category
  const displayed =
    activeCategory === 'All'
      ? workouts
      : workouts.filter((w) => w.category === activeCategory);

  const renderCard = ({ item }) => (
    <WorkoutCard
      image={item.image}
      title={item.title}
      duration={item.duration}
      calories={item.calories}
      category={item.category}
      isFavourite={!!favourites[item.id]}
      onToggleFav={() => toggleFavourite(item.id)}
      onPress={() => navigation.navigate('WorkoutDetails', { workout: item })}
    />
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F8FA" />

      {/* ---- Header ---- */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Ready to sweat? 💪</Text>
          <Text style={styles.headerTitle}>Workouts</Text>
        </View>
        <View style={styles.headerIcon}>
          <Ionicons name="search-outline" size={22} color="#1E1E2D" />
        </View>
      </View>

      {/* ---- Category Chips ---- */}
      <View style={styles.chipRow}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.chip,
              activeCategory === cat && styles.chipActive,
            ]}
            onPress={() => setActiveCategory(cat)}
          >
            <Text
              style={[
                styles.chipText,
                activeCategory === cat && styles.chipTextActive,
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* ---- Workout List (maps over data array) ---- */}
      <FlatList
        data={displayed}
        keyExtractor={(item) => item.id}
        renderItem={renderCard}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F8F8FA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  greeting: {
    fontSize: 13,
    color: '#999',
    fontWeight: '500',
    marginBottom: 2,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1E1E2D',
  },
  headerIcon: {
    backgroundColor: '#FFF',
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  chipRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 12,
    marginBottom: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 10,
    backgroundColor: '#FFF',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#EEE',
  },
  chipActive: {
    backgroundColor: '#FF4C6E',
    borderColor: '#FF4C6E',
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
  },
  chipTextActive: {
    color: '#FFF',
  },
  list: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
  },
});

export default WorkoutListScreen;

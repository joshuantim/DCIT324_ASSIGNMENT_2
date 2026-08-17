import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const WorkoutDetailsScreen = ({ route, navigation }) => {
  // Receive workout data through route params
  const { workout } = route.params;

  // ---- State: toggles between "Start Workout" and "Completed" ----
  const [isCompleted, setIsCompleted] = useState(false);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#1E1E2D" />

      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* ---- Hero Image ---- */}
        <View style={styles.heroWrapper}>
          <Image source={workout.image} style={styles.heroImage} />

          {/* Gradient overlay */}
          <View style={styles.overlay} />

          {/* Back button */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={22} color="#FFF" />
          </TouchableOpacity>

          {/* Hero text */}
          <View style={styles.heroText}>
            <View style={styles.heroBadge}>
              <Text style={styles.heroBadgeText}>{workout.category}</Text>
            </View>
            <Text style={styles.heroTitle}>{workout.title}</Text>
          </View>
        </View>

        {/* ---- Stats Row ---- */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Ionicons name="time-outline" size={20} color="#FF4C6E" />
            <Text style={styles.statValue}>{workout.duration}</Text>
            <Text style={styles.statLabel}>Duration</Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.statItem}>
            <Ionicons name="flame-outline" size={20} color="#FF4C6E" />
            <Text style={styles.statValue}>{workout.calories}</Text>
            <Text style={styles.statLabel}>Calories</Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.statItem}>
            <Ionicons name="speedometer-outline" size={20} color="#FF4C6E" />
            <Text style={styles.statValue}>{workout.difficulty}</Text>
            <Text style={styles.statLabel}>Level</Text>
          </View>
        </View>

        {/* ---- Description ---- */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.description}>{workout.description}</Text>
        </View>

        {/* ---- Exercise List ---- */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Exercises</Text>

          {workout.exercises.map((exercise, index) => (
            <View key={index} style={styles.exerciseRow}>
              <View style={styles.exerciseIndex}>
                <Text style={styles.exerciseIndexText}>{index + 1}</Text>
              </View>

              <View style={styles.exerciseInfo}>
                <Text style={styles.exerciseName}>{exercise.name}</Text>
                <Text style={styles.exerciseMeta}>
                  {exercise.sets} sets · {exercise.reps} reps
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={18}
                color="#CCC"
              />
            </View>
          ))}
        </View>

        {/* Spacing for the button */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* ---- Start / Completed Button ---- */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={[
            styles.startButton,
            isCompleted && styles.completedButton,
          ]}
          activeOpacity={0.85}
          onPress={() => setIsCompleted((prev) => !prev)}
        >
          <Ionicons
            name={isCompleted ? 'checkmark-circle' : 'play-circle'}
            size={22}
            color="#FFF"
            style={{ marginRight: 8 }}
          />
          <Text style={styles.startButtonText}>
            {isCompleted ? 'Completed' : 'Start Workout'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F8F8FA',
  },
  container: {
    flex: 1,
  },
  // ---- Hero ----
  heroWrapper: {
    position: 'relative',
    height: 280,
  },
  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(30,30,45,0.4)',
  },
  backButton: {
    position: 'absolute',
    top: 48,
    left: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroText: {
    position: 'absolute',
    bottom: 24,
    left: 20,
  },
  heroBadge: {
    backgroundColor: '#FF4C6E',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 8,
  },
  heroBadgeText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  heroTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFF',
  },
  // ---- Stats ----
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    marginTop: -28,
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'space-around',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E1E2D',
    marginTop: 6,
  },
  statLabel: {
    fontSize: 11,
    color: '#999',
    marginTop: 2,
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    height: 36,
    backgroundColor: '#F0F0F0',
  },
  // ---- Sections ----
  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E1E2D',
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    color: '#777',
    fontWeight: '400',
  },
  // ---- Exercise list ----
  exerciseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  exerciseIndex: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#FFE8ED',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  exerciseIndexText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FF4C6E',
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E1E2D',
  },
  exerciseMeta: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
    fontWeight: '500',
  },
  // ---- Bottom Bar ----
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingBottom: 28,
    paddingTop: 12,
    backgroundColor: '#F8F8FA',
  },
  startButton: {
    backgroundColor: '#FF4C6E',
    borderRadius: 14,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedButton: {
    backgroundColor: '#34C759',
  },
  startButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default WorkoutDetailsScreen;

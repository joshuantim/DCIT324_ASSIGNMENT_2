import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

/**
 * WorkoutCard — A reusable card component.
 *
 * Props
 * -----
 * image       – require() image source for the card thumbnail
 * title       – workout name displayed on the card
 * duration    – e.g. "45 min"
 * calories    – e.g. "420 Kcal"
 * category    – e.g. "Gym", "Yoga", "Cardio"
 * isFavourite – boolean, whether the heart is filled
 * onToggleFav – callback to toggle the favourite state
 * onPress     – callback when the card body is tapped
 */
const WorkoutCard = ({
  image,
  title,
  duration,
  calories,
  category,
  isFavourite,
  onToggleFav,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={onPress}
    >
      {/* ---- Card Image ---- */}
      <Image source={image} style={styles.image} />

      {/* ---- Category Badge ---- */}
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{category}</Text>
      </View>

      {/* ---- Favourite Button ---- */}
      <TouchableOpacity
        style={styles.favButton}
        onPress={onToggleFav}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Ionicons
          name={isFavourite ? 'heart' : 'heart-outline'}
          size={22}
          color={isFavourite ? '#FF4C6E' : '#999'}
        />
      </TouchableOpacity>

      {/* ---- Card Info ---- */}
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>

        <View style={styles.meta}>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={14} color="#999" />
            <Text style={styles.metaText}>{duration}</Text>
          </View>

          <View style={styles.metaItem}>
            <Ionicons name="flame-outline" size={14} color="#FF4C6E" />
            <Text style={styles.metaText}>{calories}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    // Subtle shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 170,
    resizeMode: 'cover',
  },
  badge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#FF4C6E',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  favButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 20,
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    padding: 14,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E1E2D',
    marginBottom: 8,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  metaText: {
    fontSize: 12,
    color: '#999',
    marginLeft: 4,
    fontWeight: '500',
  },
});

export default WorkoutCard;

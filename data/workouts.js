// Workout data array — each object drives one WorkoutCard via props
const workouts = [
  {
    id: '1',
    title: 'Full-Body Strength',
    category: 'Gym',
    duration: '45 min',
    calories: '420 Kcal',
    difficulty: 'Intermediate',
    image: require('../assets/workouts/gym.jpg'),
    description:
      'A comprehensive full-body strength workout targeting all major muscle groups. Perfect for building lean muscle and boosting metabolism.',
    exercises: [
      { name: 'Barbell Squats', sets: '4', reps: '12' },
      { name: 'Bench Press', sets: '4', reps: '10' },
      { name: 'Deadlifts', sets: '3', reps: '8' },
      { name: 'Overhead Press', sets: '3', reps: '10' },
      { name: 'Bent-Over Rows', sets: '3', reps: '12' },
    ],
  },
  {
    id: '2',
    title: 'Morning Yoga Flow',
    category: 'Yoga',
    duration: '30 min',
    calories: '180 Kcal',
    difficulty: 'Beginner',
    image: require('../assets/workouts/yoga.jpg'),
    description:
      'Start your day with a gentle yet energising yoga flow. Improve flexibility, balance, and mental clarity with this calming routine.',
    exercises: [
      { name: 'Sun Salutation', sets: '3', reps: '5 breaths' },
      { name: 'Warrior II', sets: '2', reps: '8 breaths' },
      { name: 'Tree Pose', sets: '2', reps: '10 breaths' },
      { name: 'Downward Dog', sets: '3', reps: '5 breaths' },
      { name: 'Child\'s Pose', sets: '2', reps: '10 breaths' },
    ],
  },
  {
    id: '3',
    title: 'Outdoor Run',
    category: 'Cardio',
    duration: '35 min',
    calories: '350 Kcal',
    difficulty: 'Intermediate',
    image: require('../assets/workouts/running.jpg'),
    description:
      'An interval-based outdoor running session that alternates between sprints and recovery jogs to maximise fat burn and endurance.',
    exercises: [
      { name: 'Warm-Up Jog', sets: '1', reps: '5 min' },
      { name: 'Sprint Intervals', sets: '6', reps: '1 min' },
      { name: 'Recovery Jog', sets: '6', reps: '2 min' },
      { name: 'Tempo Run', sets: '1', reps: '5 min' },
      { name: 'Cool-Down Walk', sets: '1', reps: '3 min' },
    ],
  },
  {
    id: '4',
    title: 'Indoor Cycling',
    category: 'Cardio',
    duration: '40 min',
    calories: '500 Kcal',
    difficulty: 'Advanced',
    image: require('../assets/workouts/cycling.jpg'),
    description:
      'A high-energy indoor cycling session with varying resistance levels. Great for building leg strength and cardiovascular endurance.',
    exercises: [
      { name: 'Warm-Up Spin', sets: '1', reps: '5 min' },
      { name: 'Seated Climb', sets: '4', reps: '3 min' },
      { name: 'Standing Sprint', sets: '4', reps: '1 min' },
      { name: 'Recovery Pedal', sets: '4', reps: '2 min' },
      { name: 'Cool-Down', sets: '1', reps: '5 min' },
    ],
  },
  {
    id: '5',
    title: 'HIIT Blast',
    category: 'HIIT',
    duration: '25 min',
    calories: '380 Kcal',
    difficulty: 'Advanced',
    image: require('../assets/workouts/hiit.jpg'),
    description:
      'Short but intense high-intensity interval training. Burn maximum calories in minimum time with explosive bodyweight movements.',
    exercises: [
      { name: 'Burpees', sets: '4', reps: '15' },
      { name: 'Jump Squats', sets: '4', reps: '20' },
      { name: 'Mountain Climbers', sets: '4', reps: '30' },
      { name: 'High Knees', sets: '4', reps: '30 sec' },
      { name: 'Plank Jacks', sets: '4', reps: '20' },
    ],
  },
  {
    id: '6',
    title: 'Cool-Down Stretch',
    category: 'Flexibility',
    duration: '20 min',
    calories: '90 Kcal',
    difficulty: 'Beginner',
    image: require('../assets/workouts/stretching.jpg'),
    description:
      'A relaxing stretching routine to improve flexibility and aid recovery. Ideal after an intense workout or as a stand-alone session.',
    exercises: [
      { name: 'Hamstring Stretch', sets: '2', reps: '30 sec' },
      { name: 'Quad Stretch', sets: '2', reps: '30 sec' },
      { name: 'Shoulder Stretch', sets: '2', reps: '30 sec' },
      { name: 'Hip Flexor Stretch', sets: '2', reps: '30 sec' },
      { name: 'Seated Forward Fold', sets: '2', reps: '45 sec' },
    ],
  },
];

export default workouts;

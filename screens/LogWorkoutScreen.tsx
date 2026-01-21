import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LogWorkoutScreen({ navigation }) {
  const [exercise, setExercise] = useState('');
  const [reps, setReps] = useState('');
  const [weight, setWeight] = useState('');

  const handleAddExercise = () => {
    console.log({ exercise, reps, weight });
    setExercise('');
    setReps('');
    setWeight('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Back Button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Log Workout</Text>

        {/* Exercise Input */}
        <Text style={styles.label}>Exercise</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., Bench Press"
          placeholderTextColor="#94a3b8"
          value={exercise}
          onChangeText={setExercise}
        />

        {/* Reps Input */}
        <Text style={styles.label}>Reps</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., 10"
          placeholderTextColor="#94a3b8"
          keyboardType="numeric"
          value={reps}
          onChangeText={setReps}
        />

        {/* Weight Input */}
        <Text style={styles.label}>Weight (kg)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., 50"
          placeholderTextColor="#94a3b8"
          keyboardType="numeric"
          value={weight}
          onChangeText={setWeight}
        />

        {/* Add Button */}
        <TouchableOpacity style={styles.button} onPress={handleAddExercise}>
          <Text style={styles.buttonText}>Add Exercise</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  backButton: {
    marginBottom: 10,
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignSelf: 'flex-start',
    borderRadius: 8,
    backgroundColor: '#1e293b',
  },
  backButtonText: {
    color: '#cbd5f5',
    fontSize: 16,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 20,
  },
  label: {
    color: '#cbd5f5',
    fontSize: 16,
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#1e293b',
    color: '#fff',
    padding: 14,
    borderRadius: 12,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#22c55e',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 30,
  },
  buttonText: {
    color: '#022c22',
    fontSize: 18,
    fontWeight: '700',
  },
});

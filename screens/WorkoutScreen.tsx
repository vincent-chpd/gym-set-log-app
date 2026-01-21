import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import { useTheme } from '../contexts/ThemeContext';
import { lightTheme, darkTheme } from '../themes';

export default function LogWorkoutScreen() {
  const { theme } = useTheme();
  const currentTheme = theme === 'light' ? lightTheme : darkTheme;

  return (
    <>
      <Header title="Workout Routines" buttonText="Edit" navigateTo="AddLogScreen" />
      <SafeAreaView style={[styles.container, { backgroundColor: currentTheme.background }]}>
        <ScrollView contentContainerStyle={{ padding: 20 }}>
          {/* Example input */}
          <Text style={[styles.label, { color: currentTheme.text }]}>Workout Name</Text>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: theme === 'light' ? '#e2e8f0' : '#1e293b',
                color: currentTheme.text,
              },
            ]}
            placeholder="Enter workout"
            placeholderTextColor={theme === 'light' ? '#64748b' : '#94a3b8'}
          />

          <Text style={[styles.label, { color: currentTheme.text }]}>Duration (mins)</Text>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: theme === 'light' ? '#e2e8f0' : '#1e293b',
                color: currentTheme.text,
              },
            ]}
            placeholder="Enter duration"
            placeholderTextColor={theme === 'light' ? '#64748b' : '#94a3b8'}
            keyboardType="numeric"
          />

          {/* Submit Button */}
          <TouchableOpacity style={[styles.button, { backgroundColor: currentTheme.primary }]}>
            <Text style={[styles.buttonText, { color: theme === 'light' ? '#fff' : '#022c22' }]}>
              Log Workout
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backButton: {
    marginBottom: 10,
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignSelf: 'flex-start',
    borderRadius: 8,
  },
  backButtonText: {
    fontSize: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    padding: 14,
    borderRadius: 12,
    fontSize: 16,
  },
  button: {
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 30,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
  },
});

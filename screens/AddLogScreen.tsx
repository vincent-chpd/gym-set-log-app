import { View, Text, StyleSheet, TextInput } from 'react-native';
import Header from '../components/Header';
import { useState } from 'react';

export default function HistoryScreen() {
  const [text, onChangeText] = useState('Useless Text');
  const [number, onChangeNumber] = useState('');

  return (
    <>
      <Header title="Add a workout" backButton buttonText="Save" />
      <View style={styles.container}>
        <Text style={styles.text}>Workout History</Text>
        <TextInput style={styles.input} onChangeText={onChangeText} value={text} />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f1f1f1',
  },
  text: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
});

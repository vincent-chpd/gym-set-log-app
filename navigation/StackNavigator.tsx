import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTabs from './BottomTabs';
import LogWorkoutScreen from '../screens/LogWorkoutScreen';

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <Stack.Navigator id="stack-navigator" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={BottomTabs} />
      <Stack.Screen name="LogWorkout" component={LogWorkoutScreen} />
    </Stack.Navigator>
  );
}

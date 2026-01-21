import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CircleCheck } from 'lucide-react-native';
import { useTheme } from '../contexts/ThemeContext';
import { lightTheme, darkTheme } from '../themes';

export default function WeekWorkoutWidget() {
  const { theme } = useTheme();
  const currentTheme = theme === 'light' ? lightTheme : darkTheme;

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const todayIndex = new Date().getDay();

  return (
    <>
      <Text
        style={[
          styles.widgetTitle,
          {
            backgroundColor: currentTheme.background,
            color: currentTheme.text,
          },
        ]}
      >
        Workout this week
      </Text>

      <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
        {days.map((day, index) => {
          const isToday = index === todayIndex;

          return (
            <View key={day} style={styles.dayContainer}>
              <Text
                style={{
                  color: isToday ? '#22c55e' : currentTheme.text,
                  fontWeight: isToday ? '700' : '400',
                }}
              >
                {day}
              </Text>

              <CircleCheck size={24} color={isToday ? '#22c55e' : '#9ca3af'} />
            </View>
          );
        })}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    padding: 16,
  },
  dayContainer: {
    gap: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  widgetTitle: {
    fontSize: 12,
    position: 'absolute',
    top: -8,
    left: 12,
    zIndex: 100,
    paddingHorizontal: 6,
  },
});

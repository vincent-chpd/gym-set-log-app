import { View, Text, StyleSheet, Switch } from 'react-native';
import Header from '../components/Header';
import { useTheme } from '../contexts/ThemeContext';
import { lightTheme, darkTheme } from '../themes';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Profile() {
  const { theme, toggleTheme } = useTheme();
  const currentTheme = theme === 'light' ? lightTheme : darkTheme;
  const isDark = theme === 'dark';

  return (
    <View style={{ flex: 1, backgroundColor: currentTheme.background }}>
      <Header title="Settings" />

      <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
        <Text style={[styles.text, { color: currentTheme.text }]}>Profile</Text>

        {/* Theme toggle card */}
        <View
          style={[
            styles.profileContainer,
            {
              borderColor: isDark ? '#334155' : '#c4c4c4',
              backgroundColor: isDark ? '#1e293b' : '#f8fafc',
            },
          ]}
        >
          <View style={styles.row}>
            <Text style={[styles.label, { color: currentTheme.text }]}>Dark Mode</Text>

            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: '#d1d5db', true: '#22c55e' }}
              thumbColor={isDark ? '#ffffff' : '#f4f4f5'}
            />
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  text: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  profileContainer: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
  },
});

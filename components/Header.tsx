import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ChevronLeft } from 'lucide-react-native';
import { useTheme } from '../contexts/ThemeContext';
import { lightTheme, darkTheme } from '../themes';

type CustomHeaderProps = {
  title: string;
  backButton?: boolean;
  buttonText?: string;
  navigateTo?: string;
};

export default function CustomHeader({
  title,
  backButton,
  buttonText,
  navigateTo,
}: CustomHeaderProps) {
  const navigation = useNavigation<any>();
  const { theme } = useTheme();
  const currentTheme = theme === 'light' ? lightTheme : darkTheme;

  return (
    <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
      {backButton && (
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ChevronLeft
            size={28}
            color={currentTheme.text} // dynamic color
            style={{ marginBottom: 2 }}
          />
        </TouchableOpacity>
      )}

      <Text style={[styles.title, { color: currentTheme.text }]}>{title}</Text>

      <TouchableOpacity onPress={() => navigateTo && navigation.navigate(navigateTo)}>
        {buttonText && (
          <View style={[styles.button, { backgroundColor: currentTheme.primary }]}>
            <Text style={[styles.buttonText, { color: theme === 'light' ? '#fff' : '#022c22' }]}>
              {buttonText}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 130,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '500',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
});

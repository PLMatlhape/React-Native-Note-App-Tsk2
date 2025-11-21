import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Colors } from '../constants/colors';

interface DateSelectorProps {
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
}

export const DateSelector: React.FC<DateSelectorProps> = ({ selectedDate, onDateSelect }) => {
  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = -2; i <= 2; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const dates = generateDates();

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dateScroll}>
      {dates.map((date, index) => {
        const isSelected = date.toDateString() === selectedDate.toDateString();
        return (
          <TouchableOpacity
            key={index}
            style={[styles.dateItem, isSelected && styles.dateItemSelected]}
            onPress={() => onDateSelect(date)}
          >
            <Text style={[styles.dateDay, isSelected && styles.dateTextSelected]}>
              {date.getDate()}
            </Text>
            <Text style={[styles.dateWeekday, isSelected && styles.dateTextSelected]}>
              {date.toLocaleDateString('en-US', { weekday: 'short' })}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  dateScroll: {
    marginTop: 10,
  },
  dateItem: {
    width: 60,
    height: 80,
    backgroundColor: Colors.dark,
    borderRadius: 30,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dateItemSelected: {
    backgroundColor: Colors.secondary,
  },
  dateDay: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: 4,
  },
  dateWeekday: {
    fontSize: 14,
    color: Colors.white,
  },
  dateTextSelected: {
    color: Colors.primary,
  },
});

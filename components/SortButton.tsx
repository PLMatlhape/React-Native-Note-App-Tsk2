import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Colors } from '../constants/colors';
import { SortOrder } from '../types';

interface SortButtonProps {
  sortOrder: SortOrder;
  onToggle: () => void;
}

export const SortButton: React.FC<SortButtonProps> = ({ sortOrder, onToggle }) => {
  return (
    <TouchableOpacity style={styles.sortButton} onPress={onToggle}>
      <Ionicons
        name={sortOrder === 'asc' ? 'arrow-up' : 'arrow-down'}
        size={16}
        color={Colors.accent}
      />
      <Text style={styles.sortButtonText}>
        {sortOrder === 'asc' ? 'Oldest First' : 'Newest First'}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  sortButtonText: {
    fontSize: 14,
    color: Colors.accent,
    marginLeft: 4,
    fontWeight: '500',
  },
});

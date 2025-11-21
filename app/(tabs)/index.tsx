import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import {
    Alert,
    Dimensions,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { CategoryFilter } from '../../components/CategoryFilter';
import { DateSelector } from '../../components/DateSelector';
import { NoteCard } from '../../components/NoteCard';
import { SearchBar } from '../../components/SearchBar';
import { SortButton } from '../../components/SortButton';
import { Colors } from '../../constants/colors';
import { useAuth } from '../../contexts/AuthContext';
import { Category, Note, SortOrder } from '../../types';
import { deleteNote, getNotesByUserId } from '../../utils/storage';

const { width } = Dimensions.get('window');

export default function Home() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [filteredNotes, setFilteredNotes] = useState<Note[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const router = useRouter();
  const { user } = useAuth();

  const loadNotesCallback = useCallback(() => {
    loadNotes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  useFocusEffect(loadNotesCallback);

  const loadNotes = async () => {
    if (user) {
      const userNotes = await getNotesByUserId(user.id);
      setNotes(userNotes);
      filterAndSortNotes(userNotes, selectedCategory, searchQuery, sortOrder);
    }
  };

  const filterAndSortNotes = (
    notesList: Note[],
    category: Category | 'all',
    search: string,
    order: SortOrder
  ) => {
    let filtered = [...notesList];

    // Filter by category
    if (category !== 'all') {
      filtered = filtered.filter(note => note.category === category);
    }

    // Filter by search query
    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(
        note =>
          note.title.toLowerCase().includes(searchLower) ||
          note.content.toLowerCase().includes(searchLower)
      );
    }

    // Sort by date
    filtered.sort((a, b) => {
      const dateA = new Date(a.dateAdded).getTime();
      const dateB = new Date(b.dateAdded).getTime();
      return order === 'asc' ? dateA - dateB : dateB - dateA;
    });

    setFilteredNotes(filtered);
  };

  useEffect(() => {
    filterAndSortNotes(notes, selectedCategory, searchQuery, sortOrder);
  }, [selectedCategory, searchQuery, sortOrder, notes]);

  const handleDeleteNote = async (noteId: string) => {
    Alert.alert('Delete Note', 'Are you sure you want to delete this note?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          const success = await deleteNote(noteId);
          if (success) {
            loadNotes();
          }
        },
      },
    ]);
  };

  const renderNoteItem = ({ item }: { item: Note }) => {
    return <NoteCard note={item} onDelete={handleDeleteNote} />;
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color={Colors.white} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Tasks</Text>
          <TouchableOpacity onPress={() => router.push('/profile')}>
            <Ionicons name="person-circle" size={28} color={Colors.white} />
          </TouchableOpacity>
        </View>

        {/* Month/Year Selector */}
        <View style={styles.monthSelector}>
          <Text style={styles.monthText}>
            {selectedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </Text>
          <Ionicons name="chevron-down" size={20} color={Colors.white} />
        </View>

        {/* Date Selector */}
        <DateSelector selectedDate={selectedDate} onDateSelect={setSelectedDate} />
      </View>

      {/* Search and Filters */}
      <View style={styles.filters}>
        <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
        <CategoryFilter selectedCategory={selectedCategory} onCategorySelect={setSelectedCategory} />
        <SortButton sortOrder={sortOrder} onToggle={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')} />
      </View>

      {/* Notes List */}
      <FlatList
        data={filteredNotes}
        renderItem={renderNoteItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.notesList}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="document-text-outline" size={64} color={Colors.textLight} />
            <Text style={styles.emptyText}>No notes found</Text>
            <Text style={styles.emptySubtext}>Create your first note to get started</Text>
          </View>
        }
      />

      {/* Add Button */}
      <TouchableOpacity style={styles.addButton} onPress={() => router.push('/note/editor?id=new')}>
        <Ionicons name="add" size={32} color={Colors.white} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.primary,
    paddingTop: width < 375 ? 50 : 60,
    paddingBottom: 20,
    paddingHorizontal: width * 0.05,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: width < 375 ? 16 : 24,
  },
  headerTitle: {
    fontSize: width < 375 ? 18 : 20,
    fontWeight: 'bold',
    color: Colors.white,
  },
  monthSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  monthText: {
    fontSize: width < 375 ? 20 : 24,
    fontWeight: 'bold',
    color: Colors.white,
    marginRight: 8,
  },
  filters: {
    padding: width * 0.05,
    backgroundColor: Colors.white,
  },
  notesList: {
    padding: width * 0.05,
    paddingTop: 0,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: width < 375 ? 16 : 18,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: width < 375 ? 12 : 14,
    color: Colors.textLight,
    marginTop: 8,
  },
  addButton: {
    position: 'absolute',
    bottom: 30,
    right: width * 0.05,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
});

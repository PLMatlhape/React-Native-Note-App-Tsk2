import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import {
    Alert,
    FlatList,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { Colors } from '../../constants/colors';
import { useAuth } from '../../contexts/AuthContext';
import { Category, Note, SortOrder } from '../../types';
import { deleteNote, getNotesByUserId } from '../../utils/storage';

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

  const getCategoryColor = (category: Category) => {
    switch (category) {
      case 'work':
        return Colors.completed;
      case 'study':
        return Colors.rejected;
      case 'personal':
        return Colors.running;
      default:
        return Colors.secondary;
    }
  };

  const getStatusLabel = (note: Note) => {
    // Simple logic: if updated, show "Updated", otherwise "Completed"
    return note.dateUpdated ? 'Updated' : 'Completed';
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'pm' : 'am';
    const hour12 = hours % 12 || 12;
    const minuteStr = minutes < 10 ? `0${minutes}` : minutes;
    return `${hour12}:${minuteStr} ${ampm}`;
  };

  const getTimeDifferenceString = (dateString: string) => {
    const now = new Date();
    const then = new Date(dateString);
    const diffMs = now.getTime() - then.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffMonths = Math.floor(diffDays / 30);

    if (diffMins < 60) {
      return `${diffMins} min${diffMins !== 1 ? 's' : ''}`;
    } else if (diffHours < 24) {
      return `${diffHours} hr${diffHours !== 1 ? 's' : ''}`;
    } else if (diffDays < 30) {
      return `${diffDays} day${diffDays !== 1 ? 's' : ''}`;
    } else {
      return `${diffMonths} mo${diffMonths !== 1 ? 's' : ''}`;
    }
  };

  const getProgressPercentage = (note: Note) => {
    // Calculate progress based on last viewed vs created
    if (!note.lastViewed) return 0;
    
    const created = new Date(note.dateAdded).getTime();
    const lastView = new Date(note.lastViewed).getTime();
    const now = new Date().getTime();
    
    const totalTime = now - created;
    const viewedTime = lastView - created;
    
    if (totalTime === 0) return 100;
    
    const percentage = Math.min(100, Math.round((viewedTime / totalTime) * 100));
    return percentage;
  };

  const renderDateSelector = () => {
    const dates = [];
    const today = new Date();
    for (let i = -2; i <= 2; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date);
    }

    return (
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dateScroll}>
        {dates.map((date, index) => {
          const isSelected =
            date.toDateString() === selectedDate.toDateString();
          return (
            <TouchableOpacity
              key={index}
              style={[styles.dateItem, isSelected && styles.dateItemSelected]}
              onPress={() => setSelectedDate(date)}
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

  const renderNoteItem = ({ item }: { item: Note }) => {
    const progress = getProgressPercentage(item);
    
    return (
      <View style={styles.noteCardContainer}>
        {/* OUTER WRAPPER - Main card structure */}
        <View style={styles.cardWrapper}>
          
          {/* LEFT PURPLE SECTION - Timeline (10 am / 02 pm) */}
          <View style={styles.timelineStrip}>
            <Text style={styles.timeStripText}>{formatTime(item.dateAdded)}</Text>
            <View style={styles.timeStripConnector} />
            <Text style={styles.timeStripText}>
              {item.dateUpdated ? formatTime(item.dateUpdated) : '- -'}
            </Text>
          </View>

          {/* RIGHT SECTION - Contains top bar and main content */}
          <View style={styles.cardRightSection}>
            
            {/* TOP BAR - Contains green badge and cyan last viewed */}
            <View style={styles.topBar}>
              {/* GREEN SECTION - Status badge */}
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>{getStatusLabel(item)}</Text>
              </View>
              
              {/* CYAN SECTION - Last viewed info */}
              <View style={styles.lastViewedBadge}>
                <Text style={styles.lastViewedBadgeText}>
                  {item.lastViewed ? getTimeDifferenceString(item.lastViewed) : 'Never viewed'}
                </Text>
              </View>
            </View>

            {/* RED SECTION - Main content area with icon, title, progress, menu */}
            <TouchableOpacity
              style={[styles.mainContentArea, { backgroundColor: getCategoryColor(item.category) }]}
              onPress={() => router.push(`/note/${item.id}`)}
            >
              {/* Icon and Title */}
              <View style={styles.contentRow}>
                <View style={styles.iconContainer}>
                  <Ionicons name="list" size={24} color={Colors.primary} />
                </View>
                <View style={styles.noteText}>
                  <Text style={styles.noteTitle}>{item.title || 'Untitled'}</Text>
                  <Text style={styles.noteCategory}>{item.category} note</Text>
                </View>
                
                {/* Menu button */}
                <TouchableOpacity
                  style={styles.menuButton}
                  onPress={() => {
                    Alert.alert('Options', 'Choose an action', [
                      { text: 'Cancel', style: 'cancel' },
                      { text: 'Edit', onPress: () => router.push(`/note/${item.id}`) },
                      { text: 'Delete', style: 'destructive', onPress: () => handleDeleteNote(item.id) },
                    ]);
                  }}
                >
                  <Ionicons name="ellipsis-vertical" size={20} color={Colors.primary} />
                </TouchableOpacity>
              </View>

              {/* Progress bar at bottom of red section */}
              <View style={styles.progressSection}>
                <View style={styles.progressBarBackground}>
                  <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
                </View>
                <Text style={styles.progressText}>{progress}%</Text>
              </View>
            </TouchableOpacity>

          </View>
        </View>
      </View>
    );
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
        {renderDateSelector()}
      </View>

      {/* Search and Filters */}
      <View style={styles.filters}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={Colors.textLight} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search notes..."
            placeholderTextColor={Colors.textLight}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
          <TouchableOpacity
            style={[styles.categoryChip, selectedCategory === 'all' && styles.categoryChipActive]}
            onPress={() => setSelectedCategory('all')}
          >
            <Text
              style={[
                styles.categoryChipText,
                selectedCategory === 'all' && styles.categoryChipTextActive,
              ]}
            >
              All
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.categoryChip, selectedCategory === 'work' && styles.categoryChipActive]}
            onPress={() => setSelectedCategory('work')}
          >
            <Text
              style={[
                styles.categoryChipText,
                selectedCategory === 'work' && styles.categoryChipTextActive,
              ]}
            >
              Work
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.categoryChip, selectedCategory === 'study' && styles.categoryChipActive]}
            onPress={() => setSelectedCategory('study')}
          >
            <Text
              style={[
                styles.categoryChipText,
                selectedCategory === 'study' && styles.categoryChipTextActive,
              ]}
            >
              Study
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.categoryChip,
              selectedCategory === 'personal' && styles.categoryChipActive,
            ]}
            onPress={() => setSelectedCategory('personal')}
          >
            <Text
              style={[
                styles.categoryChipText,
                selectedCategory === 'personal' && styles.categoryChipTextActive,
              ]}
            >
              Personal
            </Text>
          </TouchableOpacity>
        </ScrollView>

        <TouchableOpacity
          style={styles.sortButton}
          onPress={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
        >
          <Ionicons
            name={sortOrder === 'asc' ? 'arrow-up' : 'arrow-down'}
            size={16}
            color={Colors.accent}
          />
          <Text style={styles.sortButtonText}>
            {sortOrder === 'asc' ? 'Oldest First' : 'Newest First'}
          </Text>
        </TouchableOpacity>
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
      <TouchableOpacity style={styles.addButton} onPress={() => router.push('/note/new')}>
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
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 20,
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
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.white,
    marginRight: 8,
  },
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
  filters: {
    padding: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: Colors.text,
  },
  categoryScroll: {
    marginBottom: 16,
  },
  categoryChip: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: 12,
  },
  categoryChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  categoryChipText: {
    fontSize: 14,
    color: Colors.text,
    fontWeight: '500',
  },
  categoryChipTextActive: {
    color: Colors.white,
  },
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
  notesList: {
    padding: 20,
    paddingTop: 0,
  },
  // OUTER CONTAINER for each note card
  noteCardContainer: {
    marginBottom: 16,
  },
  // WRAPPER - Main flex container
  cardWrapper: {
    flexDirection: 'row',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
    backgroundColor: Colors.white,
  },
  // LEFT PURPLE STRIP - Timeline
  timelineStrip: {
    width: 65,
    backgroundColor: Colors.primary,
    paddingVertical: 20,
    paddingHorizontal: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
  },
  timeStripText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.white,
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  timeStripConnector: {
    width: 1.5,
    height: 30,
    backgroundColor: Colors.white,
    marginVertical: 8,
    opacity: 0.6,
  },
  // RIGHT SECTION - Contains top bar and main content
  cardRightSection: {
    flex: 1,
  },
  // TOP BAR - Green and Cyan sections
  topBar: {
    flexDirection: 'row',
    height: 44,
  },
  // GREEN SECTION - Status badge (using personal/purple color)
  statusBadge: {
    backgroundColor: Colors.personal,
    paddingHorizontal: 18,
    paddingVertical: 12,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-start',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.primary,
    textTransform: 'capitalize',
  },
  // CYAN SECTION - Last viewed
  lastViewedBadge: {
    backgroundColor: Colors.secondary,
    paddingHorizontal: 18,
    paddingVertical: 12,
    flex: 1.2,
    justifyContent: 'center',
    alignItems: 'flex-end',
    borderTopRightRadius: 16,
    borderBottomLeftRadius: 16,
  },
  lastViewedBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.primary,
  },
  // RED SECTION - Main content area
  mainContentArea: {
    padding: 18,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomRightRadius: 16,
    minHeight: 110,
    justifyContent: 'space-between',
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  noteCard: {
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  noteText: {
    flex: 1,
  },
  noteTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.primary,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  noteCategory: {
    fontSize: 12,
    color: Colors.primary,
    opacity: 0.75,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontWeight: '600',
  },
  menuButton: {
    padding: 8,
    marginLeft: 4,
  },
  // Progress section at bottom of main content
  progressSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 4,
  },
  noteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  noteContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  noteFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  noteTime: {
    fontSize: 12,
    color: Colors.text,
  },
  noteUpdated: {
    fontSize: 11,
    color: Colors.text,
  },
  noteTimeline: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 8,
  },
  timelineLeft: {
    flex: 1,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  timeDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: Colors.primary,
    marginRight: 6,
  },
  timeLabel: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: '600',
  },
  timeConnector: {
    width: 1.5,
    height: 12,
    backgroundColor: Colors.primary,
    marginLeft: 2,
    marginVertical: 2,
  },
  timelineRight: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  progressBarBackground: {
    width: 120,
    height: 6,
    backgroundColor: Colors.primary,
    borderRadius: 3,
    marginRight: 12,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: Colors.white,
    borderRadius: 3,
  },
  progressText: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.primary,
    minWidth: 35,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  lastViewedText: {
    fontSize: 10,
    color: Colors.primary,
    opacity: 0.7,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: Colors.textLight,
    marginTop: 8,
  },
  addButton: {
    position: 'absolute',
    bottom: 30,
    right: 30,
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

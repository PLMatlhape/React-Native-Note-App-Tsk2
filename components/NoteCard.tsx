import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../constants/colors';
import { Category, Note } from '../types';

interface NoteCardProps {
  note: Note;
  onDelete: (noteId: string) => void;
}

export const NoteCard: React.FC<NoteCardProps> = ({ note, onDelete }) => {
  const router = useRouter();
  const [showDeleteMenu, setShowDeleteMenu] = useState(false);

  const getCategoryColor = (category: Category) => {
    switch (category) {
      case 'work':
        return Colors.work;
      case 'study':
        return Colors.study;
      case 'personal':
        return Colors.personal;
      default:
        return Colors.secondary;
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Note',
      'Are you sure you want to delete this note?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => onDelete(note.id),
        },
      ]
    );
  };

  const getStatusLabel = (note: Note) => {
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

  const progress = getProgressPercentage(note);
  const categoryColor = getCategoryColor(note.category);

  return (
    <View style={styles.noteCardContainer}>
      <View style={styles.cardWrapper}>
        
        {/* LEFT STRIP - Timeline */}
        <View style={styles.timelineStrip}>
          <Text style={styles.timeStripText}>{formatTime(note.dateAdded)}</Text>
          <View style={styles.timeStripConnector} />
          <Text style={styles.timeStripText}>
            {note.dateUpdated ? formatTime(note.dateUpdated) : '- -'}
          </Text>
        </View>

        {/* BACKGROUND CONTAINER */}
        <View style={styles.cardBackgroundWrapper}>
          {/* TOP BAR */}
          <View style={styles.topBar}>
            <View style={[styles.statusBadge, { backgroundColor: categoryColor }]}>
              <Text style={styles.statusText}>{getStatusLabel(note)}</Text>
            </View>
            
            <View style={styles.lastViewedBadge}>
              <Text style={styles.lastViewedBadgeText}>
                {note.lastViewed ? getTimeDifferenceString(note.lastViewed) : 'Never viewed'}
              </Text>
            </View>
          </View>

          {/* MAIN CONTENT */}
          <View style={[styles.mainContentArea, { backgroundColor: categoryColor }]}>
            <TouchableOpacity 
              style={styles.contentRow}
              onPress={() => router.push(`/note/editor?id=${note.id}`)}
              onLongPress={handleDelete}
              activeOpacity={0.7}
            >
              <View style={styles.iconContainer}>
                <Image 
                  source={require('../assets/images/icons8-book-and-pencil-100.png')}
                  style={styles.iconImage}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.noteText}>
                <Text style={styles.noteTitle} numberOfLines={1}>
                  {note.title || 'Untitled'}
                </Text>
                <Text style={styles.noteCategory}>{note.category} note</Text>
              </View>
            </TouchableOpacity>
            
            {/* Menu button */}
            <TouchableOpacity
              style={styles.menuButton}
              onPress={handleDelete}
              activeOpacity={0.6}
            >
              <Ionicons name="ellipsis-vertical" size={22} color="#B3CFE5" />
            </TouchableOpacity>

            {/* Progress bar */}
            <View style={styles.progressSection}>
              <View style={styles.progressBarBackground}>
                <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
              </View>
              <Text style={styles.progressText}>{progress}%</Text>
            </View>
          </View>
        </View>

      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  noteCardContainer: {
    marginBottom: 16,
  },
  cardWrapper: {
    flexDirection: 'row',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  cardBackgroundWrapper: {
    backgroundColor: Colors.dark,
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  timelineStrip: {
    width: 65,
    backgroundColor: 'transparent',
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
    color: Colors.primary,
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  timeStripConnector: {
    width: 1.5,
    height: 30,
    backgroundColor: Colors.primary,
    marginVertical: 8,
    opacity: 0.6,
  },
  topBar: {
    flexDirection: 'row',
    height: 44,
  },
  statusBadge: {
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
    color: '#B3CFE5',
    textTransform: 'capitalize',
  },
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
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F6FAFD',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  iconImage: {
    width: 38,
    height: 38,
    tintColor: Colors.primary,
  },
  noteText: {
    flex: 1,
  },
  noteTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#B3CFE5',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  noteCategory: {
    fontSize: 12,
    color: '#B3CFE5',
    opacity: 0.85,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontWeight: '600',
  },
  menuButton: {
    position: 'absolute',
    top: 20,
    right: 18,
    padding: 8,
    zIndex: 10,
  },
  progressSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 4,
  },
  progressBarBackground: {
    width: 120,
    height: 6,
    backgroundColor: Colors.light,
    borderRadius: 3,
    marginRight: 12,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: Colors.secondary,
    borderRadius: 3,
  },
  progressText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#B3CFE5',
    minWidth: 35,
  },
});

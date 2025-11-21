import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Dimensions,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { Colors } from '../../constants/colors';
import { useAuth } from '../../contexts/AuthContext';
import { Category, Note } from '../../types';
import { getNotes, saveNote } from '../../utils/storage';

const { width } = Dimensions.get('window');

export default function NoteEditor() {
  const params = useLocalSearchParams();
  const noteId = params.id as string;
  const isNew = noteId === 'new';
  const router = useRouter();
  const { user } = useAuth();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<Category>('personal');

  useEffect(() => {
    if (!isNew && noteId) {
      loadNote();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [noteId, isNew]);

  const loadNote = async () => {
    const notes = await getNotes();
    const note = notes.find(n => n.id === noteId);
    if (note) {
      setTitle(note.title);
      setContent(note.content);
      setCategory(note.category);
      
      // Update lastViewed timestamp
      const updatedNote: Note = {
        ...note,
        lastViewed: new Date().toISOString(),
      };
      await saveNote(updatedNote);
    }
  };

  const handleSave = async () => {
    if (!user) return;

    if (!content.trim()) {
      Alert.alert('Error', 'Please enter note content');
      return;
    }

    const existingNote = isNew ? null : await loadExistingNote();
    
    const note: Note = {
      id: isNew ? Date.now().toString() : noteId,
      userId: user.id,
      title: title.trim(),
      content: content.trim(),
      category,
      dateAdded: isNew ? new Date().toISOString() : existingNote?.dateAdded || new Date().toISOString(),
      dateUpdated: isNew ? undefined : new Date().toISOString(),
      lastViewed: existingNote?.lastViewed || new Date().toISOString(),
    };

    const success = await saveNote(note);
    if (success) {
      Alert.alert('Success', isNew ? 'Note created successfully' : 'Note updated successfully', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } else {
      Alert.alert('Error', 'Failed to save note');
    }
  };

  const loadExistingNote = async (): Promise<Note | undefined> => {
    const notes = await getNotes();
    return notes.find(n => n.id === noteId);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{isNew ? 'New Note' : 'Edit Note'}</Text>
        <TouchableOpacity onPress={handleSave} style={styles.headerButton}>
          <Ionicons name="checkmark" size={24} color={Colors.white} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Title (Optional)</Text>
            <TextInput
              style={styles.titleInput}
              placeholder="Enter note title"
              placeholderTextColor={Colors.textLight}
              value={title}
              onChangeText={setTitle}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Category</Text>
            <View style={styles.categoryContainer}>
              <TouchableOpacity
                style={[
                  styles.categoryButton,
                  category === 'work' && styles.categoryButtonActive,
                  { backgroundColor: category === 'work' ? Colors.completed : Colors.white },
                ]}
                onPress={() => setCategory('work')}
              >
                <Ionicons
                  name="briefcase"
                  size={20}
                  color={category === 'work' ? Colors.primary : Colors.textLight}
                />
                <Text
                  style={[
                    styles.categoryButtonText,
                    category === 'work' && styles.categoryButtonTextActive,
                  ]}
                >
                  Work
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.categoryButton,
                  category === 'study' && styles.categoryButtonActive,
                  { backgroundColor: category === 'study' ? Colors.rejected : Colors.white },
                ]}
                onPress={() => setCategory('study')}
              >
                <Ionicons
                  name="school"
                  size={20}
                  color={category === 'study' ? Colors.primary : Colors.textLight}
                />
                <Text
                  style={[
                    styles.categoryButtonText,
                    category === 'study' && styles.categoryButtonTextActive,
                  ]}
                >
                  Study
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.categoryButton,
                  category === 'personal' && styles.categoryButtonActive,
                  { backgroundColor: category === 'personal' ? Colors.running : Colors.white },
                ]}
                onPress={() => setCategory('personal')}
              >
                <Ionicons
                  name="person"
                  size={20}
                  color={category === 'personal' ? Colors.primary : Colors.textLight}
                />
                <Text
                  style={[
                    styles.categoryButtonText,
                    category === 'personal' && styles.categoryButtonTextActive,
                  ]}
                >
                  Personal
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Note Content</Text>
            <TextInput
              style={styles.contentInput}
              placeholder="Write your note here..."
              placeholderTextColor={Colors.textLight}
              value={content}
              onChangeText={setContent}
              multiline
              numberOfLines={10}
              textAlignVertical="top"
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.primary,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 20,
    paddingHorizontal: width * 0.05,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: width < 375 ? 18 : 20,
    fontWeight: 'bold',
    color: Colors.white,
  },
  content: {
    flex: 1,
  },
  form: {
    padding: width * 0.05,
  },
  inputContainer: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 12,
  },
  titleInput: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: Colors.text,
  },
  categoryContainer: {
    flexDirection: width < 375 ? 'column' : 'row',
    justifyContent: 'space-between',
  },
  categoryButton: {
    flex: width < 375 ? undefined : 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginHorizontal: width < 375 ? 0 : 4,
    marginVertical: width < 375 ? 4 : 0,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  categoryButtonActive: {
    borderColor: Colors.primary,
  },
  categoryButtonText: {
    fontSize: 14,
    color: Colors.textLight,
    marginLeft: 8,
    fontWeight: '500',
  },
  categoryButtonTextActive: {
    color: Colors.primary,
    fontWeight: '600',
  },
  contentInput: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: Colors.text,
    minHeight: 200,
  },
});

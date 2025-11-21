import AsyncStorage from '@react-native-async-storage/async-storage';
import { Note, User } from '../types';

const USERS_KEY = '@users';
const NOTES_KEY = '@notes';
const CURRENT_USER_KEY = '@current_user';

// User Storage
export const saveUser = async (user: User): Promise<boolean> => {
  try {
    const users = await getUsers();
    const existingIndex = users.findIndex(u => u.id === user.id);
    
    if (existingIndex >= 0) {
      users[existingIndex] = user;
    } else {
      users.push(user);
    }
    
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
    return true;
  } catch (error) {
    console.error('Error saving user:', error);
    return false;
  }
};

export const getUsers = async (): Promise<User[]> => {
  try {
    const usersJson = await AsyncStorage.getItem(USERS_KEY);
    return usersJson ? JSON.parse(usersJson) : [];
  } catch (error) {
    console.error('Error getting users:', error);
    return [];
  }
};

export const getUserByEmail = async (email: string): Promise<User | null> => {
  const users = await getUsers();
  return users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
};

export const setCurrentUser = async (userId: string): Promise<void> => {
  await AsyncStorage.setItem(CURRENT_USER_KEY, userId);
};

export const getCurrentUser = async (): Promise<User | null> => {
  try {
    const userId = await AsyncStorage.getItem(CURRENT_USER_KEY);
    if (!userId) return null;
    
    const users = await getUsers();
    return users.find(u => u.id === userId) || null;
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
};

export const clearCurrentUser = async (): Promise<void> => {
  await AsyncStorage.removeItem(CURRENT_USER_KEY);
};

// Notes Storage
export const saveNote = async (note: Note): Promise<boolean> => {
  try {
    const notes = await getNotes();
    const existingIndex = notes.findIndex(n => n.id === note.id);
    
    if (existingIndex >= 0) {
      notes[existingIndex] = note;
    } else {
      notes.push(note);
    }
    
    await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
    return true;
  } catch (error) {
    console.error('Error saving note:', error);
    return false;
  }
};

export const getNotes = async (): Promise<Note[]> => {
  try {
    const notesJson = await AsyncStorage.getItem(NOTES_KEY);
    return notesJson ? JSON.parse(notesJson) : [];
  } catch (error) {
    console.error('Error getting notes:', error);
    return [];
  }
};

export const getNotesByUserId = async (userId: string): Promise<Note[]> => {
  const notes = await getNotes();
  return notes.filter(n => n.userId === userId);
};

export const deleteNote = async (noteId: string): Promise<boolean> => {
  try {
    const notes = await getNotes();
    const filteredNotes = notes.filter(n => n.id !== noteId);
    await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(filteredNotes));
    return true;
  } catch (error) {
    console.error('Error deleting note:', error);
    return false;
  }
};

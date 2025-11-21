# React Native Note App - Component Structure

## Project Structure

```
app/
├── (tabs)/
│   └── index.tsx                 # Home screen with notes list
├── note/
│   └── editor/
│       └── [id].tsx              # Note editor screen (create/edit notes)
├── login.tsx                     # Login screen
├── register.tsx                  # Registration screen
├── profile.tsx                   # User profile screen
└── _layout.tsx                   # Root layout

components/
├── NoteCard.tsx                  # Reusable note card component
├── SearchBar.tsx                 # Search input component
├── CategoryFilter.tsx            # Category filter chips
├── SortButton.tsx                # Sort order toggle button
├── DateSelector.tsx              # Horizontal date selector
└── index.ts                      # Component exports

constants/
└── colors.ts                     # Color palette

types/
└── index.ts                      # TypeScript interfaces

utils/
└── storage.ts                    # AsyncStorage utilities

contexts/
└── AuthContext.tsx               # Authentication context
```

## Component Documentation

### NoteCard Component
**Location:** `components/NoteCard.tsx`

A complex card component that displays note information with a multi-section layout.

**Props:**
- `note: Note` - The note object to display
- `onDelete: (noteId: string) => void` - Callback when delete is triggered

**Features:**
- Timeline strip showing created/updated times
- Status badge (Updated/Completed)
- Last viewed information
- Category-based color coding
- Progress tracking
- Delete menu button

**Responsive:** Automatically adjusts to screen width

---

### SearchBar Component
**Location:** `components/SearchBar.tsx`

A text input with search icon for filtering notes.

**Props:**
- `value: string` - Current search value
- `onChangeText: (text: string) => void` - Search text change handler
- `placeholder?: string` - Optional placeholder text (default: "Search notes...")

---

### CategoryFilter Component
**Location:** `components/CategoryFilter.tsx`

Horizontal scrollable category chips for filtering notes.

**Props:**
- `selectedCategory: Category | 'all'` - Currently selected category
- `onCategorySelect: (category: Category | 'all') => void` - Category selection handler

**Categories:** All, Work, Study, Personal

---

### SortButton Component
**Location:** `components/SortButton.tsx`

Toggle button for sorting notes by date.

**Props:**
- `sortOrder: SortOrder` - Current sort order ('asc' | 'desc')
- `onToggle: () => void` - Toggle handler

---

### DateSelector Component
**Location:** `components/DateSelector.tsx`

Horizontal date picker showing 5 days (2 days before and after today).

**Props:**
- `selectedDate: Date` - Currently selected date
- `onDateSelect: (date: Date) => void` - Date selection handler

---

## Screen Documentation

### Home Screen (index.tsx)
**Location:** `app/(tabs)/index.tsx`

Main screen displaying all notes with filtering and sorting capabilities.

**Features:**
- Note list with FlatList
- Search functionality
- Category filtering
- Sort by date (ascending/descending)
- Date selector
- Empty state
- Floating action button for creating notes

**Responsive Features:**
- Dynamic padding based on screen width
- Adjusted font sizes for smaller screens
- Flexible button positioning

---

### Note Editor Screen
**Location:** `app/note/editor.tsx`

Create and edit note screen.

**Query Parameters:**
- `id: string` - Note ID or 'new' for creating new note

**Features:**
- Title input (optional)
- Category selection (Work, Study, Personal)
- Content editor (multiline)
- Auto-save on back navigation
- Last viewed tracking

**Responsive Features:**
- Adjusted header padding for different screen sizes
- Flexible category button layout (vertical on small screens)
- Dynamic font sizing

---

## Naming Conventions

### File Naming
- **Components:** PascalCase (e.g., `NoteCard.tsx`)
- **Screens:** camelCase (e.g., `index.tsx`, `[id].tsx`)
- **Utilities:** camelCase (e.g., `storage.ts`)
- **Constants:** camelCase (e.g., `colors.ts`)

### Component Naming
- Use descriptive names that indicate purpose
- Avoid generic names like `[id].tsx` - use descriptive paths like `note/editor/[id].tsx`

### Variable Naming
- Use camelCase for variables and functions
- Use PascalCase for types and interfaces
- Use UPPER_CASE for constants

---

## Responsive Design

The app uses `Dimensions.get('window')` to create responsive layouts:

```typescript
const { width } = Dimensions.get('window');

// Example usage
paddingHorizontal: width * 0.05,  // 5% of screen width
fontSize: width < 375 ? 16 : 18,   // Smaller text on small screens
```

**Breakpoints:**
- Small screens: width < 375px
- Normal screens: width >= 375px

---

## Color Palette

Defined in `constants/colors.ts`:

- `#0A1931` - Primary (dark navy)
- `#B3CFE5` - Secondary (light blue)
- `#4A7FA7` - Accent (medium blue)
- `#1A3D63` - Dark (deep blue)
- `#F6FAFD` - Light (off white)

**Category Colors:**
- Work: `#B3CFE5` (light blue)
- Study: `#4A7FA7` (medium blue)
- Personal: `#1A3D63` (deep blue)

---

## Best Practices

1. **Component Reusability:** All UI elements used in multiple places are extracted into reusable components
2. **Separation of Concerns:** Business logic separated from UI components
3. **Type Safety:** TypeScript interfaces for all data structures
4. **Responsive Design:** Use relative sizing and screen width-based adjustments
5. **Consistent Styling:** Centralized color palette and consistent spacing
6. **Clear File Organization:** Logical folder structure with descriptive names

---

## Future Improvements

- Add animation to component transitions
- Implement skeleton loading states
- Add gesture handlers for swipe-to-delete
- Create more granular responsive breakpoints
- Add dark mode support
- Implement haptic feedback

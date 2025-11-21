# React Native Note-Taking App

A secure, feature-rich note-taking application built with React Native and Expo Router, featuring user authentication, category-based organization, and full CRUD functionality.

## Features

### User Management
- **Authentication**
  - User registration with email, username, and password
  - Secure login system
  - Protected routing (authenticated users only)
  
- **Profile Management**
  - Update username, email, and password
  - View user profile information
  - Logout functionality

### Notes Management
- **Create**: Add new notes with title (optional), content, and category
- **Read**: View all notes in a beautiful card-based layout
- **Update**: Edit existing notes with automatic timestamp tracking
- **Delete**: Remove notes with confirmation dialog
- **Categories**: Organize notes into Work, Study, or Personal categories
- **Search**: Real-time search across note titles and content
- **Sort**: Sort notes by date (newest first or oldest first)

### Design
- Beautiful UI inspired by modern task management apps
- Custom color palette:
  - Primary: `#0A1931` (Dark Navy Blue)
  - Secondary: `#B3CFE5` (Light Blue)
  - Accent: `#4A7FA7` (Medium Blue)
  - Dark: `#1A3D63` (Deep Blue)
  - Light: `#F6FAFD` (Off White)
- Category-specific color coding for visual organization
- Date selector for filtering notes by date
- Smooth animations and transitions

## Project Structure

```
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx       # Tab navigation layout
│   │   └── index.tsx          # Home screen with notes list
│   ├── note/
│   │   └── [id].tsx           # Note editor (create/edit)
│   ├── _layout.tsx            # Root layout with auth provider
│   ├── index.tsx              # Initial route handler
│   ├── login.tsx              # Login screen
│   ├── register.tsx           # Registration screen
│   └── profile.tsx            # User profile screen
├── constants/
│   └── colors.ts              # Color palette
├── contexts/
│   └── AuthContext.tsx        # Authentication context
├── types/
│   └── index.ts               # TypeScript type definitions
└── utils/
    └── storage.ts             # AsyncStorage utility functions
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Run on your preferred platform:
   - Press `a` for Android
   - Press `i` for iOS
   - Press `w` for web

## Dependencies

- **expo**: ~54.0.25
- **expo-router**: ~6.0.15
- **react-native**: 0.81.5
- **@react-native-async-storage/async-storage**: For local data persistence
- **@expo/vector-icons**: For icons
- **@react-navigation/native**: For navigation
- **@react-navigation/bottom-tabs**: For tab navigation

## Usage

### First Time Setup
1. Launch the app
2. Click "Sign Up" on the login screen
3. Enter your email, username, and password
4. You'll be automatically logged in

### Creating Notes
1. Tap the floating "+" button on the home screen
2. Enter a title (optional)
3. Select a category (Work, Study, or Personal)
4. Write your note content
5. Tap the checkmark to save

### Managing Notes
- **Edit**: Tap on any note card to edit it
- **Delete**: Tap the three-dot menu on a note and select "Delete"
- **Search**: Use the search bar to find notes by title or content
- **Filter**: Select a category chip to filter notes
- **Sort**: Toggle between newest/oldest first using the sort button

### Profile Management
1. Tap the profile icon in the header
2. Tap the edit icon to enable editing
3. Update your information
4. Tap the checkmark to save changes

## Technical Features

- **Type Safety**: Full TypeScript implementation
- **State Management**: React Context for authentication
- **Data Persistence**: AsyncStorage for offline data storage
- **Protected Routes**: Automatic redirection based on authentication state
- **Real-time Updates**: Notes refresh automatically when navigating back
- **Form Validation**: Input validation for all user inputs
- **Responsive Design**: Works on all screen sizes

## Security Notes

⚠️ **Note**: This is a demonstration app. In a production environment:
- Passwords should be hashed (use bcrypt or similar)
- Use secure token-based authentication (JWT)
- Implement proper API backend
- Add data encryption for sensitive information
- Use HTTPS for all network communications

## Future Enhancements

- Note sharing functionality
- Rich text editor
- Image attachments
- Note reminders/notifications
- Cloud sync
- Dark mode support
- Export notes to PDF
- Voice notes
- Tags and advanced filtering

## License

This project is created for educational purposes as part of a React Native curriculum.

## Author

Built with ❤️ using React Native and Expo

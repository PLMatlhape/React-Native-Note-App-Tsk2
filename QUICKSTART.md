# Quick Start Guide

## 🚀 Getting Started

### Prerequisites
- Node.js installed on your computer
- Expo Go app installed on your mobile device (optional)

### Running the App

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Development Server**
   ```bash
   npm start
   ```

3. **Run on Your Device**
   - **iOS**: Press `i` in terminal
   - **Android**: Press `a` in terminal
   - **Web**: Press `w` in terminal
   - **Expo Go**: Scan the QR code with your phone

## 📱 First Time User Guide

### 1. Create an Account
- Open the app
- Tap "Sign Up"
- Enter:
  - Username (e.g., "john_doe")
  - Email (e.g., "john@example.com")
  - Password (minimum 6 characters)
  - Confirm password
- Tap "Sign Up" button

### 2. Create Your First Note
- Tap the blue **+** button at the bottom right
- (Optional) Add a title
- Select a category:
  - 📋 **Work**: For work-related tasks and notes
  - 📚 **Study**: For educational content
  - 👤 **Personal**: For personal notes
- Write your note content
- Tap the **✓** (checkmark) in the header to save

### 3. Manage Your Notes

#### View Notes
- All notes appear as colored cards on the home screen
- Cards show:
  - Status badge (Completed/Updated)
  - Note title
  - Category type
  - Time created
  - Update timestamp (if edited)

#### Search Notes
- Use the search bar at the top
- Type any keyword
- Results filter in real-time

#### Filter by Category
- Tap category chips below the search bar:
  - **All**: Show all notes
  - **Work**: Show only work notes
  - **Study**: Show only study notes
  - **Personal**: Show only personal notes

#### Sort Notes
- Tap the sort button (arrow icon)
- Toggle between:
  - **Newest First** (default)
  - **Oldest First**

#### Edit a Note
- Tap on any note card
- Make your changes
- Tap the checkmark to save
- The note will show an "Updated" badge with timestamp

#### Delete a Note
- Tap the three dots (⋮) on a note card
- Select "Delete"
- Confirm deletion

### 4. Manage Your Profile
- Tap the profile icon in the header
- Tap the edit icon (pencil) to enable editing
- Update your:
  - Username
  - Email
  - Password (optional - leave blank to keep current)
- Tap the checkmark to save

### 5. Logout
- Go to Profile screen
- Scroll down
- Tap the "Logout" button
- Confirm logout

## 🎨 Color Coding

Notes are color-coded by category:
- **Work**: Light Blue (#B3CFE5)
- **Study**: Cyan Blue (#4FC3F7)
- **Personal**: Lavender (#D4BADD)

## 💡 Tips

1. **Use descriptive titles** to find notes easily
2. **Organize with categories** for better management
3. **Search is powerful** - it searches both titles and content
4. **Date selector** at the top helps visualize your schedule
5. **Profile updates** are saved immediately

## 🔒 Security

- Your data is stored locally on your device
- No internet connection required
- Use a strong password
- Remember your credentials (no password recovery yet)

## ⚠️ Important Notes

- This is a demonstration app for educational purposes
- Data is stored locally using AsyncStorage
- Clearing app data will delete all notes and user information
- Passwords are stored in plain text (not recommended for production)

## 🐛 Troubleshooting

### App won't start
```bash
# Clear cache and restart
npm start --clear
```

### Notes not showing
- Pull down to refresh the notes list
- Check if you're filtering by a specific category

### Can't login
- Ensure you're using the correct email and password
- Email is case-insensitive
- Password is case-sensitive

## 📞 Need Help?

If you encounter any issues:
1. Check the console for error messages
2. Restart the development server
3. Clear the app data and try again

---

Enjoy using your Note-Taking App! 📝

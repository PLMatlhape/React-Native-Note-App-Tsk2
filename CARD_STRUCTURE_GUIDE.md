# Note Card Structure Guide

## Color-Coded Container Layout

Based on your design breakdown, the card is now structured with separate containers:

### 🟣 PURPLE SECTION - Left Timeline Strip
```tsx
<View style={styles.timelineStrip}>
  <Text>10 am</Text>      // Created time
  <View />                // Connector line
  <Text>02 pm</Text>      // Updated time (or "- -")
</View>
```
- **Width**: 70px
- **Background**: Primary color (#0A1931)
- **Position**: Left side, full height
- **Border Radius**: Left corners rounded (20px)

### 🟢 GREEN SECTION - Status Badge (Top Left)
```tsx
<View style={styles.statusBadge}>
  <Text>Completed</Text>
</View>
```
- **Background**: Completed color (light green)
- **Position**: Top bar, left half
- **Flex**: 1 (takes 50% width)

### 🔵 CYAN SECTION - Last Viewed Badge (Top Right)
```tsx
<View style={styles.lastViewedBadge}>
  <Text>2 hrs ago</Text>
</View>
```
- **Background**: Secondary color (light blue)
- **Position**: Top bar, right half
- **Flex**: 1 (takes 50% width)
- **Border Radius**: Top right corner rounded (20px)

### 🔴 RED SECTION - Main Content Area
```tsx
<TouchableOpacity style={styles.mainContentArea}>
  {/* Icon + Title + Menu */}
  <View style={styles.contentRow}>
    <View style={styles.iconContainer}>[Icon]</View>
    <View style={styles.noteText}>
      <Text>WEB DESIGN</Text>
      <Text>CLIENT PROJECT</Text>
    </View>
    <TouchableOpacity>[⋮ Menu]</TouchableOpacity>
  </View>
  
  {/* Progress Bar */}
  <View style={styles.progressSection}>
    <View style={styles.progressBarBackground}>
      <View style={styles.progressBarFill} />
    </View>
    <Text>100%</Text>
  </View>
</TouchableOpacity>
```
- **Background**: Category color (work=green, study=red, personal=yellow)
- **Position**: Below top bar, main content area
- **Border Radius**: Bottom right corner rounded (20px)

## Component Hierarchy

```
noteCardContainer (outer wrapper)
  └── cardWrapper (flexDirection: 'row')
      ├── timelineStrip (PURPLE - 70px wide)
      │   ├── Text (created time)
      │   ├── View (connector)
      │   └── Text (updated time)
      │
      └── cardRightSection (flex: 1)
          ├── topBar (flexDirection: 'row')
          │   ├── statusBadge (GREEN - flex: 1)
          │   └── lastViewedBadge (CYAN - flex: 1)
          │
          └── mainContentArea (RED - TouchableOpacity)
              ├── contentRow
              │   ├── iconContainer
              │   ├── noteText
              │   │   ├── noteTitle
              │   │   └── noteCategory
              │   └── menuButton
              │
              └── progressSection
                  ├── progressBarBackground
                  │   └── progressBarFill
                  └── progressText
```

## Key Layout Features

1. **Flex Row Container**: Main wrapper uses `flexDirection: 'row'` to place purple strip on left
2. **Top Bar Split**: Green and cyan sections each take 50% width using `flex: 1`
3. **Nested Structure**: Right section contains top bar and main content stacked vertically
4. **Rounded Corners**:
   - Purple: Left corners (20px)
   - Cyan: Top right corner (20px)
   - Red: Bottom right corner (20px)
5. **Overflow Hidden**: Card wrapper has `overflow: 'hidden'` to clip rounded corners properly

## Color Mapping

- **Purple Strip**: `Colors.primary` (#0A1931)
- **Green Badge**: `Colors.completed` (light green from palette)
- **Cyan Badge**: `Colors.secondary` (#B3CFE5)
- **Red Area**: Dynamic based on category
  - Work: `Colors.completed`
  - Study: `Colors.rejected`
  - Personal: `Colors.running`

## Responsive Behavior

- Purple strip: Fixed 70px width
- Right section: `flex: 1` (takes remaining space)
- Top bar badges: Equal width split (50/50)
- Progress bar: Fixed 100px width, aligned right

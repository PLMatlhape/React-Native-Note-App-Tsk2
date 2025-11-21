# Note Card Design - Detailed Layout

## Inspiration Match

The note cards have been redesigned to precisely match the inspiration image with the following layout:

### Card Structure

```
┌─────────────────────────────────────────────────────┐
│  [Completed]                             [⋮ Menu]   │  ← Status badge + Menu
│                                                      │
│  [Icon]  Note Title                                 │  ← Icon + Title
│          Category note                              │  ← Subtitle
│                                                      │
│  ●  10:30 am                    ━━━━━━━━━━  100%   │  ← Timeline
│  │                              Last viewed:         │
│  ●  02:45 pm                    2 hrs               │
│     or "No update"                                  │
└─────────────────────────────────────────────────────┘
```

## Timeline Section (Bottom)

### Left Side - Time Indicators
1. **First row (Created time)**
   - Small dot (●) indicator
   - Time in 12-hour format: "10:30 am"
   - Shows when the note was created

2. **Connector line**
   - Vertical line connecting the two time points
   
3. **Second row (Updated time)**
   - Small dot (●) indicator
   - Time in 12-hour format: "02:45 pm" 
   - Shows "No update" if the note has never been updated

### Right Side - Progress & Last Viewed

1. **Progress bar + Percentage**
   - Horizontal progress bar (60px wide)
   - Shows completion percentage (0-100%)
   - Calculated based on last viewed vs created time

2. **Last viewed indicator**
   - Shows time elapsed since last view
   - Format changes dynamically:
     - Under 60 minutes: "45 mins"
     - Under 24 hours: "5 hrs"
     - Under 30 days: "3 days"
     - 30+ days: "2 mos"
   - Shows "Never viewed" for newly created notes

## Updated Data Model

The `Note` interface now includes:
```typescript
interface Note {
  id: string;
  userId: string;
  title: string;
  content: string;
  category: Category;
  dateAdded: string;        // Creation timestamp
  dateUpdated?: string;     // Last edit timestamp
  lastViewed?: string;      // NEW: Last time note was opened
}
```

## Automatic Tracking

- **lastViewed** is automatically updated whenever a note is opened in the editor
- **dateUpdated** is set when saving changes to existing notes
- **dateAdded** is set once when creating a new note

## Visual Features

- Color-coded by category (work/study/personal)
- Status badge shows "Completed" or "Updated" based on modification history
- Progress bar fills based on viewing activity
- Timeline uses dots and connectors for clear visual flow
- All times in 12-hour format with am/pm indicators

## Implementation Details

### Key Functions
- `formatTime()` - Converts ISO date to 12-hour format
- `getTimeDifferenceString()` - Calculates human-readable time differences
- `getProgressPercentage()` - Calculates viewing progress (0-100%)

### Color Palette
- Dots & connectors: Primary color (#0A1931)
- Progress bar: Primary color fill on semi-transparent background
- Text: Primary text color for consistency

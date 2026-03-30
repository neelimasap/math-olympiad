# Database System

The Math Olympiad app now uses **IndexedDB** for robust client-side data storage, replacing the previous localStorage implementation.

## Features

- **IndexedDB**: Browser-native database with SQL-like capabilities
- **Async Operations**: Non-blocking database operations
- **Data Persistence**: Survives browser restarts and crashes
- **Backup/Restore**: Export and import user data
- **Migration Support**: Versioned database schema

## Database Structure

### Database Name: `math-olympiad-db`
### Version: 1

#### Object Stores:
1. **`progress`** - Main progress data
2. **`dailyStreak`** - Daily streak tracking

## Data Manager

The `DataManager` class provides utilities for:
- **Export Data**: Download user progress as JSON
- **Import Data**: Restore from backup file
- **Clear Data**: Reset all user data

## Migration from localStorage

The app automatically migrates existing localStorage data to IndexedDB on first run. Old localStorage keys are preserved for backward compatibility.

## Browser Support

IndexedDB is supported in all modern browsers:
- Chrome 24+
- Firefox 16+
- Safari 10+
- Edge 12+

## Development

Database operations are handled by the `dbService` in `src/lib/database.ts`. All database interactions are async and include proper error handling.
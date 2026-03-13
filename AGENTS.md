# AGENTS.md

This file contains instructions for AI agents working on this codebase.

## Project Overview

This is a macOS Reminders clone - a pure frontend SPA built with React 19 + TypeScript + Vite + Tailwind CSS + Zustand.

**Current Status**: ✅ MVP Version Complete - All core features implemented

## Technology Stack

- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite 8.x
- **State Management**: Zustand 5.x
- **Styling**: Tailwind CSS 3.x
- **Storage**: localStorage
- **Utilities**: uuid

## Build & Development Commands

```bash
# Install dependencies
npm install

# Start development server (runs on http://localhost:3000)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Testing Commands

(To be configured once test framework is set up)

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run specific test file
npm test -- path/to/file.test.tsx

# Run tests with coverage
npm run test:coverage
```

## Linting & Formatting

(To be configured)

```bash
# Run linter
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format
```

## Code Style Guidelines

### Imports

- Group imports in this order:
  1. React and React-related imports
  2. Third-party libraries
  3. Internal stores and utilities
  4. Components
  5. Types
  6. CSS/styles

- Use absolute imports with `@/` prefix once configured

### Naming Conventions

- **Components**: PascalCase (e.g., `ReminderItem`, `Sidebar`)
- **Files**: PascalCase for components, camelCase for utilities and stores
- **Hooks**: `use` prefix (e.g., `useReminderStore`)
- **Constants**: UPPER_SNAKE_CASE
- **Variables/functions**: camelCase
- **Types/Interfaces**: PascalCase, with `I` prefix only for interfaces when necessary

### React Components

- Use function components with hooks exclusively
- Prefer named exports over default exports for components
- Use `React.memo` for performance optimization where appropriate
- Use `useMemo` and `useCallback` for expensive calculations and callbacks

### TypeScript

- Use TypeScript for all files
- Define types in `src/types/index.ts`
- Prefer interfaces for object definitions
- Avoid `any` type - use `unknown` with type guards instead
- Use proper typing for all function parameters and return values

### State Management

- Use Zustand store from `src/stores/reminderStore.ts`
- Keep store logic centralized
- Select only needed state in components to prevent unnecessary re-renders

### Styling

- Use Tailwind CSS utility classes
- Follow macOS design aesthetic (frosted glass, subtle shadows, smooth animations)
- Keep responsive design in mind
- Avoid custom CSS files unless absolutely necessary

### Error Handling

- Use try/catch blocks for async operations
- Provide meaningful error messages
- Handle edge cases gracefully
- Validate user input

### Git Commits

(To be established)

## Project Structure

```
src/
├── components/
│   ├── Sidebar/          # Sidebar with system and custom lists
│   │   ├── index.tsx
│   │   └── SidebarItem.tsx
│   ├── ReminderList/     # Reminder list display
│   │   └── index.tsx
│   ├── ReminderItem/     # Individual reminder item
│   │   └── index.tsx
│   ├── ReminderForm/     # Create/edit reminder modal
│   │   └── index.tsx
│   └── Toolbar/          # Top toolbar with search and add button
│       └── index.tsx
├── stores/
│   └── reminderStore.ts  # Zustand state management
├── types/
│   └── index.ts          # TypeScript type definitions
├── utils/
│   └── storage.ts        # localStorage utilities
├── App.tsx               # Root component
├── main.tsx              # Entry point
└── index.css             # Global styles with macOS glass effects
```

## Key Files

- `src/types/index.ts` - Central type definitions (Reminder, ReminderList, Priority, ViewType)
- `src/stores/reminderStore.ts` - Application state management with all CRUD operations
- `src/utils/storage.ts` - localStorage utilities for data persistence
- `docs/plans/task_plan.md` - Detailed development plan and progress tracking
- `docs/plans/progress.md` - Session log and test results

## Features Implemented

✅ **Smart Lists**: Today, Scheduled, All, Flagged views  
✅ **Custom Lists**: Work, Personal, Shopping lists (configurable)  
✅ **Reminder CRUD**: Create, edit, delete reminders  
✅ **Completion**: Mark reminders complete with animations  
✅ **Priority**: High/Medium/Low priority with color coding  
✅ **Due Dates**: Set and display due dates  
✅ **Search**: Real-time search across reminders  
✅ **Persistence**: Data saved to localStorage  
✅ **macOS UI**: Frosted glass effects, smooth animations, SF Pro font styling  

## Development Workflow

1. Read `docs/plans/task_plan.md` before making decisions
2. Update planning files after each phase completion
3. Create feature branches from main
4. Write tests for new features
5. Ensure all tests pass
6. Run linting and formatting
7. Submit pull request

## Planning with Files

This project follows the "planning-with-files" methodology:

- **task_plan.md**: Phase tracking, decisions, and errors
- **findings.md**: Research and discoveries
- **progress.md**: Session log and test results

**Always read planning files before making major decisions.**

## Notes

- This is a pure frontend application - no backend
- Data persists to localStorage automatically
- Follow the planned architecture from the docs directory
- Reference the development phases in `docs/plans/task_plan.md`
- Check `docs/plans/progress.md` for current status and test results

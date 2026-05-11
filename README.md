# My React App

This is a simple React application built with TypeScript, featuring a login form with validation and a dark theme UI.

## Table of Contents

- [Features](#features)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Components](#components)
- [Styling](#styling)
- [Validation](#validation)
- [Scripts](#scripts)
- [License](#license)

## Features

- **TypeScript Support**: Fully typed React components for better development experience
- **Form Validation**: Client-side validation for login form with real-time error feedback
- **Dark Theme**: Modern dark UI theme with responsive design
- **Modular Architecture**: Organized component and styling structure

## Installation

To get started with this project, clone the repository and install the dependencies:

```bash
git clone <repository-url>
cd my-react-app
npm install
```

## Usage

To run the application in development mode:

```bash
npm start
```

This will start the development server (usually on http://localhost:3000) and open the application in your default web browser.

To build the application for production:

```bash
npm run build
```

This creates an optimized build in the `build` folder.

## Project Structure

```
my-react-app/
├── public/
│   ├── index.html          # Main HTML template
│   └── manifest.json       # Web app manifest
├── src/
│   ├── components/
│   │   ├── App.tsx         # Main app component
│   │   └── LoginForm.tsx   # Login form with validation
│   ├── styles/
│   │   ├── App.css         # Global styles and theme
│   │   └── LoginForm.css   # Login form specific styles
│   ├── index.tsx           # App entry point
│   └── react-app-env.d.ts  # TypeScript declarations
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
└── README.md               # This file
```

## Components

### App.tsx
The root component that renders the entire application. It imports and displays the LoginForm component.

**Key Features:**
- Simple container component
- Imports global styles
- Renders LoginForm as the main content

### LoginForm.tsx
A controlled React component implementing a login form with validation.

**Key Features:**
- **State Management**: Uses React hooks (`useState`) for form data and errors
- **Controlled Inputs**: Username and password inputs are controlled components
- **Validation**: Client-side validation with custom rules
- **Error Handling**: Displays validation errors below respective fields
- **Form Submission**: Prevents default submit and validates before processing

**Props:** None (stateless functional component)

**State:**
- `username`: string - Current username input value
- `password`: string - Current password input value
- `errors`: object - Validation error messages for each field

**Methods:**
- `validate()`: Performs validation and updates error state
- `handleSubmit()`: Handles form submission event

## Styling

The application uses CSS modules with a dark theme design:

### App.css
- Global styles and theme variables
- Dark background (`#1a1a1a`)
- Flexbox layout for centering content
- Typography and base element styles

### LoginForm.css
- Component-specific styles for the login form
- Dark theme colors (grays, whites)
- Form layout and input styling
- Error message styling
- Button hover effects and transitions
- Focus states for accessibility

**Color Scheme:**
- Background: `#1a1a1a` (dark gray)
- Form Background: `#2c2c2c` (medium gray)
- Text: `#ffffff` (white), `#cccccc` (light gray)
- Accent: `#007bff` (blue)
- Errors: `#ff6b6b` (red)

## Validation

The login form implements the following validation rules:

1. **Username**:
   - Required field
   - Cannot be empty or whitespace-only

2. **Password**:
   - Required field
   - Minimum length of 6 characters

**Validation Behavior:**
- Validation occurs on form submission
- Error messages appear below respective input fields
- Errors clear when user starts typing valid input
- Form submission is blocked if validation fails

## Scripts

Available npm scripts:

- `npm start`: Starts the development server
- `npm run build`: Creates a production build
- `npm test`: Runs the test suite
- `npm run eject`: Ejects from Create React App (irreversible)

## Dependencies

**Runtime Dependencies:**
- `react`: ^17.0.2 - React library
- `react-dom`: ^17.0.2 - React DOM rendering
- `react-scripts`: 4.0.3 - Build and development tools

**Development Dependencies:**
- `typescript`: ^4.1.2 - TypeScript compiler

## Browser Support

Supports all modern browsers as defined in `browserslist` configuration:
- \>0.2% market share
- Not dead browsers
- Not Opera Mini

## License

This project is licensed under the MIT License.
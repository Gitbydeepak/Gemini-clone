# Gemini UI Clone

A React.js implementation of Google's Gemini AI interface, featuring a modern and responsive design that closely matches the original UI.

## Features

- **Sidebar Navigation**: Complete left sidebar with hamburger menu, new chat button, recent section, and bottom navigation links
- **Main Content Area**: Clean layout with Gemini title, model selector, welcome message, and interactive input field
- **Responsive Design**: Mobile-friendly layout that adapts to different screen sizes
- **Modern UI**: Smooth hover effects, transitions, and Google's Material Design-inspired styling
- **Interactive Elements**: Functional input field with plus and microphone icons

## Screenshots

The application replicates the following elements from the original Gemini interface:

- Left sidebar with navigation and sign-in prompt
- Main content area with "Meet Gemini, your personal AI assistant" message
- Input field with placeholder text "Ask Gemini"
- Model selector showing "2.5 Flash"
- Footer text with Google terms and privacy policy

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository or download the files
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm start
```

5. Open [http://localhost:3000](http://localhost:3000) to view it in the browser

## Project Structure

```
src/
├── components/
│   ├── Sidebar.js          # Left navigation sidebar
│   ├── Sidebar.css         # Sidebar styling
│   ├── MainContent.js      # Main content area
│   └── MainContent.css     # Main content styling
├── App.js                  # Main app component
├── App.css                 # App-level styles
├── index.js                # React entry point
└── index.css               # Global styles
```

## Technologies Used

- **React 18**: Modern React with hooks and functional components
- **Lucide React**: Beautiful and consistent icon library
- **CSS3**: Custom styling with modern CSS features
- **Create React App**: Zero-configuration React development environment

## Customization

The application is built with modular components and can be easily customized:

- Modify colors in the CSS files to match your brand
- Add new navigation items in the sidebar
- Extend the input functionality to connect with actual AI services
- Add authentication for the sign-in functionality

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is for educational purposes and is not affiliated with Google or Gemini.

## Contributing

Feel free to submit issues and enhancement requests! 
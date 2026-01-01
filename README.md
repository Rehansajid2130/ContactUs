# Contact Us Page

A modern, responsive contact page built with React and Vite. This project features a clean UI with multiple contact methods, a contact form, and reusable components.

## 🚀 Features

- **Responsive Navigation Bar** - Simple and clean navbar with navigation links
- **Contact Form** - User-friendly contact form with name, email, and message fields
- **Multiple Contact Methods** - Support chat, phone call, and email form options
- **Reusable Button Component** - Customizable button component with primary and secondary styles
- **React Icons Integration** - Beautiful icons from react-icons library
- **Modern UI/UX** - Clean and intuitive user interface design
- **Fast Development** - Built with Vite for lightning-fast hot module replacement (HMR)
- **Component-Based Architecture** - Modular React components for easy maintenance

## 🛠️ Tech Stack

- **React** ^19.1.1 - UI library
- **React DOM** ^19.1.1 - React rendering
- **React Icons** ^5.5.0 - Icon library
- **Vite** ^7.1.7 - Build tool and dev server
- **ESLint** - Code linting and quality assurance

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd Project_2
```

2. Install dependencies:
```bash
npm install
```

## 🎯 Usage

### Development Server

Start the development server with hot reload:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the next available port).

### Build for Production

Create an optimized production build:
```bash
npm run build
```

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

### Linting

Run ESLint to check for code quality issues:
```bash
npm run lint
```

## 📁 Project Structure

```
Project_2/
├── public/              # Static assets
├── src/
│   ├── assets/         # Images and SVG files
│   │   ├── contact_img.svg
│   │   └── react.svg
│   ├── components/      # React components
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── MiddleContent.jsx
│   │   ├── MiddleContent.css
│   │   ├── Button.jsx
│   │   └── Button.css
│   ├── App.jsx         # Main app component
│   ├── App.css         # App styles
│   ├── main.jsx        # Application entry point
│   └── index.css       # Global styles
├── index.html          # HTML template
├── vite.config.js      # Vite configuration
├── eslint.config.js    # ESLint configuration
└── package.json        # Project dependencies
```

## 🎨 Components

### Navbar
- Simple navigation bar with links (Home, About, Contact)
- Clean and minimal design

### MiddleContent
- **Contact Header** - Title and description section
- **Contact Methods** - Three ways to reach out:
  - Via Support Chat (with message icon)
  - Via Call (with phone icon)
  - Via Email Form (with email icon)
- **Contact Form** - Input fields for:
  - Name
  - Email
  - Message (textarea)
- **Submit Button** - Form submission button
- **Contact Illustration** - Visual SVG image

### Button
- Reusable button component with props:
  - `text` - Button label
  - `icon` - React icon component (optional)
  - `isoutline` - Boolean to toggle between primary and secondary styles
- Supports both primary (filled) and secondary (outlined) button styles

## 💡 Component Usage Example

```jsx
// Primary button with icon
<Button
  text="VIA SUPPORT CHAT"
  isoutline={false}
  icon={<MdOutlineMessage size={25} />}
/>

// Secondary button with icon
<Button
  text="VIA EMAIL FORM"
  isoutline={true}
  icon={<MdOutlineMailOutline size={20} />}
/>

// Simple button without icon
<Button text="Submit" />
```

## 🔧 Configuration

The project uses Vite as the build tool. Configuration can be modified in `vite.config.js`.

ESLint rules are configured in `eslint.config.js` following modern React best practices.

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎯 Future Enhancements

Potential improvements for this project:
- Form validation
- Form submission handling
- Backend integration
- Responsive design improvements
- Animation effects
- Dark mode support

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ using React, Vite, and React Icons

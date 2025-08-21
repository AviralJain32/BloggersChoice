# BlogHub - Modern Blogging Platform

A professional, modern blogging platform built with React, featuring a beautiful UI, enhanced user experience, and robust functionality.

## ✨ Features

### 🎨 **Modern UI/UX**
- **Professional Design**: Clean, modern interface with beautiful gradients and animations
- **Responsive Layout**: Fully responsive design that works on all devices
- **Dark/Light Theme Support**: Built-in theme system with custom color palettes
- **Smooth Animations**: Subtle animations and transitions for better user experience
- **Typography**: Custom font combinations (Inter + Merriweather) for optimal readability

### 🔐 **Authentication System**
- **Secure Login/Signup**: Enhanced forms with validation and error handling
- **User Profiles**: User avatars and profile information display
- **Session Management**: Persistent login sessions with Redux state management
- **Form Validation**: Real-time validation with helpful error messages

### 📝 **Content Management**
- **Rich Text Editor**: Enhanced TinyMCE editor with custom styling
- **Image Upload**: Drag-and-drop image upload with preview
- **Post Management**: Create, edit, delete, and manage blog posts
- **Draft System**: Save posts as drafts or publish immediately
- **SEO-Friendly URLs**: Automatic slug generation from post titles

### 🔍 **Discovery & Search**
- **Search Functionality**: Real-time search across post titles and content
- **Filtering**: Filter posts by status (published/draft)
- **Grid Layout**: Beautiful card-based layout for post discovery
- **Pagination**: Efficient post loading and navigation

### 📱 **User Experience**
- **Loading States**: Beautiful loading animations and skeleton screens
- **Error Handling**: Graceful error handling with user-friendly messages
- **Empty States**: Helpful empty state designs with call-to-action buttons
- **Mobile Navigation**: Responsive mobile menu with smooth animations

## 🛠️ Tech Stack

- **Frontend**: React 18 with Vite
- **State Management**: Redux Toolkit
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS with custom design system
- **Forms**: React Hook Form with validation
- **Rich Text Editor**: TinyMCE
- **Backend**: Appwrite (Auth, Database, Storage)
- **Icons**: Custom SVG icons and Heroicons

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Appwrite account and project setup

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd bloghub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   VITE_APPWRITE_URL=your_appwrite_url
   VITE_APPWRITE_PROJECT_ID=your_project_id
   VITE_APPWRITE_DATABASE_ID=your_database_id
   VITE_APPWRITE_COLLECTION_ID=your_collection_id
   VITE_APPWRITE_BUCKET_ID=your_bucket_id
   VITE_APPWRITE_API_KEY=your_api_key
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## 📁 Project Structure

```
src/
├── appwrite/          # Appwrite configuration and services
├── assets/           # Static assets (images, icons)
├── components/       # Reusable UI components
│   ├── header/      # Header and navigation components
│   ├── footer/      # Footer component
│   ├── container/   # Layout containers
│   └── post-form/   # Post creation/editing form
├── conf/            # Configuration files
├── pages/           # Page components
├── store/           # Redux store and slices
└── main.jsx         # Application entry point
```

## 🎨 Design System

### Colors
- **Primary**: Blue gradient (#3B82F6 to #1D4ED8)
- **Secondary**: Gray scale (#F8FAFC to #0F172A)
- **Success**: Green (#10B981)
- **Warning**: Yellow (#F59E0B)
- **Error**: Red (#EF4444)

### Typography
- **Headings**: Merriweather (serif)
- **Body**: Inter (sans-serif)
- **Monospace**: System default

### Components
- **Buttons**: Multiple variants (primary, secondary, outline, danger, success, ghost)
- **Inputs**: Enhanced form inputs with validation states
- **Cards**: Hover effects and modern styling
- **Modals**: Glass effect with backdrop blur

## 🔧 Customization

### Adding New Components
1. Create component in `src/components/`
2. Export from `src/components/index.js`
3. Use consistent naming and styling patterns

### Styling Modifications
- Modify `tailwind.config.js` for theme changes
- Update `src/index.css` for global styles
- Use CSS custom properties for dynamic theming

### Adding New Features
1. Create new page in `src/pages/`
2. Add route in `src/main.jsx`
3. Update navigation in `src/components/header/Header.jsx`

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px
- **Large Desktop**: > 1280px

## 🔒 Security Features

- **Input Validation**: Client-side and server-side validation
- **XSS Protection**: Sanitized content rendering
- **CSRF Protection**: Built-in CSRF protection
- **Secure Authentication**: JWT-based authentication with Appwrite

## 🚀 Performance Optimizations

- **Code Splitting**: Automatic code splitting with React Router
- **Lazy Loading**: Components loaded on demand
- **Image Optimization**: Optimized image loading and caching
- **Bundle Optimization**: Tree shaking and minification

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Appwrite** for the backend services
- **Tailwind CSS** for the utility-first CSS framework
- **React Hook Form** for form management
- **TinyMCE** for the rich text editor
- **Heroicons** for the beautiful icons

---

**Built with ❤️ using React & Appwrite**

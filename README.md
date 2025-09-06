# 🎓 School Management System

A modern, comprehensive school management application built with Next.js, React, and Tailwind CSS. This application provides a complete solution for managing students, teachers, courses, grades, and administrative tasks in educational institutions.

## ✨ Features

### 🎨 Modern UI/UX
- **Glassmorphism Design**: Beautiful frosted glass effects throughout the interface
- **Gradient System**: Sophisticated color gradients using OKLCH color space
- **Responsive Design**: Fully responsive across all devices and screen sizes
- **Dark/Light Mode**: Seamless theme switching with system preference detection
- **Premium Shadows**: Custom shadow system for elevated, professional appearance
- **Smooth Animations**: Subtle animations and transitions for enhanced user experience

### 🔐 Authentication & Security
- **Role-Based Access Control**: Admin, Teacher, and Student roles with appropriate permissions
- **Secure Password Management**: Password change, reset, and validation
- **Session Management**: Configurable session timeouts and security settings
- **Two-Factor Authentication**: Enhanced security with 2FA support

### 📊 Comprehensive Dashboards
- **Admin Dashboard**: Complete school management with student, teacher, and course oversight
- **Teacher Dashboard**: Course management, grade entry, and student performance tracking
- **Student Dashboard**: Personal academic progress, grades, and course information

### 📈 Advanced Analytics
- **Performance Metrics**: GPA tracking, grade distribution, and academic progress
- **Department Statistics**: Comparative analysis across different academic departments
- **Trend Analysis**: Historical data visualization and performance trends
- **Interactive Charts**: Beautiful charts using Recharts library

### 📅 Calendar & Scheduling
- **Event Management**: Create, edit, and manage academic and personal events
- **Smart Scheduling**: Color-coded events by type and priority
- **Upcoming Events**: Quick view of scheduled activities
- **Date Navigation**: Easy month-to-month navigation

### 🔔 Smart Notifications
- **Real-time Updates**: Instant notifications for important events
- **Smart Filtering**: Categorize by type, priority, and read status
- **Multiple Channels**: Email, push, and SMS notification support
- **Priority Management**: Urgent, high, medium, and low priority levels

### ⚙️ Advanced Settings
- **User Preferences**: Customizable interface and behavior settings
- **Privacy Controls**: Granular control over profile visibility and data sharing
- **Notification Preferences**: Personalized notification settings
- **Data Export/Import**: Backup and restore user settings

### 📱 Enhanced Components
- **Modern Sidebar**: Collapsible, floating sidebar with smooth animations
- **Smart Tables**: Interactive tables with sorting, filtering, and actions
- **Form Components**: Comprehensive form system with validation
- **Modal System**: Elegant modal dialogs for data entry and confirmation

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd school-management-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🔑 Default Credentials

### Admin Access
- **Username**: `admin`
- **Password**: `admin123`

### Teacher Access
- **Username**: `teacher1`
- **Password**: `teacher123`

### Student Access
- **Username**: `student1`
- **Password**: `student123`

## 🏗️ Architecture

### Frontend Stack
- **Next.js 15**: React framework with App Router
- **React 19**: Latest React with modern features
- **TypeScript**: Full type safety and better development experience
- **Tailwind CSS 4**: Utility-first CSS framework
- **Radix UI**: Unstyled, accessible component primitives

### Key Components
- **Data Manager**: Centralized data management with validation
- **Authentication Context**: Secure user management and session handling
- **Theme Provider**: Dark/light mode and theme customization
- **Sidebar System**: Responsive navigation with collapsible design

### State Management
- **React Hooks**: Modern state management with useState and useEffect
- **Context API**: Global state for authentication and theme
- **Local Storage**: Persistent data storage for user preferences

## 📁 Project Structure

```
school-management-system/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles and CSS variables
│   ├── layout.tsx         # Root layout with providers
│   └── page.tsx           # Main application page
├── components/             # React components
│   ├── ui/                # Reusable UI components
│   ├── admin-dashboard.tsx
│   ├── teacher-dashboard.tsx
│   ├── student-dashboard.tsx
│   ├── analytics-dashboard.tsx
│   ├── notification-center.tsx
│   ├── calendar-widget.tsx
│   └── settings-panel.tsx
├── contexts/               # React contexts
│   └── auth-context.tsx   # Authentication context
├── hooks/                  # Custom React hooks
├── lib/                    # Utility functions
│   ├── utils.ts           # General utilities
│   └── data-manager.ts    # Data management system
└── public/                 # Static assets
```

## 🎯 Key Features by Role

### 👨‍💼 Administrator
- **Student Management**: Add, edit, delete, and manage student records
- **Teacher Management**: Manage faculty members and their assignments
- **Course Management**: Create and manage academic courses
- **Enrollment System**: Student course enrollment management
- **Reporting**: Comprehensive analytics and performance reports
- **System Settings**: Global application configuration

### 👨‍🏫 Teacher
- **Course Dashboard**: Overview of assigned courses and students
- **Grade Management**: Enter and manage student grades
- **Student Performance**: Track individual student progress
- **Assignment Creation**: Create and manage course assignments
- **Attendance Tracking**: Monitor student attendance

### 👨‍🎓 Student
- **Personal Dashboard**: Academic overview and progress tracking
- **Course Information**: View enrolled courses and schedules
- **Grade Tracking**: Monitor academic performance and grades
- **Schedule Management**: Personal calendar and event management
- **Report Generation**: Download academic reports and transcripts

## 🎨 Design System

### Color Palette
- **Primary**: Modern purple-blue gradients using OKLCH color space
- **Secondary**: Complementary colors for UI elements
- **Accent**: Highlight colors for important actions and states
- **Neutral**: Subtle grays for text and backgrounds

### Typography
- **Font Family**: Modern, readable sans-serif fonts
- **Hierarchy**: Clear typographic scale for different content levels
- **Accessibility**: High contrast ratios for better readability

### Components
- **Cards**: Glassmorphism design with subtle shadows
- **Buttons**: Gradient backgrounds with hover effects
- **Forms**: Clean, accessible form components
- **Tables**: Interactive tables with sorting and filtering

## 🔧 Customization

### Theme Customization
- Modify CSS variables in `app/globals.css`
- Adjust color schemes and gradients
- Customize component styles

### Component Extension
- Extend existing components in `components/ui/`
- Create new components following the established patterns
- Maintain consistency with the design system

### Data Management
- Extend the data manager for additional entities
- Implement new validation schemas
- Add custom analytics and reporting

## 📊 Performance Features

- **Code Splitting**: Automatic code splitting for optimal loading
- **Image Optimization**: Next.js built-in image optimization
- **Lazy Loading**: Components loaded on demand
- **Caching**: Efficient data caching and state management
- **Responsive Images**: Optimized images for different screen sizes

## 🔒 Security Features

- **Input Validation**: Comprehensive form validation
- **XSS Protection**: Built-in security measures
- **CSRF Protection**: Cross-site request forgery prevention
- **Secure Authentication**: Role-based access control
- **Data Encryption**: Sensitive data protection

## 🌐 Browser Support

- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **Mobile Browsers**: iOS Safari, Chrome Mobile
- **Progressive Enhancement**: Graceful degradation for older browsers

## 📱 Mobile Experience

- **Responsive Design**: Optimized for all screen sizes
- **Touch-Friendly**: Mobile-optimized interactions
- **Progressive Web App**: PWA capabilities for mobile users
- **Offline Support**: Basic offline functionality

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Deploy the .next folder
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Next.js Team**: For the amazing React framework
- **Tailwind CSS**: For the utility-first CSS framework
- **Radix UI**: For accessible component primitives
- **Recharts**: For beautiful chart components
- **Lucide React**: For consistent iconography

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**Built with ❤️ for modern education management**

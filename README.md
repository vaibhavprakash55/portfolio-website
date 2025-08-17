# Vaibhav Prakash - Personal Portfolio Website

A modern, responsive, and interactive personal portfolio website built with React and TailwindCSS. Features smooth animations, beautiful UI/UX, and a professional design that showcases skills, projects, and experience.

## 🚀 Features

- **Modern Design**: Clean, professional UI with beautiful gradients and animations
- **Responsive Layout**: Mobile-first design that works perfectly on all devices
- **Smooth Animations**: Framer Motion animations for engaging user experience
- **Interactive Elements**: Hover effects, smooth scrolling, and interactive components
- **Professional Sections**: Hero, About, Skills, Projects, Resume, Contact, and Footer
- **Contact Form**: Ready for Formspree or EmailJS integration
- **SEO Optimized**: Proper meta tags and semantic HTML structure

## 🛠️ Technologies Used

- **Frontend**: React 18
- **Styling**: TailwindCSS 3
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Build Tool**: Create React App
- **Package Manager**: npm

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- Node.js (version 14 or higher)
- npm (comes with Node.js)

## 🚀 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd vaibhav-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view your portfolio

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Navbar.js       # Navigation bar
│   ├── Hero.js         # Hero section
│   ├── About.js        # About me section
│   ├── Skills.js       # Skills section
│   ├── Projects.js     # Projects showcase
│   ├── Resume.js       # Resume/experience section
│   ├── Contact.js      # Contact form
│   └── Footer.js       # Footer
├── App.js              # Main app component
├── index.js            # Entry point
└── index.css           # Global styles and TailwindCSS
```

## 🎨 Customization

### Personal Information
Update the following files with your information:

- **Hero Section** (`src/components/Hero.js`): Update name, tagline, and social links
- **About Section** (`src/components/About.js`): Update bio, photo, and personal details
- **Skills Section** (`src/components/Skills.js`): Modify skills, proficiency levels, and categories
- **Projects Section** (`src/components/Projects.js`): Add your actual projects with descriptions
- **Resume Section** (`src/components/Resume.js`): Update experience, education, and certifications
- **Contact Section** (`src/components/Contact.js`): Update contact information and social links

### Styling
- **Colors**: Modify the color scheme in `tailwind.config.js`
- **Fonts**: Update font families in `src/index.css`
- **Animations**: Customize animations in `tailwind.config.js` and component files

### Profile Photo
Replace the placeholder in the About section with your actual photo:
1. Add your photo to the `public/` folder
2. Update the image source in `src/components/About.js`

## 📧 Contact Form Integration

The contact form is currently a demo. To make it functional:

### Option 1: Formspree
1. Sign up at [Formspree](https://formspree.io)
2. Create a new form
3. Replace the form action in `src/components/Contact.js`

### Option 2: EmailJS
1. Sign up at [EmailJS](https://www.emailjs.com)
2. Set up email templates
3. Update the form submission logic in `src/components/Contact.js`

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Push your code to GitHub
2. Connect your repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `build`

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

## 🔧 Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## 📱 Responsive Design

The portfolio is fully responsive and optimized for:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktop (1024px+)
- Large screens (1280px+)

## 🎯 Performance Features

- Lazy loading with Intersection Observer
- Optimized animations with Framer Motion
- Efficient re-renders with React hooks
- CSS-in-JS with TailwindCSS for optimal bundle size

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - Frontend framework
- [TailwindCSS](https://tailwindcss.com/) - CSS framework
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [React Icons](https://react-icons.github.io/react-icons/) - Icon library

## 📞 Support

If you have any questions or need help customizing your portfolio, feel free to reach out!

---

**Made with ❤️ by Vaibhav Prakash**

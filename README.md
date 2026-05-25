# Netflix Clone Website

A modern, fully responsive Netflix clone website built with HTML5, CSS3, and JavaScript. This project replicates the Netflix user interface and functionality with a sleek dark theme and smooth animations.

## 🎬 Features

### User Interface
- **Responsive Navigation Bar** - Sticky header with logo, menu links, search functionality, and profile dropdown
- **Hero Section** - Featured content banner with play and more info buttons
- **Content Carousels** - Multiple rows of content (Trending Now, Popular on Netflix, Watch it Again)
- **Content Cards** - Hover effects with play buttons and information overlays
- **Footer** - Company information, support links, and social media links

### Interactive Features
- 🎨 **Smooth Animations** - Fade-in, slide-up, and hover animations throughout
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
- 🔍 **Search Functionality** - Search bar in the navigation
- 👤 **Profile Dropdown** - User profile menu with options
- 🎬 **Modal Popup** - More info modal for content details
- ⌨️ **Keyboard Navigation** - Arrow keys for carousel navigation, Escape to close modals
- 🎪 **Scroll Effects** - Navbar styling changes on scroll

## 📁 Project Structure

```
NetflixClone/
│
├── index.html          # Main HTML file
├── style.css           # CSS stylesheet
├── script.js           # JavaScript functionality
├── README.md           # This file
│
└── images/             # Image assets
    ├── logo.png        # Netflix clone logo
    ├── header-image.png # Hero section background
    ├── feature-1.png   # Content image 1
    ├── feature-2.png   # Content image 2
    ├── feature-3.png   # Content image 3
    ├── feature-4.png   # Content image 4
    ├── w.png           # Profile picture
    └── down-icon.png   # Dropdown icon
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional installations required!

### Installation

1. **Extract the project** to your desired location
2. **Open `index.html`** in your web browser
   - Simply double-click the file, or
   - Right-click and select "Open with" → Choose your browser

### Folder Setup
Make sure the `images` folder is in the same directory as `index.html`, `style.css`, and `script.js`.

## 🎨 Customization

### Change Colors
Edit the CSS file to modify the color scheme:
- Netflix Red: `#e50914`
- Dark Background: `#141414`
- Text Color: `#ffffff`

Open `style.css` and search for these color codes to customize them.

### Add Your Content
1. Replace images in the `images` folder with your own
2. Update content titles and descriptions in `index.html`
3. Modify the `content-item` divs to add more movies/shows

### Modify Navigation Links
Edit the navigation menu in `index.html`:
```html
<a href="#" class="nav-link">Your Link Text</a>
```

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px to 1024px
- **Mobile**: 480px to 768px
- **Small Mobile**: Below 480px

## ✨ Key Components

### 1. Navigation Bar
- Fixed position with smooth scroll effect
- Gradient background that solidifies on scroll
- Search functionality
- Profile dropdown menu
- Fully responsive

### 2. Hero Section
- Full-width background image
- Overlay gradient for text readability
- Call-to-action buttons
- Animated entrance effect

### 3. Content Carousels
- Horizontal scrollable rows
- Smooth hover animations
- Play button on each item
- Custom scrollbar styling

### 4. Footer
- Multiple sections with links
- Social media links
- Responsive grid layout

## 🎮 Interactive Features

### Play Button
Click the play button on any content card to trigger a video player (currently shows an alert).

### Search
Type in the search bar to search for content (search functionality can be enhanced).

### Profile Dropdown
Click the profile image to access profile options including settings and sign out.

### More Info Modal
Click the "More Info" button on the hero section to view detailed content information.

## 💻 Browser Compatibility

- ✅ Chrome/Edge (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Technical Details

### Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Advanced styling, flexbox, grid, animations
- **JavaScript (ES6)** - Interactive functionality
- **Font Awesome 6.4.0** - Icon library
- **Responsive Design** - Mobile-first approach

### Performance Features
- Lazy loading support for images
- Throttled scroll events
- Efficient CSS animations
- Optimized file sizes

### Accessibility Features
- Keyboard navigation support
- Semantic HTML elements
- ARIA-friendly structure
- High contrast colors
- Proper focus states

## 📝 JavaScript Functions

### Available Global Functions
```javascript
// Load more content
NetflixClone.loadMoreContent()

// Get random content and scroll to it
NetflixClone.getRandomContent()

// Show notification toast
NetflixClone.showNotification('Your message here', 3000)
```

## 🐛 Troubleshooting

### Images not showing?
- Ensure the `images` folder is in the same directory as `index.html`
- Check that image file names match exactly (case-sensitive on some systems)

### Styles not applying?
- Make sure `style.css` is in the same directory as `index.html`
- Clear browser cache (Ctrl+Shift+Delete)
- Try opening in a different browser

### Scripts not working?
- Ensure `script.js` is in the same directory
- Open browser console (F12) to check for errors
- Verify Font Awesome CDN is loading properly

## 🚀 Future Enhancements

- [ ] Add real video playback functionality
- [ ] Implement backend API integration
- [ ] Add user authentication
- [ ] Create content management system
- [ ] Add recommendations algorithm
- [ ] Implement watch history
- [ ] Add user ratings and reviews
- [ ] Dark/Light theme toggle

## 📄 License

This is a personal project created for educational purposes. Feel free to modify and use as needed.

## 🤝 Contributing

Feel free to improve this project by:
- Adding new features
- Fixing bugs
- Improving performance
- Enhancing UI/UX
- Adding accessibility features

## 📞 Support

For questions or issues, refer to the code comments or open an issue in your project management system.

## 🎓 Learning Resources

This project demonstrates:
- Responsive web design
- CSS animations and transitions
- JavaScript event handling
- DOM manipulation
- Flexbox and CSS Grid
- Modern web development practices

---

**Enjoy your Netflix Clone! 🎬✨**

*Last Updated: May 2024*

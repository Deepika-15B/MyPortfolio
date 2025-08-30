# Deepika's Portfolio Website

A modern, responsive portfolio website showcasing Deepika's skills, projects, and achievements as a Frontend Developer and IT Student.

## Features

- **Responsive Design**: Works perfectly on all devices
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Interactive Elements**: Carousels, smooth scrolling, and hover effects
- **Contact Form**: Fully functional contact form with EmailJS integration
- **Profile Links**: Social media and profile links below profile picture
- **Performance Optimized**: Fast loading with optimized assets

## Profile Links Setup

Your portfolio now includes beautiful social media and profile links below your profile picture:

### **Current Links:**
- ✅ **LinkedIn**: Links to your LinkedIn profile
- ✅ **Email**: Opens email client with your email
- ✅ **LeetCode**: Links to LeetCode (update with your profile)
- ✅ **GitHub**: Links to your GitHub profile
- ✅ **Resume**: Download functionality (add your resume file)

### **Customization Needed:**

1. **LeetCode Profile**: 
   - Replace `https://leetcode.com/` with your actual LeetCode profile URL
   - Example: `https://leetcode.com/your-username`

2. **Resume Download**:
   - Add your resume file (PDF recommended) to the project folder
   - Update the `downloadResume()` function in `script.js`:
   ```javascript
   const resumeUrl = 'your-resume.pdf'; // Replace with your actual resume file
   ```

### **Features:**
- **Hover Effects**: Beautiful color transitions and animations
- **Responsive Design**: Works on all screen sizes
- **Professional Colors**: Each platform has its brand colors
- **Smooth Animations**: Elegant hover and click effects

## Contact Form Setup

The contact form is now fully functional! Here are the setup options:

### Option 1: EmailJS (Recommended - Free)

1. **Sign up at [EmailJS](https://www.emailjs.com/)**
2. **Create an Email Service**:
   - Go to Email Services
   - Add Gmail, Outlook, or other email provider
   - Follow the setup instructions
3. **Create an Email Template**:
   - Go to Email Templates
   - Create a new template
   - Use variables: `{{from_name}}`, `{{from_email}}`, `{{subject}}`, `{{message}}`
4. **Get Your Credentials**:
   - Public Key (from Account > API Keys)
   - Service ID (from Email Services)
   - Template ID (from Email Templates)
5. **Update the JavaScript**:
   - Replace `YOUR_PUBLIC_KEY` with your actual public key
   - Replace `YOUR_SERVICE_ID` with your service ID
   - Replace `YOUR_TEMPLATE_ID` with your template ID

### Option 2: Formspree (Alternative - Free)

If you prefer Formspree:

1. **Sign up at [Formspree](https://formspree.io/)**
2. **Create a new form**
3. **Update the HTML form action**:
   ```html
   <form class="contact-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```

### Option 3: Direct Email (Fallback)

The website already includes a fallback direct email link that opens the user's default email client.

## File Structure

```
Portfolio/
├── index.html          # Main HTML file
├── styles.css          # CSS styles
├── script.js           # JavaScript functionality
├── profile-picture.jpg # Profile image
├── cert-*.png         # Certificate images
├── paper-*.jpg        # Paper presentation certificates
└── README.md          # This file
```

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript**: ES6+ with modern features
- **Font Awesome**: Icons
- **Google Fonts**: Typography
- **EmailJS**: Contact form functionality

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Deployment

The website is ready for deployment on:
- Netlify
- Vercel
- GitHub Pages
- Any static hosting service

## Customization

### Colors
Main colors are defined in CSS variables at the top of `styles.css`:
- Primary: `#4c51bf`
- Secondary: `#667eea`
- Accent: `#764ba2`

### Content
Update the content in `index.html`:
- Personal information
- Skills and experience
- Project details
- Contact information

## Support

For any issues or questions:
- Check the browser console for errors
- Ensure all files are in the same directory
- Verify EmailJS credentials are correct
- Test the contact form with valid email addresses

## License

This project is open source and available under the MIT License.

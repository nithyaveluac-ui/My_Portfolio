# Adding Content to Your Portfolio

This guide explains how to add more projects, certificates, and achievements to your portfolio website.

## Quick Start

All content is managed in `src/App.jsx` through two main arrays:
- `projects` array (around line 11)
- `achievements` array (around line 46)

## Adding Certificates

### Step 1: Get Your Certificate Information

From your LinkedIn profile or certificate provider, collect:
- Certificate title
- Issuing organization
- Issue date (if available)
- Credential verification URL (if available)
- Certificate image (download if available)

### Step 2: Add Certificate Image (Optional)

1. Place certificate image in `public/certificates/`
2. Use clear naming: `cisco-intro-cybersecurity.png`

### Step 3: Add to achievements Array

Edit `src/App.jsx` and add to the `achievements` array:

```javascript
{
  id: 5, // Increment from last ID
  type: 'certificate',
  title: 'AWS Certified Cloud Practitioner',
  organization: 'Amazon Web Services',
  description: 'Demonstrated foundational knowledge of AWS Cloud services and best practices.',
  date: 'March 2024', // Optional
  credentialUrl: 'https://www.credly.com/badges/your-badge-id', // Optional
  imageUrl: '/certificates/aws-cloud-practitioner.png', // Optional
  icon: '☁️' // Used if no imageUrl
}
```

### Certificate Types

- `type: 'certificate'` - For completed certifications
- `type: 'achievement'` - For recognitions, awards, leaderboard positions
- `type: 'experience'` - For internships, work experience

## Adding Projects

### Step 1: Get Your Project Information

From GitHub or LinkedIn, collect:
- Project name
- Description (1-2 sentences)
- Technologies used
- GitHub repository URL
- Live demo URL (if deployed)
- Project screenshot

### Step 2: Add Project Screenshot (Optional)

1. Place screenshot in `public/projects/`
2. Use clear naming: `project-name-screenshot.png`
3. Recommended size: 1200x600px

### Step 3: Add to projects Array

Edit `src/App.jsx` and add to the `projects` array:

```javascript
{
  id: 4, // Increment from last ID
  title: 'EventHub - AWS Event Registration',
  description: 'Event registration portal built with AWS services including Lambda, DynamoDB, and S3 for scalable event management.',
  technologies: ['AWS', 'Python', 'DynamoDB', 'Lambda', 'S3'],
  github: 'https://github.com/nithyaveluac-ui/eventhub', // Optional
  demo: 'https://eventhub-demo.com', // Optional
  image: '/projects/eventhub-screenshot.png', // Optional
  icon: '📅', // Used if no image
  gradient: 'project-img-4', // Used if no image (see options below)
  private: false, // Set true if repo is private
  comingSoon: false // Set true for projects in development
}
```

### Available Gradient Options (for projects without images)

- `project-img-1`: Purple gradient (667eea → 764ba2)
- `project-img-2`: Pink-red gradient (f093fb → f5576c)
- `project-img-3`: Blue gradient (4facfe → 00f2fe)
- `project-img-4`: Green gradient (43e97b → 38f9d7)
- `project-img-5`: Orange-yellow gradient (fa709a → fee140)
- `project-img-6`: Cyan-purple gradient (30cfd0 → 330867)

## Currently Added Certificates

✅ Introduction to Cybersecurity - Cisco Networking Academy
✅ Networking Basics - Cisco Networking Academy
✅ Cybersecurity Internship - TRIDENTREDOPS
✅ Kiro University Challenge Recognition

**To enhance these:**
- Add credential URLs from your LinkedIn or Cisco account
- Add certificate images from your downloads
- Add exact issue dates

## Currently Added Projects

✅ CyberShield AI - https://github.com/nithyaveluac-ui/CyberShield-AI
✅ TRIVAPT - VAPT workflow (private repository)
✅ AWS Cloud Project - In development

**To enhance these:**
- Add project screenshots to `public/projects/`
- Add demo URLs if projects are deployed
- Add more projects from your GitHub or LinkedIn

## Updating Contact Information

In `src/App.jsx`, find the Contact section and update:

```javascript
<li>Email: <a href="mailto:your.email@example.com">your.email@example.com</a></li>
<li>Phone: <a href="tel:+1234567890">+1 (234) 567-890</a></li>
<li>Location: City, State/Country</li>
```

**Current Status:**
- ✅ LinkedIn: https://www.linkedin.com/in/nithya-velu/
- ✅ GitHub: https://github.com/nithyaveluac-ui
- ❌ Email: Needs to be added
- ❌ Phone: Needs to be added
- ❌ Location: Needs to be added

## Testing Your Changes

After making changes:

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   - Visit http://localhost:5174/
   - Check all sections render correctly
   - Test navigation links
   - Verify mobile responsiveness
   - Check external links open in new tabs

## Common Issues

### Images Not Loading
- Ensure images are in the correct directory
- Check import statements at the top of App.jsx
- Verify file extensions match (case-sensitive)

### Build Errors
- Run `npm install` to ensure all dependencies are installed
- Check for syntax errors in the arrays (missing commas, brackets)
- Ensure all strings are properly quoted

### Responsive Issues
- Test at different screen widths
- Mobile breakpoint: 720px
- Tablet breakpoint: 900px

## Example: Adding a New Certificate

```javascript
// 1. Import certificate image (add to top of App.jsx)
import awsCert from './assets/certificates/aws-certified.png'

// 2. Add to achievements array
const achievements = [
  // ... existing achievements ...
  {
    id: 5,
    type: 'certificate',
    title: 'AWS Certified Solutions Architect',
    organization: 'Amazon Web Services',
    description: 'Demonstrated expertise in designing distributed systems on AWS.',
    date: 'March 2024',
    credentialUrl: 'https://www.credly.com/badges/your-badge-id',
    imageUrl: awsCert,
    icon: '☁️'
  }
]
```

## Example: Adding a New Project

```javascript
// 1. Import project image if available (add to top of App.jsx)
import eventHubImg from './assets/projects/eventhub-screenshot.png'

// 2. Add to projects array
const projects = [
  // ... existing projects ...
  {
    id: 4,
    title: 'EventHub - AWS Event Registration',
    description: 'Event registration portal built with AWS services including Lambda, DynamoDB, and S3 for scalable event management.',
    technologies: ['AWS', 'Python', 'DynamoDB', 'Lambda', 'S3'],
    github: 'https://github.com/nithyaveluac-ui/eventhub',
    demo: 'https://eventhub-demo.com',
    image: eventHubImg, // Or use gradient with icon if no image
    icon: '📅',
    gradient: 'project-img-4'
  }
]
```

## Need Help?

If you encounter issues:
1. Check browser console for errors (F12)
2. Verify all imports are correct
3. Ensure arrays have proper syntax
4. Run `npm run build` to catch compilation errors

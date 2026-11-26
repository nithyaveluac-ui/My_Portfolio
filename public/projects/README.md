# Project Screenshots

Place your project screenshots in this folder.

## Naming Convention

Use clear, descriptive names:
- `cybershield-ai-dashboard.png`
- `trivapt-workflow.png`
- `eventhub-homepage.png`
- `aws-cloud-architecture.png`

## Supported Formats

- PNG (recommended for screenshots)
- JPG/JPEG
- WebP

## Recommended Size

- Width: 1200-1600px
- Height: 600-800px (landscape orientation)
- Aspect ratio: 16:9 or 2:1 works best
- Optimize file size

## How to Use

1. Add your project screenshot to this folder
2. Open `src/App.jsx`
3. Find the projects array
4. Add the image property:
   ```javascript
   image: '/projects/your-project-screenshot.png'
   ```

## Example

```javascript
{
  id: 1,
  title: 'CyberShield AI',
  description: 'Evidence-grounded security alert triage agent...',
  technologies: ['AI Security', 'Python', 'Alert Triage'],
  github: 'https://github.com/nithyaveluac-ui/CyberShield-AI',
  image: '/projects/cybershield-ai-dashboard.png', // ← Add this line
  icon: '🛡️',
  gradient: 'project-img-1'
}
```

## Notes

- If `image` is provided, it will be used instead of the gradient + icon
- Keep file sizes under 500KB for optimal loading
- Use descriptive alt text in screenshots
- Test that images load correctly in both dev and production builds

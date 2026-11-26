# Certificate Images

Place your certificate images in this folder.

## Naming Convention

Use clear, descriptive names:
- `cisco-intro-cybersecurity.png`
- `cisco-networking-basics.png`
- `tridentredops-completion.png`
- `aws-certified-cloud-practitioner.png`

## Supported Formats

- PNG (recommended for certificates)
- JPG/JPEG
- WebP

## Recommended Size

- Width: 800-1200px
- Maintain aspect ratio
- Optimize file size (use tools like TinyPNG)

## How to Use

1. Add your certificate image to this folder
2. Open `src/App.jsx`
3. Find the achievements array
4. Add or uncomment the imageUrl property:
   ```javascript
   imageUrl: '/certificates/your-certificate-name.png'
   ```

## Example

```javascript
{
  id: 1,
  type: 'certificate',
  title: 'Introduction to Cybersecurity',
  organization: 'Cisco Networking Academy',
  description: 'Completed foundational cybersecurity course...',
  imageUrl: '/certificates/cisco-intro-cybersecurity.png', // ← Add this line
  credentialUrl: 'https://cisco.com/verify/abc123',
  icon: '🎓'
}
```

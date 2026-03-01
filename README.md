# Music Academy - Next.js Web Application

A modern, professional music academy website built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- 🎹 **Comprehensive Course Offerings**
  - Keyboard Instruments: Piano, Synthesizer, General Keyboard
  - String Instruments: Guitar, Ukulele
  - Percussion & Indian Instruments: Tabla, Dholak, Harmonium
  - Vocals: Special classes for kids

- 📚 **Flexible Learning Formats**
  - Offline classes with face-to-face instruction
  - At-home classes for convenience
  - Beginner batches for those starting from scratch

- 🎨 **Modern Design**
  - Responsive layout for all devices
  - Beautiful gradient backgrounds
  - Smooth animations and transitions
  - Professional color scheme

## Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: React Icons
- **Deployment Ready**: Vercel, Netlify, or any Node.js hosting

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
music-store/
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Home page
│   │   └── globals.css      # Global styles
│   └── components/
│       ├── Hero.tsx         # Hero section
│       ├── About.tsx        # About section
│       ├── Services.tsx     # Courses/services section
│       ├── LearningFormats.tsx  # Learning formats
│       ├── Contact.tsx      # Contact form
│       └── Footer.tsx       # Footer
├── public/                  # Static assets
├── .github/                 # GitHub configuration
└── package.json            # Dependencies
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Customization

### Colors
Edit the Tailwind configuration in `tailwind.config.ts` to customize the color scheme.

### Content
Update the content in each component file to match your academy's information:
- Contact details in `Contact.tsx`
- Course offerings in `Services.tsx`
- Learning formats in `LearningFormats.tsx`

### Images
Add your custom images to the `public/` directory and reference them in components.

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import your repository in Vercel
3. Deploy automatically

### Other Platforms
Build the project and deploy the `.next` folder:
```bash
npm run build
npm start
```

## License

This project is open source and available under the MIT License.

## Support

For questions or support, please contact us through the website's contact form.

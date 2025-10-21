# ABT Dental - Website Next.js

Website modern pentru cabinetul stomatologic ABT Dental din București, construit cu Next.js 14, TypeScript și Tailwind CSS.

## 🚀 Caracteristici

- **Next.js 14** cu App Router
- **TypeScript** pentru type safety
- **Tailwind CSS** pentru styling modern
- **Framer Motion** pentru animații
- **Responsive Design** - mobile-first
- **SEO Optimizat** - meta tags, sitemap, structured data
- **PWA Ready** - manifest, service worker
- **Accessibility** - ARIA labels, keyboard navigation
- **Performance** - lazy loading, optimized images

## 📁 Structura Proiectului

```
abt-dental-website/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Homepage
│   ├── globals.css              # Global styles
│   ├── servicii/                # Services page
│   ├── despre/                  # About page
│   ├── echipa/                  # Team page
│   ├── tratamente/              # Treatments
│   │   ├── page.tsx            # Treatments overview
│   │   ├── implantologie/      # Implantology
│   │   ├── ortodontie/         # Orthodontics
│   │   ├── estetica-dentara/   # Dental aesthetics
│   │   ├── endodontie/         # Endodontics
│   │   ├── parodontologie/     # Periodontics
│   │   └── chirurgie-orala/    # Oral surgery
│   ├── blog/                   # Blog page
│   ├── contact/                # Contact page
│   ├── politica-privacy/       # Privacy policy
│   └── terms/                  # Terms and conditions
├── components/                  # Reusable components
│   ├── Header.tsx              # Navigation header
│   ├── Footer.tsx              # Site footer
│   ├── Hero.tsx                # Hero section
│   ├── ServiceCard.tsx         # Service card component
│   ├── TeamMember.tsx          # Team member card
│   └── ContactForm.tsx         # Contact form
├── public/                      # Static assets
│   ├── sitemap.xml             # SEO sitemap
│   ├── robots.txt              # Search engine rules
│   ├── site.webmanifest        # PWA manifest
│   ├── browserconfig.xml       # Windows tiles
│   └── images/                 # Image assets
├── package.json                # Dependencies
├── next.config.js              # Next.js configuration
├── tailwind.config.js          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
└── README.md                   # This file
```

## 🛠️ Instalare și Rulare

### Cerințe
- Node.js 18+ 
- npm sau yarn

### 1. Clonează repository-ul
```bash
git clone https://github.com/your-username/abt-dental-website.git
cd abt-dental-website
```

### 2. Instalează dependențele
```bash
npm install
# sau
yarn install
```

### 3. Rulează în modul development
```bash
npm run dev
# sau
yarn dev
```

Site-ul va fi disponibil la `http://localhost:3000`

### 4. Build pentru producție
```bash
npm run build
npm run start
# sau
yarn build
yarn start
```

### 5. Export static (pentru hosting static)
```bash
npm run export
# sau
yarn export
```

## 🌐 Deploy

### GitHub Pages
1. Configurează repository-ul pentru GitHub Pages
2. Rulează `npm run export`
3. Uploadează conținutul din `out/` în branch-ul `gh-pages`

### Netlify
1. Conectează repository-ul la Netlify
2. Setează build command: `npm run build`
3. Setează publish directory: `out`

### Vercel
1. Conectează repository-ul la Vercel
2. Vercel va detecta automat Next.js și va face deploy

### Netlify CLI
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=out
```

## 📧 Configurare Formular Contact

### Formspree
1. Creează cont la [Formspree](https://formspree.io)
2. Creează un form nou
3. Copiază form ID-ul
4. Înlocuiește `YOUR_FORM_ID` în `components/ContactForm.tsx`

### Netlify Forms
1. Adaugă `netlify` attribute la form
2. Netlify va procesa automat formularul

### Backend propriu
1. Creează endpoint pentru formular
2. Modifică URL-ul în `ContactForm.tsx`

## 🖼️ Imagini

### Dimensiuni recomandate:
- **Hero images**: 1200x800px
- **Service cards**: 400x300px  
- **Team photos**: 400x500px
- **Blog images**: 800x600px
- **Favicon**: 32x32px, 16x16px
- **Apple touch icon**: 180x180px
- **Android icons**: 192x192px, 512x512px

### Format recomandat:
- **WebP** pentru performanță optimă
- **JPEG** ca fallback
- **PNG** pentru iconițe și logo-uri

## 🎨 Personalizare

### Culori (tailwind.config.js)
```javascript
colors: {
  primary: '#0B63A8',    // Albastru clinic
  secondary: '#00B8D9',  // Aqua/teal
  accent: '#F7B32B',     // Auriu
}
```

### Fonturi
- **Inter** pentru text
- **Playfair Display** pentru titluri

### Conținut
- Modifică textele în fișierele din `app/`
- Actualizează informațiile de contact
- Adaugă imagini reale în `public/images/`

## 📱 PWA Features

- **Manifest**: `public/site.webmanifest`
- **Service Worker**: Adaugă în `public/sw.js`
- **Offline Support**: Implementează cache strategies

## 🔍 SEO

### Meta Tags
- Title și description pentru fiecare pagină
- Open Graph tags pentru social media
- Twitter Card tags
- Canonical URLs

### Structured Data
- LocalBusiness schema
- Dentist schema
- FAQ schema
- BreadcrumbList schema

### Sitemap
- Generat automat în `public/sitemap.xml`
- Include toate paginile importante

## 🧪 Testing

### Lighthouse
```bash
npm install -g lighthouse
lighthouse http://localhost:3000
```

### Core Web Vitals
- LCP (Largest Contentful Paint) < 2.5s
- FID (First Input Delay) < 100ms
- CLS (Cumulative Layout Shift) < 0.1

## 📊 Analytics

### Google Analytics
1. Adaugă GA4 tracking code în `app/layout.tsx`
2. Configurează events pentru formularul de contact

### Search Console
1. Verifică proprietatea site-ului
2. Submit sitemap-ul
3. Monitorizează performanța

## 🚀 Performance

### Optimizări implementate:
- **Image optimization** cu Next.js
- **Lazy loading** pentru imagini
- **Critical CSS** inline
- **Code splitting** automat
- **Tree shaking** pentru bundle size

### Bundle Analysis
```bash
npm install -g @next/bundle-analyzer
ANALYZE=true npm run build
```

## 🔧 Maintenance

### Actualizări regulate:
- Dependențe npm/yarn
- Conținut blog
- Imagini și testimoniale
- Informații de contact

### Backup:
- Cod sursă în Git
- Imagini în cloud storage
- Baza de date (dacă aplicabil)

## 📞 Support

Pentru întrebări sau probleme:
- **Email**: contact@abt-dental.ro
- **Telefon**: +40 721 234 567
- **Adresă**: Bd. Aviatorilor 10, București

## 📄 Licență

MIT License - vezi fișierul LICENSE pentru detalii.

---

**ABT Dental** - Cabinet Stomatologic București  
*Sănătatea zâmbetului tău este prioritatea noastră*

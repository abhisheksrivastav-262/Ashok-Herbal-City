import { cp, mkdir, rm, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
await cp('index.html', 'dist/index.html');
await cp('src.js', 'dist/src.js');
await cp('styles.css', 'dist/styles.css');
// Keep a deploy-ready copy in public as well. Vercel's "Other" preset often
// serves public/ directly, while other hosts can use the generated dist/ tree.
await cp('index.html', 'public/index.html');
await cp('src.js', 'public/src.js');
await cp('styles.css', 'public/styles.css');
await cp('public', 'dist', { recursive: true });
const routes = {
  about: ['About Ashok Herbal City | Ayurvedic Wellness in Satna', 'Meet Ashok Herbal City and learn about our customer-focused approach to Ayurvedic herbal wellness.'],
  'mens-wellness': ["Men’s Wellness | Ashok Herbal City", 'Learn about general wellbeing and responsible Ayurvedic wellness enquiries for men.'],
  'digestive-health': ['Digestive Health | Ashok Herbal City', 'Explore general digestive wellness information and enquire about Ashok Herbal City services.'],
  'piles-care': ['Piles Care | Ashok Herbal City', 'Read general information about piles-related concerns and responsible next steps.'],
  contact: ['Contact Ashok Herbal City | Satna, Madhya Pradesh', 'Contact Ashok Herbal City by phone or WhatsApp, or send a wellness enquiry.'],
  faq: ['Frequently Asked Questions | Ashok Herbal City', 'Answers to common questions about Ashok Herbal City, wellness enquiries and available information.'],
  'privacy-policy': ['Privacy Policy | Ashok Herbal City', 'How Ashok Herbal City uses and protects information submitted through website enquiries.'],
  disclaimer: ['Health Information Disclaimer | Ashok Herbal City', 'Important information about the educational nature of website content and professional medical advice.']
};
const template = await readFile('index.html', 'utf8');
for (const [route, [title, description]] of Object.entries(routes)) {
  const html = template
    .replace('<title>Ashok Herbal City | Bringing Health With Herbal</title>', `<title>${title}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${description}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${description}" />`);
  const dir = path.join('dist', route);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), html);
  const publicDir = path.join('public', route);
  await mkdir(publicDir, { recursive: true });
  await writeFile(path.join(publicDir, 'index.html'), html);
}
const notFound = template.replace('<title>Ashok Herbal City | Bringing Health With Herbal</title>', '<title>Page not found | Ashok Herbal City</title>');
await writeFile('dist/404.html', notFound);
await writeFile('public/404.html', notFound);
console.log('Static site written to dist/ and public/');

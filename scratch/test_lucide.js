import * as lucide from 'lucide-react';
console.log('Keys count:', Object.keys(lucide).length);
console.log('Sample keys containing "Git":', Object.keys(lucide).filter(k => k.toLowerCase().includes('git')));
console.log('Sample keys containing "Link":', Object.keys(lucide).filter(k => k.toLowerCase().includes('link')));
console.log('Sample keys containing "Chrome":', Object.keys(lucide).filter(k => k.toLowerCase().includes('chrome')));

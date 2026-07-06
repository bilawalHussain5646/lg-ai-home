export const blogPosts = [
  {
    title: 'What makes a home more human?',
    uri: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=500&q=80',
  },
  {
    title: 'LG AI, are optimized to learn & analyze',
    uri: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=500&q=80',
  },
  {
    title: 'The next generation of LG AI TV',
    uri: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=500&q=80',
  },
];

export const rooms = ['Kitchen', 'Living Room', 'Bed Room', 'Majlis'];
export const appliances = ['Washer & Dryer', 'Refrigerator', 'Air Conditioner', 'Dishwasher', 'Ovens'];
export const goals = ['Energy Efficiency', 'Security & Safety', 'Luxury Living Experience', 'Convenience Automation'];
export const budgets = ['Low\n$1,000 - $2,500', 'Medium\n$2,500 - $9,999', 'High\n$10,000+'];
export const automation = ['Smart\nscheduled + sensor-based', 'Basic\nmanual + simple triggers', 'Fully AI-driven\npredictive automation'];
export const quoteItems = [
  ['Built-In Oven', '$700'],
  ['Cooktop', '$500'],
  ['Hood', '$400'],
  ['Dishwasher', '$800'],
  ['Refrigerator', '$2500'],
  ['LG ThinQ ON Hub', '$300'],
  ['Lighting | Curtains', '$500'],
  ['Door Lock | CCTV', '$400'],
  ['Sensors', '$200'],
];

export const desktopHeroUri = 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=85';
function svgImage(label: string, bg: string, accent: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="700" height="430" viewBox="0 0 700 430"><defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${bg}"/><stop offset="1" stop-color="#fff8ef"/></linearGradient></defs><rect width="700" height="430" fill="url(#g)"/><rect x="54" y="58" width="592" height="314" rx="28" fill="#fff" opacity=".72"/><rect x="92" y="242" width="210" height="76" rx="16" fill="${accent}" opacity=".82"/><rect x="388" y="104" width="168" height="190" rx="22" fill="${accent}" opacity=".24"/><circle cx="525" cy="288" r="34" fill="${accent}" opacity=".9"/><path d="M128 194h214v18H128zm0-42h286v18H128z" fill="#2b2520" opacity=".22"/><text x="96" y="128" font-family="Inter,Arial,sans-serif" font-size="42" font-weight="800" fill="#17130f">${label}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
export const productImages = [
  svgImage('AI Washer', '#eef3f7', '#8494a3'),
  svgImage('Smart Fridge', '#f2f0ec', '#9b8b78'),
  svgImage('Air Purifier', '#eef5f2', '#6fa58e'),
  svgImage('Door Lock', '#f3eeee', '#2d2d2d'),
  svgImage('Sensor', '#f2f3f7', '#7d84a5'),
  svgImage('Air Quality', '#eef6f7', '#56a8b4'),
];
export const roomImages = [
  svgImage('Kitchen', '#f3e4cf', '#c79b6a'),
  svgImage('Living Room', '#ece4d8', '#8b6a55'),
  svgImage('Bed Room', '#eee7ef', '#9f81b8'),
  svgImage('Majlis', '#efe5d6', '#b58d5a'),
];
export const goalImages = [
  svgImage('Energy Efficiency', '#e8f3e8', '#43a467'),
  svgImage('Security & Safety', '#f1e8e8', '#313131'),
  svgImage('Luxury Living', '#f2e9f5', '#a85ed0'),
  svgImage('Convenience', '#e8eef6', '#4c82c9'),
];



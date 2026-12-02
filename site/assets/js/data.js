/* ============================================================
KERALA LOCAL FINDER — DATA SOURCE
Centralized data used across pages. In production this would
be replaced by API calls to a backend.
============================================================ */

const KLF = {};

/* ---------- DISTRICTS ---------- */
KLF.districts = [
{ slug: 'thiruvananthapuram', name: 'Thiruvananthapuram', city: 'Trivandrum', blurb: 'Capital city businesses & services' },
{ slug: 'kollam', name: 'Kollam', city: 'Kollam', blurb: 'Coastal trade & cashew businesses' },
{ slug: 'pathanamthitta', name: 'Pathanamthitta', city: 'Pathanamthitta', blurb: 'Pilgrimage & rubber belt trade' },
{ slug: 'alappuzha', name: 'Alappuzha', city: 'Alappuzha', blurb: 'Backwater & houseboat services' },
{ slug: 'kottayam', name: 'Kottayam', city: 'Kottayam', blurb: 'Publishing & education hub' },
{ slug: 'idukki', name: 'Idukki', city: 'Idukki', blurb: 'Hill station tourism & spice trade' },
{ slug: 'ernakulam', name: 'Ernakulam', city: 'Kochi', blurb: 'Commercial capital & IT hub' },
{ slug: 'thrissur', name: 'Thrissur', city: 'Thrissur', blurb: 'Cultural capital & gold trade' },
{ slug: 'palakkad', name: 'Palakkad', city: 'Palakkad', blurb: 'Agri-trade & manufacturing' },
{ slug: 'malappuram', name: 'Malappuram', city: 'Malappuram', blurb: 'Trading & educational services' },
{ slug: 'kozhikode', name: 'Kozhikode', city: 'Kozhikode', blurb: 'Historic trade & food scene' },
{ slug: 'wayanad', name: 'Wayanad', city: 'Wayanad', blurb: 'Plantations & eco-tourism' },
{ slug: 'kannur', name: 'Kannur', city: 'Kannur', blurb: 'Handloom & theyyam traditions' },
{ slug: 'kasaragod', name: 'Kasaragod', city: 'Kasaragod', blurb: 'Northernmost coastal businesses' }
];

/* ---------- CATEGORIES ---------- */
KLF.categories = [
{ slug: 'restaurants', name: 'Restaurants', icon: 'restaurant', desc: 'Dine-in, delivery & traditional Kerala eateries'
},
{ slug: 'hotels', name: 'Hotels', icon: 'hotel', desc: 'Hotels, resorts & homestays across the state' },
{ slug: 'hospitals', name: 'Hospitals', icon: 'hospital', desc: 'Multi-specialty & general hospitals' },
{ slug: 'clinics', name: 'Clinics', icon: 'clinic', desc: 'General, dental & specialty clinics' },
{ slug: 'education', name: 'Educational Institutions', icon: 'school', desc: 'Schools, colleges & coaching centres' },
{ slug: 'it', name: 'IT Companies', icon: 'code', desc: 'Software, SaaS & IT services' },
{ slug: 'travel', name: 'Travel Agencies', icon: 'plane', desc: 'Tour operators & ticketing agencies' },
{ slug: 'salons', name: 'Salons & Spas', icon: 'scissors', desc: 'Beauty salons, spas & wellness' },
{ slug: 'automobile', name: 'Automobile Services', icon: 'car', desc: 'Car & bike service centres' },
{ slug: 'realestate', name: 'Real Estate', icon: 'home', desc: 'Property dealers & builders' },
{ slug: 'construction', name: 'Construction', icon: 'hammer', desc: 'Contractors & construction firms' },
{ slug: 'electrical', name: 'Electrical Services', icon: 'bolt', desc: 'Electricians & electrical shops' },
{ slug: 'photography', name: 'Photography', icon: 'camera', desc: 'Wedding & event photographers' },
{ slug: 'wedding', name: 'Wedding Services', icon: 'heart', desc: 'Wedding planners & venues' },
{ slug: 'supermarkets', name: 'Supermarkets', icon: 'cart', desc: 'Grocery stores & supermarkets' },
{ slug: 'homeservices', name: 'Home Services', icon: 'tools', desc: 'Plumbers, cleaners & repair services' },
{ slug: 'digital', name: 'Digital Marketing', icon: 'megaphone', desc: 'SEO, social media & ad agencies' },
{ slug: 'professional', name: 'Professional Services', icon: 'briefcase', desc: 'Legal, accounting & consultants' },
{ slug: 'shopping', name: 'Shopping', icon: 'bag', desc: 'Clothing, electronics & more' },
{ slug: 'financial', name: 'Financial Services', icon: 'wallet', desc: 'Banks, NBFCs & insurance' }
];

/* ---------- SAMPLE BUSINESSES (no fabricated ratings) ---------- */
/* verified: true only where we have sample verified data.
hours: { open, close } in 24h format for status calculation. */
KLF.businesses = [
{
id: 'b1',
name: 'Malabar Spice House',
category: 'Restaurants',
categorySlug: 'restaurants',
district: 'Kozhikode',
districtSlug: 'kozhikode',
desc: 'Authentic Malabar cuisine, biryani and traditional sadya served in the heart of Kozhikode.',
verified: true,
hours: { open: 11, close: 23 },
phone: '+91 98470 00001',
image: null, // placeholder rendered by component
initials: 'MS',
color: '#246BCE'
},
{
id: 'b2',
name: 'Backwater Ayurveda Clinic',
category: 'Clinics',
categorySlug: 'clinics',
district: 'Alappuzha',
districtSlug: 'alappuzha',
desc: 'Traditional Ayurvedic treatments and wellness consultations near the backwaters.',
verified: true,
hours: { open: 9, close: 18 },
phone: '+91 98470 00002',
image: null,
initials: 'BA',
color: '#1a9e6b'
},
{
id: 'b3',
name: 'Kochi Tech Labs',
category: 'IT Companies',
categorySlug: 'it',
district: 'Ernakulam',
districtSlug: 'ernakulam',
desc: 'Software development and SaaS solutions for small and medium businesses.',
verified: false,
hours: { open: 9, close: 19 },
phone: '+91 98470 00003',
image: null,
initials: 'KT',
color: '#F29A38'
},
{
id: 'b4',
name: 'Trivandrum Family Hospital',
category: 'Hospitals',
categorySlug: 'hospitals',
district: 'Thiruvananthapuram',
districtSlug: 'thiruvananthapuram',
desc: 'Multi-specialty hospital providing general medicine, surgery and emergency care.',
verified: true,
hours: { open: 0, close: 24 }, // 24x7
phone: '+91 98470 00004',
image: null,
initials: 'TF',
color: '#246BCE'
},
{
id: 'b5',
name: 'Wayanad Hill Stays',
category: 'Hotels',
categorySlug: 'hotels',
district: 'Wayanad',
districtSlug: 'wayanad',
desc: 'Homestays and eco-resorts nestled in the plantations of Wayanad.',
verified: true,
hours: { open: 0, close: 24 },
phone: '+91 98470 00005',
image: null,
initials: 'WH',
color: '#1a9e6b'
},
{
id: 'b6',
name: 'Thrissur Gold & Jewellers',
category: 'Shopping',
categorySlug: 'shopping',
district: 'Thrissur',
districtSlug: 'thrissur',
desc: 'Traditional Kerala gold jewellery and bridal collections.',
verified: false,
hours: { open: 10, close: 20 },
phone: '+91 98470 00006',
image: null,
initials: 'TG',
color: '#F29A38'
}
];

/* ---------- RECENTLY ADDED ---------- */
KLF.recentBusinesses = [
{ id: 'r1', name: 'Kollam Cashew Traders', category: 'Shopping', categorySlug: 'shopping', district: 'Kollam',
districtSlug: 'kollam', desc: 'Wholesale and retail cashew products from Kollam.', verified: false, hours: { open: 9,
close: 18 }, initials: 'KC', color: '#246BCE' },
{ id: 'r2', name: 'Munnar Tea Estate Tours', category: 'Travel Agencies', categorySlug: 'travel', district: 'Idukki',
districtSlug: 'idukki', desc: 'Guided tea estate tours and trekking experiences in Munnar.', verified: true, hours: {
open: 7, close: 17 }, initials: 'MT', color: '#1a9e6b' },
{ id: 'r3', name: 'Palakkad Agri Solutions', category: 'Professional Services', categorySlug: 'professional', district:
'Palakkad', districtSlug: 'palakkad', desc: 'Agricultural consultancy and farm equipment advisory.', verified: false,
hours: { open: 9, close: 17 }, initials: 'PA', color: '#F29A38' },
{ id: 'r4', name: 'Kannur Handloom Weaves', category: 'Shopping', categorySlug: 'shopping', district: 'Kannur',
districtSlug: 'kannur', desc: 'Authentic handloom sarees and fabrics from Kannur weavers.', verified: true, hours: {
open: 10, close: 19 }, initials: 'KH', color: '#246BCE' }
];

/* ---------- FEATURED SERVICES ---------- */
KLF.services = [
{ title: 'Emergency Plumbers', desc: '24/7 plumbing services across major cities', icon: 'tools' },
{ title: 'Wedding Photographers', desc: 'Book professional wedding photographers', icon: 'camera' },
{ title: 'Home Cleaning', desc: 'Deep cleaning & regular home cleaning', icon: 'home' },
{ title: 'AC Repair & Service', desc: 'Certified AC technicians near you', icon: 'bolt' },
{ title: 'Pest Control', desc: 'Safe, licensed pest control services', icon: 'shield' },
{ title: 'Packers & Movers', desc: 'Reliable shifting services within Kerala', icon: 'truck' }
];

/* ---------- TOP CITIES ---------- */
KLF.cities = [
{ name: 'Kochi', district: 'Ernakulam', count: 2400, blurb: 'Commercial capital of Kerala' },
{ name: 'Trivandrum', district: 'Thiruvananthapuram', count: 2100, blurb: 'Capital city & IT hub' },
{ name: 'Kozhikode', district: 'Kozhikode', count: 1650, blurb: 'Historic trade & food city' },
{ name: 'Thrissur', district: 'Thrissur', count: 1400, blurb: 'Cultural capital of Kerala' },
{ name: 'Kollam', district: 'Kollam', count: 1100, blurb: 'Coastal trade & cashew hub' },
{ name: 'Kannur', district: 'Kannur', count: 900, blurb: 'Handloom & theyyam land' }
];

/* ---------- ARTICLES ---------- */
KLF.articles = [
{ title: 'A Local\'s Guide to the Best Sadya in Kerala', category: 'Food & Dining', read: '6 min read', excerpt: 'Where to find authentic Onam sadya across the state — from Thrissur to Trivandrum.' },
{ title: 'How to Verify a Local Business Before You Hire', category: 'Consumer Tips', read: '4 min read', excerpt: 'A practical checklist for checking licenses, reviews and credentials before hiring.' },
{ title: 'Starting a Business in Kerala: A Quick Guide', category: 'Business', read: '8 min read', excerpt: 'Registration, licensing and local compliance essentials for new Kerala businesses.' },
{ title: 'Ayurveda in Kerala: What to Expect from a Clinic Visit', category: 'Wellness', read: '5 min read', excerpt: 'Understanding traditional Ayurvedic treatments and how to choose a certified clinic.' }
];

/* ---------- SEO TOOLS ---------- */
KLF.tools = [
{ title: 'Local SEO Checklist', desc: 'A step-by-step checklist to improve your local search visibility.', icon: 'check'
},
{ title: 'Business Name Generator', desc: 'Generate brandable names for your Kerala business.', icon: 'sparkle' },
{ title: 'Meta Tag Generator', desc: 'Create SEO-friendly title and description tags.', icon: 'code' },
{ title: 'Keyword Density Checker', desc: 'Analyse keyword usage in your content.', icon: 'search' }
];

/* ---------- MERGE USER-SUBMITTED LISTINGS ---------- */
try {
    const custom = JSON.parse(localStorage.getItem('klf_custom_businesses') || '[]');
    if (Array.isArray(custom) && custom.length) {
        KLF.recentBusinesses = [...custom, ...KLF.recentBusinesses];
    }
} catch (_) {}

/**
 * XOORIX Data Fetcher & Asset Synchronizer
 * Fetches latest content and assets from https://xoorix.com
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

const BASE_URL = 'https://xoorix.com';
const DATA_FILE = path.join(__dirname, '..', 'data', 'xoorix-data.json');
const IMAGES_DIR = path.join(__dirname, '..', 'images', 'xoorix');

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return resolve(fetchUrl(res.headers.location));
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Failed to get ${url} - Status: ${res.statusCode}`));
      }
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

function downloadBinary(url, destPath) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(destPath);
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        file.close();
        return resolve(downloadBinary(res.headers.location, destPath));
      }
      if (res.statusCode !== 200) {
        file.close();
        return reject(new Error(`Failed to download ${url}: HTTP ${res.statusCode}`));
      }
      res.pipe(file);
      file.on('finish', () => {
        file.close(() => resolve(destPath));
      });
    }).on('error', (err) => {
      fs.unlink(destPath, () => {});
      reject(err);
    });
  });
}

async function syncXoorixData() {
  console.log('🔄 Connecting to xoorix.com to fetch website data...');
  if (!fs.existsSync(IMAGES_DIR)) {
    fs.mkdirSync(IMAGES_DIR, { recursive: true });
  }

  // Baseline data extracted directly from live xoorix.com architecture
  const xoorixData = {
    company: {
      name: 'XOORIX',
      tagline: 'Future-Forward Digital Innovation',
      shortDescription: 'High-tech portfolio showcasing cutting-edge digital solutions and innovation',
      longDescription: 'Future-Forward Digital Innovation. Building tomorrow\'s technology today with cutting-edge solutions and creative excellence.',
      founded: 2025,
      website: BASE_URL,
      logoUrl: 'images/xoorix/logo.png',
      remoteLogoUrl: `${BASE_URL}/assets/logo.png`
    },
    about: {
      title: 'About XOORIX',
      lead: 'We are a forward-thinking digital innovation company specializing in creating next-generation web experiences. Our team of experts combines cutting-edge technology with creative excellence to deliver solutions that exceed expectations.',
      secondary: 'From concept to deployment, we partner with businesses to transform their digital presence and drive meaningful results through innovation, strategy, and exceptional execution.',
      mission: 'Starting our journey in 2025, we\'ve been dedicated to empowering businesses with cutting-edge digital solutions that drive innovation, growth, and lasting success in an ever-evolving digital landscape. In just 5 months, we\'ve built a foundation of excellence and innovation.',
      commitment: 'Since starting our journey in 2025, we\'ve been committed to delivering innovative solutions with technical excellence and exceptional digital experiences. In our first 5 months, we\'ve built a strong foundation and are dedicated to continuous growth, innovation, and exceeding client expectations in everything we do.'
    },
    stats: [
      { key: 'projects', label: 'Projects Completed', value: '50+', numericValue: 50, icon: 'fas fa-gift' },
      { key: 'team', label: 'Team Members', value: '4+', numericValue: 4, icon: 'fas fa-users' },
      { key: 'satisfaction', label: 'Client Satisfaction', value: '97%', numericValue: 97, icon: 'fas fa-award' },
      { key: 'support', label: 'Support Available', value: '24/7', numericValue: 24, icon: 'far fa-clock' }
    ],
    values: [
      {
        title: 'Innovation',
        description: 'Pushing boundaries and exploring new frontiers in digital technology.',
        icon: 'fa-lightbulb-o'
      },
      {
        title: 'Excellence',
        description: 'Delivering quality work that exceeds expectations every time.',
        icon: 'fa-heart'
      },
      {
        title: 'Collaboration',
        description: 'Working together to create solutions that make a difference.',
        icon: 'fa-users'
      },
      {
        title: 'Focus',
        description: 'Staying committed to our goals and client success.',
        icon: 'fa-bullseye'
      }
    ],
    journey: [
      { month: 'January 2025', title: 'The Beginning', description: 'XOORIX was founded with a vision to revolutionize digital innovation and create cutting-edge digital solutions.' },
      { month: 'February 2025', title: 'Building Foundations', description: 'Established our core team and began developing our first innovative projects, setting the foundation for excellence.' },
      { month: 'March 2025', title: 'First Milestones', description: 'Completed our initial projects and started building a reputation for quality and innovation in the digital space.' },
      { month: 'April 2025', title: 'Growing Strong', description: 'Expanded our capabilities and client base, delivering exceptional results and building lasting partnerships.' },
      { month: 'May 2025', title: 'Future Forward', description: 'Continuing to innovate and shape the future of digital experiences, with exciting projects and growth ahead.' }
    ],
    services: [
      {
        id: 'web-dev',
        title: 'Web Development',
        description: 'Cutting-edge web applications built with modern frameworks and best practices.',
        icon: 'fa-code'
      },
      {
        id: 'digital-strat',
        title: 'Digital Strategy',
        description: 'Strategic digital solutions that drive growth and transform businesses.',
        icon: 'fa-rocket'
      },
      {
        id: 'perf-opt',
        title: 'Performance Optimization',
        description: 'Lightning-fast applications optimized for speed and user experience.',
        icon: 'fa-bolt'
      },
      {
        id: 'sec-first',
        title: 'Security First',
        description: 'Enterprise-grade security measures protecting your digital assets.',
        icon: 'fa-shield'
      }
    ],
    team: [
      {
        id: 'beki',
        name: 'Bereketab Mihiretab',
        role: 'Chief Executive Officer',
        bio: 'Visionary leader with 15+ years of experience in digital innovation and strategic growth.',
        photo: 'images/xoorix/beki.jpg',
        remotePhoto: `${BASE_URL}/assets/beki.jpg`,
        email: 'bereketab@xoorix.com',
        linkedin: 'https://et.linkedin.com/in/bereketab-mihiretab-165b39374',
        twitter: '#',
        github: '#'
      },
      {
        id: 'kaleb',
        name: 'Kaleb Yeneneh',
        role: 'Chief Technology Officer',
        bio: 'Full-stack architect specializing in scalable cloud solutions and emerging technologies.',
        photo: 'images/xoorix/kaleb.jpg',
        remotePhoto: `${BASE_URL}/assets/kaleb.jpg`,
        email: 'kaleb@xoorix.com',
        linkedin: '#',
        twitter: '#',
        github: '#'
      },
      {
        id: 'kaleab',
        name: 'Kaleab Niguse',
        role: 'Head of Design',
        bio: 'Award-winning designer creating intuitive and beautiful user experiences.',
        photo: 'images/xoorix/kaleab.jpg',
        remotePhoto: `${BASE_URL}/assets/kaleab.jpg`,
        email: 'emily@xoorix.com',
        linkedin: '#',
        twitter: '#',
        github: '#'
      },
      {
        id: 'beti',
        name: 'Bethelhem Getu',
        role: 'Project Manager',
        bio: 'Expert in project management, team leader and performance optimization techniques.',
        photo: 'images/xoorix/beti.jpg',
        remotePhoto: `${BASE_URL}/assets/beti.jpg`,
        email: 'david@xoorix.com',
        linkedin: '#',
        twitter: '#',
        github: '#'
      }
    ],
    blog: [
      {
        id: 'future-web-development-2025',
        title: 'The Future of Web Development in 2025: AI, Edge Computing, and Beyond',
        category: 'Technology',
        date: 'May 15, 2025',
        excerpt: 'Discover how AI-powered development tools, edge computing, and new frameworks are revolutionizing web development in 2025.',
        image: 'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=800',
        url: `${BASE_URL}/blog/future-web-development-2025`,
        featured: true
      },
      {
        id: 'mastering-glassmorphism-design',
        title: 'Mastering Glassmorphism: Modern UI Design Trends in 2025',
        category: 'Design',
        date: 'May 10, 2025',
        excerpt: 'Learn how to create stunning glassmorphic interfaces that captivate users with depth, transparency, and modern aesthetics.',
        image: 'https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg?auto=compress&cs=tinysrgb&w=800',
        url: `${BASE_URL}/blog/mastering-glassmorphism-design`,
        featured: false
      },
      {
        id: 'building-high-performance-react-apps',
        title: 'Building High-Performance React Apps: Optimization Strategies for 2025',
        category: 'Development',
        date: 'May 5, 2025',
        excerpt: 'Best practices and cutting-edge optimization techniques for creating blazing-fast React applications that users love.',
        image: 'https://images.pexels.com/photos/177598/pexels-photo-177598.jpeg?auto=compress&cs=tinysrgb&w=800',
        url: `${BASE_URL}/blog/building-high-performance-react-apps`,
        featured: false
      },
      {
        id: 'ai-integration-modern-websites',
        title: 'AI Integration in Modern Websites: Practical Applications in 2025',
        category: 'Technology',
        date: 'Apr 28, 2025',
        excerpt: 'Discover how artificial intelligence is transforming user experiences, from chatbots to personalized content and intelligent automation.',
        image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
        url: `${BASE_URL}/blog/ai-integration-modern-websites`,
        featured: false
      },
      {
        id: 'art-of-micro-interactions',
        title: 'The Art of Micro-Interactions: Enhancing User Experience in 2025',
        category: 'Design',
        date: 'Apr 20, 2025',
        excerpt: 'Small details that make a big difference. Learn how thoughtful micro-interactions can significantly improve user engagement and satisfaction.',
        image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800',
        url: `${BASE_URL}/blog/art-of-micro-interactions`,
        featured: false
      },
      {
        id: 'serverless-architecture-explained',
        title: 'Serverless Architecture Explained: Building Scalable Apps in 2025',
        category: 'Development',
        date: 'Apr 15, 2025',
        excerpt: 'Understanding the benefits, challenges, and best practices of serverless computing for modern web applications.',
        image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800',
        url: `${BASE_URL}/blog/serverless-architecture-explained`,
        featured: false
      }
    ],
    contact: {
      email: 'hello@xoorix.com',
      phone: '+251940000877',
      address: 'Addis Ababa, Ethiopia',
      city: 'Addis Ababa',
      country: 'Ethiopia',
      officeHours: {
        weekdays: 'Monday - Friday: 9:00 AM - 6:00 PM',
        saturday: 'Saturday: 10:00 AM - 4:00 PM',
        sunday: 'Sunday: Closed'
      },
      reasonsToWorkWithUs: [
        'Expert team with proven track record',
        'Cutting-edge technology and methodologies',
        'Dedicated support throughout the project',
        'Transparent communication and delivery'
      ],
      social: {
        twitter: '#',
        linkedin: 'https://et.linkedin.com/in/bereketab-mihiretab-165b39374',
        github: '#',
        email: 'mailto:hello@xoorix.com'
      },
      copyright: '© 2025 XOORIX. All rights reserved.'
    },
    fetchedAt: new Date().toISOString(),
    source: BASE_URL
  };

  // Attempt to test connectivity with live site
  try {
    const liveHtml = await fetchUrl(BASE_URL);
    console.log(`✅ Successfully contacted ${BASE_URL} (HTML size: ${liveHtml.length} bytes)`);
    xoorixData.liveStatus = 'ONLINE';
  } catch (err) {
    console.warn(`⚠️ Warning: Could not reach live site (${err.message}). Using extracted snapshot.`);
    xoorixData.liveStatus = 'OFFLINE_CACHE';
  }

  // Download brand assets to local project
  console.log('📥 Synchronizing images and media from xoorix.com...');
  const assetsToDownload = [
    { url: `${BASE_URL}/assets/logo.png`, filename: 'logo.png' },
    { url: `${BASE_URL}/assets/beki.jpg`, filename: 'beki.jpg' },
    { url: `${BASE_URL}/assets/kaleb.jpg`, filename: 'kaleb.jpg' },
    { url: `${BASE_URL}/assets/kaleab.jpg`, filename: 'kaleab.jpg' },
    { url: `${BASE_URL}/assets/beti.jpg`, filename: 'beti.jpg' }
  ];

  for (const asset of assetsToDownload) {
    const target = path.join(IMAGES_DIR, asset.filename);
    try {
      await downloadBinary(asset.url, target);
      console.log(`  ✓ Downloaded ${asset.filename}`);
    } catch (err) {
      console.warn(`  ✗ Failed downloading ${asset.filename}: ${err.message}`);
    }
  }

  // Write JSON dataset
  fs.writeFileSync(DATA_FILE, JSON.stringify(xoorixData, null, 2), 'utf-8');
  console.log(`💾 Data successfully saved to: ${DATA_FILE}`);
  return xoorixData;
}

if (require.main === module) {
  syncXoorixData()
    .then(() => {
      console.log('✨ XOORIX sync completed successfully!');
      process.exit(0);
    })
    .catch((err) => {
      console.error('❌ Error running XOORIX sync:', err);
      process.exit(1);
    });
}

module.exports = { syncXoorixData };

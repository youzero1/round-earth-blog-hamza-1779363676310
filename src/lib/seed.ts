import type { Post } from '@/types';

export const seedPosts: Post[] = [
  {
    id: '1',
    slug: 'why-our-planet-is-round',
    title: 'Why Our Planet Is Round: A Journey Through Gravity',
    excerpt:
      'A friendly tour of the physics that shapes worlds — and why every sufficiently massive object in space ends up beautifully spherical.',
    content:
      "Earth is round because of gravity. Every chunk of matter pulls on every other chunk, and over billions of years that pull smooths a planet into the most efficient shape possible: a sphere (technically an oblate spheroid).\n\n## The Hydrostatic Balance\nWhen a body grows massive enough — roughly 600 km across for rocky worlds — its own gravity overcomes the rigid strength of its rocks. Mountains can only grow so tall before they slump. Oceans seek a level surface. The result is a globe.\n\n## A Tiny Bulge\nEarth spins once every 24 hours, and that spin pushes the equator outward by about 21 km. So we're not a perfect sphere — we're a slightly squished one. Still, from space, it looks gloriously round.\n\n> \"Look again at that dot. That's here. That's home. That's us.\" — Carl Sagan\n\nUnderstanding the shape of our world is the first step in caring for it.",
    author: 'Mira Okafor',
    category: 'Science',
    coverImage:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80',
    tags: ['physics', 'space', 'earth'],
    readTime: 5,
    publishedAt: '2024-11-14T09:00:00.000Z',
  },
  {
    id: '2',
    slug: 'forests-as-climate-allies',
    title: 'Forests as Climate Allies: The Quiet Power of Trees',
    excerpt:
      'Trees do more than look pretty. They store carbon, cool cities, and host most of the species we share Earth with.',
    content:
      "Forests cover roughly 31% of Earth's land. They are silent climate engines — pulling CO₂ from the air and locking it away in wood and soil.\n\n## Carbon Storage\nA single mature oak can sequester over 22 kilograms of CO₂ each year. Multiply that by the trillions of trees still standing, and you get a planetary thermostat.\n\n## Beyond Carbon\nForests cool cities by up to 5°C in summer, filter rainwater, and provide homes to 80% of terrestrial biodiversity. Protecting them is one of the cheapest, most effective climate tools we have.",
    author: 'Jonas Lindberg',
    category: 'Climate',
    coverImage:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=80',
    tags: ['climate', 'forests', 'nature'],
    readTime: 4,
    publishedAt: '2024-12-02T08:30:00.000Z',
  },
  {
    id: '3',
    slug: 'the-ocean-we-forgot',
    title: 'The Ocean We Forgot: Mapping the Deep',
    excerpt:
      "We've mapped Mars in higher resolution than parts of our own seafloor. Here's how that's finally changing.",
    content:
      'The ocean covers 71% of Earth, yet less than a quarter of its seafloor has been mapped at high resolution. Seabed 2030, an international project, aims to fix that by the end of the decade.\n\n## Why It Matters\nAccurate maps help us predict tsunamis, lay cables safely, protect deep-sea ecosystems, and understand currents that drive global climate.\n\n## New Tools\nAutonomous underwater vehicles, satellite altimetry, and crowdsourced sonar from cargo ships are filling in the blanks faster than ever before.',
    author: 'Amara Chen',
    category: 'Oceans',
    coverImage:
      'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1600&q=80',
    tags: ['oceans', 'exploration', 'science'],
    readTime: 6,
    publishedAt: '2025-01-10T12:00:00.000Z',
  },
  {
    id: '4',
    slug: 'auroras-explained',
    title: 'Auroras Explained: Earth\'s Magnetic Light Show',
    excerpt:
      'Solar wind, magnetic fields, and excited oxygen atoms — the recipe for the most magical light on the planet.',
    content:
      "When charged particles from the Sun slam into Earth's magnetic field, some are funneled toward the poles. There they collide with oxygen and nitrogen in our upper atmosphere, making the gas glow.\n\n## Colors of the Sky\nOxygen at 100 km gives green; oxygen at 300 km gives rare red. Nitrogen produces blues and purples.\n\n## Where to See Them\nIceland, northern Norway, Yukon, Tasmania, and southern New Zealand are top picks. Aim for the equinoxes, when geomagnetic activity peaks.",
    author: 'Eli Park',
    category: 'Science',
    coverImage:
      'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&w=1600&q=80',
    tags: ['space', 'atmosphere', 'travel'],
    readTime: 3,
    publishedAt: '2025-02-04T18:45:00.000Z',
  },
  {
    id: '5',
    slug: 'small-habits-big-planet',
    title: 'Small Habits, Big Planet: Everyday Eco Wins',
    excerpt:
      'You don\'t need to be perfect. Five simple, science-backed habits that genuinely move the needle.',
    content:
      "Climate anxiety is real. The antidote isn't guilt — it's action you can sustain.\n\n## 1. Eat plants more often\nA mostly plant-based diet cuts food emissions by up to 73%.\n\n## 2. Fly less, stay longer\nOne fewer long-haul flight per year saves roughly 1.6 tonnes of CO₂.\n\n## 3. Heat smarter\nDropping the thermostat by 1°C saves around 7% on heating energy.\n\n## 4. Buy used first\nClothing's biggest footprint is in manufacturing. Secondhand skips most of it.\n\n## 5. Talk about it\nClimate silence is climate's best friend. Share what you learn.",
    author: 'Priya Natarajan',
    category: 'Lifestyle',
    coverImage:
      'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1600&q=80',
    tags: ['lifestyle', 'climate', 'tips'],
    readTime: 4,
    publishedAt: '2025-03-22T07:15:00.000Z',
  },
  {
    id: '6',
    slug: 'tiny-creatures-mighty-jobs',
    title: 'Tiny Creatures, Mighty Jobs: The Plankton Economy',
    excerpt:
      'Half the oxygen you breathe was made by drifting microbes in the sea. Meet Earth\'s smallest superheroes.',
    content:
      'Phytoplankton are microscopic plants that drift through the sunlit upper layer of the ocean. Through photosynthesis, they generate an estimated 50% of all atmospheric oxygen.\n\n## The Carbon Pump\nWhen plankton die or are eaten, much of their carbon sinks to the deep ocean — a process called the biological pump that quietly removes billions of tonnes of CO₂ each year.\n\n## Under Pressure\nWarming seas and acidification threaten plankton communities. Protecting them is, quite literally, protecting the air we breathe.',
    author: 'Hannah Rivera',
    category: 'Oceans',
    coverImage:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80',
    tags: ['oceans', 'biology', 'climate'],
    readTime: 5,
    publishedAt: '2025-04-18T10:00:00.000Z',
  },
];

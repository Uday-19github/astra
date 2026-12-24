import lorven from '@/assets/lorven-profile.png';
import gmPharma from '@/assets/gm-pharma.png';
import alegria from '@/assets/alegria-spaces.png';
import falcon from '@/assets/future-falcon-sky.webp';
import ambik from '@/assets/Ambik_hub_logo.jpeg';
import arikap from '@/assets/Arikap_logo.jpeg';
import clone from '@/assets/Clone_vox_logo.jpeg';
import cloud from '@/assets/FIX_CLOUDCOST_LOGO.jpeg';
import instrex from '@/assets/INSTREX_LOGO.jpeg';

export const clientProjects = [
  {
    name: 'Lorven Fitness Studio', logo: lorven, instagram: 'lorvenfitnessstudio',
    industry: 'Fitness', service: 'digital-marketing',
    summary: 'We manage digital marketing for Lorven Fitness Studio, a unisex gym in Zaheerabad that offers personal training.',
    // Position the circular avatar from the supplied Instagram screenshot.
    avatar: { x: 138, y: 146, size: 187 },
  },
  {
    name: 'GM Pharma', logo: gmPharma, website: 'https://gmpharma.us/',
    industry: 'Pharmaceuticals', service: 'web-development',
    summary: 'We built GM Pharma’s website to showcase its contract manufacturing services for pharmaceutical and nutraceutical brands.',
  },
  {
    name: 'Alegria Spaces', logo: alegria, website: 'https://alegriaspaces.com/',
    industry: 'Interior design', service: 'digital-marketing',
    summary: 'We manage digital marketing for Alegria Spaces, a Hyderabad company specializing in luxury interior design and turnkey interiors.',
  },
  {
    name: 'AmbikHub', logo: ambik, post: 'DcOS90gJCGc',
    industry: 'E-commerce', service: 'marketplace-design',
    summary: 'A marketplace experience bringing wellness, water, home essentials and global trade together under one brand.',
  },
  {
    name: 'ARIKAP', logo: arikap, post: 'DcJJvLlJILI',
    industry: 'Professional services', service: 'branding',
    summary: 'A visual identity and digital presence built around clarity and trust in professional services.',
  },
  {
    name: 'CloneVox', logo: clone, post: 'DcGU2g3pdK0',
    industry: 'Voice AI & digital media', service: 'brand-strategy',
    summary: 'Brand communication that introduces digital voice cloning to people creating content and reaching new audiences.',
  },
  {
    name: 'FixCloudCost', logo: cloud, post: 'DcThVq3paho',
    industry: 'Cloud FinOps', service: 'digital-presence',
    summary: 'A digital presence explaining how businesses can understand, manage and optimize their cloud spending.',
  },
  {
    name: 'Future Falcon Sky Technology', logo: falcon, post: 'DcBbcOHp7be',
    industry: 'Aerial technology', service: 'digital-presence',
    summary: 'A digital introduction to the company’s work in aerial technology, with a focus on precision and innovation.',
  },
  {
    name: 'Instrex', logo: instrex, post: 'Db-7wwGpjqC',
    industry: 'Business services', service: 'digital-presence',
    summary: 'An online brand presentation connecting the company’s focus on insights, strategy and execution.',
  },
];

export type ClientProject = typeof clientProjects[number];

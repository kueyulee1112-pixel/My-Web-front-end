/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Stat, Discipline } from './types';

export const statsData: Stat[] = [
  { value: '08+', label: 'Years of Craft' },
  { value: '120', label: 'Projects Shipped' },
  { value: '14', label: 'Design Awards' },
  { value: '100%', label: 'Intentionality' },
];

export const projectsData: Project[] = [
  {
    id: 'lumina-finance',
    title: 'Lumina Finance',
    category: 'Brand Identity • Product Design',
    imageUrl: '../public/meci.jpg',
    altText: 'meci say hi',
    year: '2025',
    client: 'Lumina Group Ltd.',
    description: 'A high-end minimalist interface design for a premier asset management platform. We balanced high density financial metrics with quiet luxury aesthetic restraint.',
    details: [
      'Visual Identity System redesign',
      'High-fidelity UX design with complex data structures',
      'Custom interactive charts and analytical dashboard layouts',
      'Modern responsive web design system guidelines'
    ]
  },
  {
    id: 'architrave-series',
    title: 'Architrave Series',
    category: 'Editorial • Creative Direction',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAcfhVEQvuUYHHRgDKER7Qqa9kh-R_bBJCQuG7Ph6o1YkRCe_At4I3eap0DLmuRMySc6PdxaGXNnGfMJLgJanh0IxoEUhFqMBWvlznfvvmANHGAkhv3yTSU_nHx-fxUZSqjAXWc6pXSmRjCxzOZHXEl0GNBwZzx70FxKM4wPPyehJsGUWl2detwkbF_vqpEBLRgTia3ybO2pP_-JfQIqAHXNzBFlP01VjWxBQlg_E8dHeSVWSzKax8Eiw',
    altText: 'Architrave Series concrete architecture structural photograph',
    year: '2024',
    client: 'Architrave Publications',
    description: 'A structural design and photography series capturing the raw geometry of Brutalist concrete buildings against neutral Skies.',
    details: [
      'Art direction and geometric architectural photography',
      'Hardcover limited edition print monograph design',
      'Exhibition curatorial layout & poster system',
      'Bespoke digital companion portal design'
    ]
  },
  {
    id: 'ethos-wellness',
    title: 'Ethos Wellness',
    category: 'UI/UX Design • Mobile App',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWdRC21K1Xfhxd_2fMgIIVDlso3mOd6CNEpbxlQ9AI4xqT6GTTEMhigdKBnNYI45JQOwlPLGeeb4uYm8mKFn5A_q4J2JLNJoIHZaI35_wg8EbnifWMFwIkRoPyC1kgIUy04irC7870i_0h7TapMnDBFii2uARPhbb6dcx8paIwpAOfW8npQwi-clV2J7DLk9XIB-qTgTjLsFDGHVldfQGnKd0hjSn0YgYDFBsELajc9H_MoXEWaFz_4g',
    altText: 'Ethos Wellness custom mobile app on a high end mobile device',
    year: '2025',
    client: 'Ethos Inc.',
    description: 'A premium, high-contrast mental fitness application designed to introduce daily clarity, conscious breathing patterns, and deep mindfulness sessions.',
    details: [
      'Custom user flow maps & wireframes',
      'Motion design and micro-interactions for breathing exercises',
      'Light/dark state system targeting absolute readability',
      'iOS & Android native design specifications'
    ]
  },
  {
    id: 'artifacts-collective',
    title: 'Artifacts Collective',
    category: 'Print Design • Typography',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAtz1LIHlbDMXMHxUogMW8emCbOJ61RXywtOR0uR4Sx1RgSumt7eH-j9EZ-mSPciYMLuvhRtas8L3d0iJb5l_ma9_RVxxw416-0yuiUKXqF7g94il21vr29l5PXwVKBDTFjwgWFNefmiZOOwZ4SflFuzRm3YVqKnecwdFoopwWR_Xjcmdc6BjURg-cNp-apT9IoSacbyDPzxmRhjiEufkdvcHGrg0mOTCwlAMguxh2k1WgnYtnAYDDTLA',
    altText: 'Artifacts Collective layout brochure styled on a rocky surface',
    year: '2024',
    client: 'Artifacts Arts Council',
    description: 'A physical catalog layout documenting minimalist artifacts. Formatted with severe grid alignments, high-contrast serif headlines, and rich negative space.',
    details: [
      'Bespoke grid typography specifications',
      'Matte texture paper choice curation & production specs',
      'Minimal catalog packaging system',
      'Digital interactive editorial showcase'
    ]
  }
];

export const disciplinesData: Discipline[] = [
  {
    id: 'product-design',
    title: 'Digital Product Design',
    description: 'Transforming complex business requirements into elegant, user-centric interfaces. We focus on scalability and accessibility without compromising on aesthetics.',
    iconName: 'polyline', // will map to Lucide icons
    skills: ['UX Strategy', 'Interface Design', 'Interactive Prototyping'],
    colSpanDesktop: 2
  },
  {
    id: 'brand-systems',
    title: 'Brand Systems',
    description: 'Developing visual languages that resonate with clarity and intent across digital and tactile applications.',
    iconName: 'pen-tool',
    skills: ['Logo Design', 'Visual Identity']
  },
  {
    id: 'web-engineering',
    title: 'Web Engineering',
    description: 'High-performance development for high-performance brands, ensuring flawless execution of digital layouts.',
    iconName: 'code'
  },
  {
    id: 'creative-direction',
    title: 'Creative Direction',
    description: 'Guiding the narrative and visual journey from concept to execution. We ensure every touchpoint speaks the same quiet luxury language.',
    iconName: 'lightbulb',
    colSpanDesktop: 2
  }
];

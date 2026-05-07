import React from 'react';
import { Monitor } from 'lucide-react';
import DriverPageLayout from '../../components/drivers/DriverPageLayout';

const GraphicsDriver = () => {
  const data = {
    title: 'Graphics Drivers',
    description: 'Graphics drivers help your computer display visuals correctly on your screen. They support resolution, color balance, smooth motion, and overall display behavior.',
    icon: Monitor,
    image: '/graphics.avif',
    benefits: [
      { title: 'Clear Display Output', desc: 'Helps your screen show proper resolution, colors, and smooth visuals.', icon: Monitor },
      { title: 'Smooth Visual Experience', desc: 'Supports better motion, transitions, and overall display stability.', icon: Monitor },
      { title: 'Application Support', desc: 'Allows visual-based applications to run correctly on your system.', icon: Monitor },
    ],
    whyItMatters: {
      text: 'Graphics drivers are fundamental software components that enable your operating system and applications to utilize your computer\'s graphics hardware effectively. They translate visual data into the images you see on your screen, managing everything from simple window rendering to complex 3D graphics and video playback. Keeping these drivers updated is critical for maintaining sharp resolutions, preventing visual glitches, and ensuring that your system can handle the graphical demands of modern software without crashing or lagging.'
    },
    commonSigns: [
      'Screen flickering or lag',
      'Incorrect resolution or scaling',
      'Visual glitches or blur',
      'Display not working as expected'
    ],
    whatItHelpsWith: 'Graphics drivers support display clarity, smooth motion, correct screen behavior, and stable visual performance across daily use.'
  };

  return <DriverPageLayout {...data} />;
};

export default GraphicsDriver;
import React from 'react';
import { Monitor } from 'lucide-react';
import DriverPageLayout from '../../components/drivers/DriverPageLayout';

const MonitorDriver = () => {
  const data = {
    title: 'Monitor Drivers',
    description: 'Monitor drivers help your computer understand your display’s capabilities, including resolution, refresh behavior, and color output. They support clear visuals and consistent screen performance.',
    icon: Monitor,
    image: '/monitor.avif',
    benefits: [
      { title: 'Clear Display Settings', desc: 'Helps your system use the correct screen resolution and display format.', icon: Monitor },
      { title: 'Smooth Screen Output', desc: 'Supports stable refresh behavior for a smoother viewing experience.', icon: Monitor },
      { title: 'Color Balance', desc: 'Ensures colors appear natural and consistent on your screen.', icon: Monitor },
    ],
    whyItMatters: {
      text: 'Monitor drivers provide your operating system with detailed information about your display\'s specific capabilities, such as its native resolution, supported refresh rates, and color profiles. This data allows the system to optimize the visual output, ensuring that text is sharp, colors are accurate, and motion is fluid. Without these drivers, your system may default to generic settings that don\'t match your monitor\'s potential, resulting in blurry images, washed-out colors, or eye-straining flicker.'
    },
    commonSigns: [
      'Blurry or incorrect resolution',
      'Colors appearing faded or off',
      'Screen flickering or unstable output',
      'Display settings not showing correctly'
    ],
     whatItHelpsWith: 'Monitor drivers support accurate resolution, stable display output, proper color behavior, and smoother overall screen performance.'
  };

  return <DriverPageLayout {...data} />;
};

export default MonitorDriver;
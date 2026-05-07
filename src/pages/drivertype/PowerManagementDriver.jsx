import React from 'react';
import { Zap } from 'lucide-react';
import DriverPageLayout from '../../components/drivers/DriverPageLayout';

const PowerManagementDriver = () => {
  const data = {
    title: 'Power Management Drivers',
    description: 'Power management drivers help your computer control how energy is used across different components. They balance performance, temperature, and battery usage to keep your system running efficiently.',
    icon: Zap,
    image: '/power.avif',
    benefits: [
      { title: 'Balanced Power Usage', desc: 'Helps your system manage power between performance and energy saving.', icon: Zap },
      { title: 'System Temperature', desc: 'Supports stable temperature by adjusting hardware activity.', icon: Zap },
      { title: 'Battery Efficiency', desc: 'Improves how your system uses battery during everyday tasks.', icon: Zap },
    ],
    whyItMatters: {
      text: 'Power management drivers play a critical role in regulating how your system consumes energy across all hardware components, from the CPU to the display. They balance the need for high performance with energy efficiency, which is particularly vital for extending battery life on laptops and preventing overheating. Proper power management drivers ensure that your system can enter and wake from sleep states correctly, reducing unnecessary wear on hardware and optimizing overall system longevity.'
    },
    commonSigns: [
      'Battery draining quickly',
      'System heating more than usual',
      'Fan running constantly',
      'Sleep or wake issues'
    ],
    whatItHelpsWith: 'Power drivers support battery efficiency, system cooling, balanced performance, and smooth switching between power states.'
  };

  return <DriverPageLayout {...data} />;
};

export default PowerManagementDriver;
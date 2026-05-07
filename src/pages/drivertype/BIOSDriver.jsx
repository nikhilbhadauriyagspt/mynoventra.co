import React from 'react';
import { Cpu, Settings } from 'lucide-react';
import DriverPageLayout from '../../components/drivers/DriverPageLayout';

const BIOSDriver = () => {
  const data = {
    title: 'BIOS / UEFI',
    description: 'BIOS or UEFI is the first layer of software that runs when your computer starts. It prepares the hardware and helps your system begin the startup process in a stable way.',
    icon: Cpu,
    image: '/bios.avif',
    benefits: [
      { title: 'System Startup', desc: 'Helps your computer start by preparing hardware before the operating system loads.', icon: Settings },
      { title: 'Hardware Detection', desc: 'Ensures components like CPU, memory, and storage are recognized correctly.', icon: Settings },
      { title: 'Basic Configuration', desc: 'Controls settings related to boot order, system time, and device behavior.', icon: Settings },
    ],
    whyItMatters: {
      text: 'The BIOS/UEFI firmware is the most fundamental software layer that initializes your computer\'s hardware during the boot process. It establishes the primary communication paths between the CPU, memory, and storage, ensuring every component is ready before the operating system takes control. Keeping this firmware current is crucial for system stability, as it provides essential bug fixes, security patches, and support for newer hardware components that would otherwise remain unrecognized.'
    },
    commonSigns: [
      'System not starting properly',
      'Repeated restarts during boot',
      'Hardware not being detected',
      'Unusual system startup behavior'
    ],
    whatItHelpsWith: 'It supports startup flow, device recognition, system stability, and basic hardware communication before your operating system loads.'
  };

  return <DriverPageLayout {...data} />;
};

export default BIOSDriver;
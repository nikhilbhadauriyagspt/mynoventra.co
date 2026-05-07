import React from 'react';
import { Wifi } from 'lucide-react';
import DriverPageLayout from '../../components/drivers/DriverPageLayout';

const NetworkDriver = () => {
  const data = {
    title: 'Network Drivers',
    description: 'Network drivers help your computer connect to the internet through Wi-Fi or wired connections. They support stable connectivity, smooth data flow, and reliable communication between your system and the network.',
    icon: Wifi,
    image: '/network.avif',
    benefits: [
      { title: 'Stable Connection', desc: 'Helps your system maintain a consistent internet connection.', icon: Wifi },
      { title: 'Smooth Data Flow', desc: 'Supports proper data transfer between your device and the network.', icon: Wifi },
      { title: 'Reliable Detection', desc: 'Ensures your system recognizes Wi-Fi and wired connections correctly.', icon: Wifi },
    ],
    whyItMatters: {
      text: 'Network drivers are the essential software components that enable your operating system to interface with networking hardware, such as Wi-Fi adapters and Ethernet controllers. They manage the complex protocols required for data transmission, ensuring that your connection remains stable, secure, and fast. Without functional network drivers, you may face frequent drops in connectivity, slow data transfer speeds, or a complete inability to access the internet and local network resources.'
    },
    commonSigns: [
      'Internet disconnecting frequently',
      'Wi-Fi or Ethernet not detected',
      'Slow or unstable connection',
      'Network option missing in settings'
    ],
    whatItHelpsWith: 'Network drivers support connection stability, device recognition, data transfer reliability, and smooth communication with the internet.'
  };

  return <DriverPageLayout {...data} />;
};

export default NetworkDriver;
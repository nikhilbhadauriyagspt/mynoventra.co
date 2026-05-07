import React from 'react';
import { Cpu } from 'lucide-react';
import DriverPageLayout from '../../components/drivers/DriverPageLayout';

const ChipsetDriver = () => {
  const data = {
    title: 'Chipset Drivers',
    description: 'Chipset drivers help your computer manage communication between core hardware components like the processor, memory, storage, and ports. They support smooth data flow and stable system behavior.',
    icon: Cpu,
    image: '/chipset.avif',
    benefits: [
      { title: 'System Communication', desc: 'Helps your processor, memory, and motherboard work together smoothly.', icon: Cpu },
      { title: 'Power Balance', desc: 'Supports stable power flow between different system components.', icon: Cpu },
      { title: 'System Stability', desc: 'Reduces unexpected behavior like crashes or slow response.', icon: Cpu },
    ],
    whyItMatters: {
      text: 'Chipset drivers act as the traffic controllers for your motherboard, managing the complex data flow between the processor, memory, and various peripheral controllers. They are essential for ensuring that all integrated components communicate efficiently and with minimal latency, which is vital for overall system responsiveness. Without proper chipset drivers, you may experience significant performance degradation, unstable power management, or issues with basic connectivity features like USB and SATA ports.'
    },
    commonSigns: [
      'Slow system response or lag',
      'USB or ports not working properly',
      'Device detection issues',
      'Unexpected system instability'
    ],
    whatItHelpsWith: 'It supports stable hardware interaction, smoother data transfer, consistent device behavior, and better coordination across system components.'
  };

  return <DriverPageLayout {...data} />;
};

export default ChipsetDriver;
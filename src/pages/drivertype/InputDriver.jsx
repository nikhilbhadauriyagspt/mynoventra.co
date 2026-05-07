import React from 'react';
import { Keyboard } from 'lucide-react';
import DriverPageLayout from '../../components/drivers/DriverPageLayout';

const InputDriver = () => {
  const data = {
    title: 'Input Drivers',
    description: 'Input drivers help your computer understand actions from devices like keyboards, mice, and touchpads. They support accurate typing, smooth cursor movement, and reliable interaction with your system.',
    icon: Keyboard,
    image: '/keyboard.avif',
    benefits: [
      { title: 'Smooth Input Response', desc: 'Helps your keyboard and mouse respond correctly to every action.', icon: Keyboard },
      { title: 'Touchpad Behavior', desc: 'Supports scrolling, gestures, and basic touchpad movements.', icon: Keyboard },
      { title: 'Device Interaction', desc: 'Ensures your system understands input from connected devices.', icon: Keyboard },
    ],
    whyItMatters: {
      text: 'Input drivers are the essential software bridge that allows your operating system to interpret signals from devices like keyboards, mice, and touchpads. They ensure that every keystroke and cursor movement is registered instantly and accurately, providing the responsive interface needed for both work and play. Outdated or missing input drivers can lead to frustrating delays, erratic cursor behavior, or a total lack of response from your most basic peripherals, severely hindering your ability to use your computer.'
    },
    commonSigns: [
      'Keyboard keys not responding properly',
      'Mouse movement lag or delay',
      'Touchpad gestures not working',
      'Unexpected input behavior'
    ],
    whatItHelpsWith: 'Input drivers support typing accuracy, cursor movement, gesture control, and smooth communication between your system and input devices.'
  };

  return <DriverPageLayout {...data} />;
};

export default InputDriver;
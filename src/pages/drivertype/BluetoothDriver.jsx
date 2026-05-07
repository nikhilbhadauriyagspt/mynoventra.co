import React from 'react';
import { Bluetooth, Radio, Wifi } from 'lucide-react';
import DriverPageLayout from '../../components/drivers/DriverPageLayout';

const BluetoothDriver = () => {
  const data = {
    title: 'Bluetooth Drivers',
    description: 'Bluetooth drivers help your computer communicate with wireless devices such as headphones, speakers, keyboards, mice, and other nearby accessories. They support pairing, connection stability, and smooth wireless use.',
    icon: Bluetooth,
    image: '/bluetooth.avif',
    benefits: [
      { title: 'Stable Pairing', desc: 'Helps wireless devices connect and stay paired more smoothly.', icon: Bluetooth },
      { title: 'Better Wireless Use', desc: 'Supports everyday use of headphones, keyboards, mice, and other wireless devices.', icon: Radio },
      { title: 'Device Recognition', desc: 'Helps your computer identify nearby Bluetooth devices correctly.', icon: Wifi },
    ],
    whyItMatters: {
      text: 'Bluetooth drivers are the backbone of your system\'s wireless communication, allowing it to seamlessly pair and interact with a wide variety of peripherals. They ensure stable data transmission and minimize latency for devices like wireless headphones, keyboards, and mice, which is critical for a smooth user experience. Without functional Bluetooth drivers, you may encounter frequent disconnections, pairing failures, or poor signal quality that can disrupt your workflow and limit your hardware\'s mobility.'
    },
    commonSigns: [
      'Bluetooth option not showing in settings',
      'Wireless devices not pairing properly',
      'Headphones disconnecting or lagging',
      'Keyboard, mouse, or speaker connection issues'
    ],
    whatItHelpsWith: 'Bluetooth drivers support device pairing, wireless audio behavior, accessory recognition, connection stability, and smooth communication between your computer and nearby devices.'
  };

  return <DriverPageLayout {...data} />;
};

export default BluetoothDriver;
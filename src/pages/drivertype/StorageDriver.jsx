import React from 'react';
import { HardDrive } from 'lucide-react';
import DriverPageLayout from '../../components/drivers/DriverPageLayout';

const StorageDriver = () => {
  const data = {
    title: 'Storage Drivers',
    description: 'Storage drivers help your computer manage communication with storage devices like hard drives and solid-state drives. They support data transfer, file access, and overall system responsiveness.',
    icon: HardDrive,
    image: '/storage.avif',
    benefits: [
      { title: 'Faster Data Access', desc: 'Helps your system read and write data more efficiently.', icon: HardDrive },
      { title: 'Drive Recognition', desc: 'Ensures your storage devices are properly detected by the system.', icon: HardDrive },
      { title: 'Stable File Handling', desc: 'Supports smooth saving, opening, and transfer of files.', icon: HardDrive },
    ],
    whyItMatters: {
      text: 'Storage drivers are the critical link between your operating system and your data storage hardware, such as SSDs and hard drives. They manage the complex processes of reading and writing data, ensuring that files are saved accurately and retrieved with maximum efficiency. Without up-to-date storage drivers, you may experience significant system slowdowns, data corruption, or even complete drive failure, making them essential for both system performance and the safety of your digital life.'
    },
    commonSigns: [
      'Slow system startup or loading time',
      'Drive not showing in system',
      'Files taking longer to open or save',
      'Unexpected storage-related issues'
    ],
    whatItHelpsWith: 'Storage drivers support faster data access, smooth file handling, reliable device detection, and stable system performance.'
  };

  return <DriverPageLayout {...data} />;
};

export default StorageDriver;
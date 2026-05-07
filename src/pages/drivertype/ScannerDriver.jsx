import React from 'react';
import { ScanLine } from 'lucide-react';
import DriverPageLayout from '../../components/drivers/DriverPageLayout';

const ScannerDriver = () => {
  const data = {
    title: 'Scanner Drivers',
    description: 'Scanner drivers help your computer communicate with scanning devices. They support image capture, file creation, and smooth transfer of scanned data into digital formats.',
    icon: ScanLine,
    image: '/scanner.avif',
    benefits: [
      { title: 'Clear Image Capture', desc: 'Helps your system scan documents with proper clarity and detail.', icon: ScanLine },
      { title: 'File Output Support', desc: 'Supports saving scans in common formats like PDF and image files.', icon: ScanLine },
      { title: 'Accurate Colors', desc: 'Ensures scanned images appear natural and consistent.', icon: ScanLine },
    ],
    whyItMatters: {
      text: 'Scanner drivers provide the necessary interface for your operating system to control scanning hardware and capture high-quality digital images of physical documents. They handle the precise coordination of the scanner\'s optical sensors and motor, ensuring that data is transferred accurately and efficiently to your computer. Without up-to-date scanner drivers, you may encounter problems such as low-resolution captures, distorted images, or software that fails to recognize the scanning device entirely.'
    },
    commonSigns: [
      'Scanner not detected by the system',
      'Scan process not starting properly',
      'Lines or distortion in scanned images',
      'File not saving correctly'
    ],
    whatItHelpsWith: 'Scanner drivers support image clarity, file handling, device communication, and smooth scanning performance.'
  };

  return <DriverPageLayout {...data} />;
};

export default ScannerDriver;
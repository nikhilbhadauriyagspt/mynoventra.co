import React from 'react';
import { ShieldCheck } from 'lucide-react';
import DriverPageLayout from '../../components/drivers/DriverPageLayout';

const SecurityDriver = () => {
  const data = {
    title: 'Security Drivers',
    description: 'Security drivers help your computer manage hardware-based protection features. They support safe system access, protect data, and ensure secure communication between your device and its components.',
    icon: ShieldCheck,
    image: '/security.avif',
    benefits: [
      { title: 'Secure Device Access', desc: 'Helps your system manage secure login features like fingerprint or device authentication.', icon: ShieldCheck },
      { title: 'System Protection', desc: 'Supports safe communication between hardware and system processes.', icon: ShieldCheck },
      { title: 'Data Safety', desc: 'Helps protect stored information through system-level security features.', icon: ShieldCheck },
    ],
    whyItMatters: {
      text: 'Security drivers are fundamental software components that manage hardware-based protection features, such as TPM modules and biometric sensors. They ensure that sensitive data remains encrypted and that only authorized users can access the system through secure authentication methods like fingerprint or facial recognition. Maintaining these drivers is critical for defending against low-level security threats and ensuring that your system\'s hardware-level security protocols are always functioning at their full capacity.'
    },
    commonSigns: [
      'Security features not working properly',
      'Fingerprint or login issues',
      'Security device not detected',
      'Unexpected access or permission problems'
    ],
    whatItHelpsWith: 'Security drivers support safe authentication, system protection, secure data handling, and reliable device access control.'
  };

  return <DriverPageLayout {...data} />;
};

export default SecurityDriver;
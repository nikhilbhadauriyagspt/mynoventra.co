import React from 'react';
import { Volume2, Headphones, Mic, Radio } from 'lucide-react';
import DriverPageLayout from '../../components/drivers/DriverPageLayout';

const AudioDriver = () => {
  const data = {
    title: 'Audio Drivers',
    description: 'Audio drivers help your computer understand and manage sound-related devices like speakers, headphones, and microphones. They support clear sound output, proper input detection, and smoother everyday audio use.',
    icon: Volume2,
    image: '/audio.avif',
    benefits: [
      { title: 'Clear Sound Output', desc: 'Helps speakers and headphones produce sound properly.', icon: Headphones },
      { title: 'Microphone Access', desc: 'Helps your system recognize microphones for recording or calls.', icon: Mic },
      { title: 'Better Audio Control', desc: 'Supports volume, input, output, and sound setting behavior.', icon: Radio },
    ],
    whyItMatters: {
      text: 'Audio drivers serve as the critical link between your operating system and sound hardware, enabling clear and reliable audio processing. They manage the complex translation of digital data into high-fidelity sound for speakers and headphones, while also handling precise input for microphones. Maintaining up-to-date audio drivers is vital for preventing issues such as crackling, audio-video desync, or complete sound failure, ensuring a stable and immersive auditory experience across all your applications.'
    },
    commonSigns: [
      'No sound from speakers or headphones',
      'Microphone not showing in settings',
      'Crackling, delay, or low-quality sound',
      'Audio device not detected after an update'
    ],
    whatItHelpsWith: 'Audio drivers support sound output, microphone input, volume controls, device switching, and basic sound stability across everyday system use.'
  };

  return <DriverPageLayout {...data} />;
};

export default AudioDriver;
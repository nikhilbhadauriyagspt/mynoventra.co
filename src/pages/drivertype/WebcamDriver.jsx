import React from 'react';
import { Webcam } from 'lucide-react';
import DriverPageLayout from '../../components/drivers/DriverPageLayout';

const WebcamDriver = () => {
  const data = {
    title: 'Webcam Drivers',
    description: 'Webcam drivers help your computer communicate with your camera device. They support video capture, smooth streaming, and proper camera functionality.',
    icon: Webcam,
    image: '/webcam.avif',
    benefits: [
      { title: 'Clear Video Capture', desc: 'Helps your system capture video with proper clarity and detail.', icon: Webcam },
      { title: 'Smooth Streaming', desc: 'Supports stable video during calls and recordings.', icon: Webcam },
      { title: 'Camera Recognition', desc: 'Ensures your system detects and uses the camera correctly.', icon: Webcam },
    ],
    whyItMatters: {
      text: 'Webcam drivers enable your operating system to communicate effectively with your camera hardware, facilitating high-quality video capture and streaming. They manage the technical parameters of the image sensor, such as exposure, focus, and frame rate, to ensure a clear and stable visual experience during video calls or recordings. Outdated or faulty webcam drivers can lead to issues like grainy video, unexpected freezes, or applications being unable to detect the camera, which can significantly disrupt your communication.'
    },
    commonSigns: [
      'Camera not detected by the system',
      'Video appearing blurry or low quality',
      'Camera freezing during use',
      'Applications unable to access camera'
    ],
    whatItHelpsWith: 'Webcam drivers support video clarity, stable streaming, proper device recognition, and smooth camera performance.'
  };

  return <DriverPageLayout {...data} />;
};

export default WebcamDriver;
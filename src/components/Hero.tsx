import React, { useState } from 'react';

const Hero = () => {
  const [buttonText, setButtonText] = useState('Mulai Konsultasi Gratis');

  const handleButtonClick = () => {
    setButtonText('Terima Kasih! 🙌');
  };

  return (
    <section className="container mx-auto px-6 py-16 text-center">
      <h1 className="text-4xl font-bold text-gray-800 md:text-5xl lg:text-6xl">
        Solusi Digital untuk Bisnis Anda
      </h1>
      <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
        Kami membantu bisnis Anda bertumbuh di dunia digital dengan teknologi modern, dari website profesional hingga aplikasi custom.
      </p>
      <button
        onClick={handleButtonClick}
        className="mt-8 inline-block bg-blue-500 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-600 transition-colors"
      >
        {buttonText}
      </button>
    </section>
  );
};

export default Hero;
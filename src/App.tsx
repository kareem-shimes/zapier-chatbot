import { useEffect, useRef } from 'react';
import './App.css';

function App() {
  const chatbotContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load the Zapier script
    const script = document.createElement('script');
    script.src =
      'https://interfaces.zapier.com/assets/web-components/zapier-interfaces/zapier-interfaces.esm.js';
    script.async = true;
    script.type = 'module';
    document.head.appendChild(script);

    // Create and append the custom element
    script.onload = () => {
      if (chatbotContainerRef.current) {
        const chatbotElement = document.createElement('zapier-interfaces-chatbot-embed');
        chatbotElement.setAttribute('is-popup', 'true');
        chatbotElement.setAttribute('chatbot-id', 'cmkcrumwn000m122mmx8er6hn');
        chatbotContainerRef.current.appendChild(chatbotElement);
      }
    };

    return () => {
      // Cleanup: remove script when component unmounts
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  return <div ref={chatbotContainerRef} />;
}

export default App;

// src/components/Greeting.tsx
import React from 'react';

// 1. On définit une interface pour typer les props du composant
interface GreetingProps {
  name: string;
}

// 2. Composant fonctionnel typé avec les props
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;

// src/components/Counter.tsx
import React, { Component } from 'react';

// 1. On définit les types du state (pas de props ici)
interface CounterState {
  count: number;
}

// 2. Composant de classe typé
class Counter extends Component<{}, CounterState> {
  // 3. On initialise le state
  state: CounterState = {
    count: 0,
  };

  // 4. Méthode pour incrémenter le compteur
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;

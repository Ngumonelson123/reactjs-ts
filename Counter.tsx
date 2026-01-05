// Import React and Component class
import React, { Component } from "react";

/**
 * STEP 1: Define Props interface
 * This component does not receive props, so we use an empty object
 */
interface CounterProps {}

/**
 * STEP 2: Define State interface
 * The state has one property: count (number)
 */
interface CounterState {
  count: number;
}

/**
 * STEP 3: Extend Component with Props and State types
 * Component<CounterProps, CounterState>
 */
class Counter extends Component<CounterProps, CounterState> {
  /**
   * STEP 4: Initialize state with correct typing
   */
  state: CounterState = {
    count: 0,
  };

  /**
   * STEP 5: Method to increment count
   * Arrow function ensures correct `this` binding
   */
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  /**
   * STEP 6: Render method
   * JSX remains the same as in JavaScript
   */
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

// Export the component
export default Counter;

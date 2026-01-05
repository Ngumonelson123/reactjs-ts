// Import React to use JSX
import React from "react";

/**
 * STEP 1: Define a type/interface for props
 * This ensures the component always receives a `name` of type string
 */
interface GreetingProps {
  name: string;
}

/**
 * STEP 2: Convert the functional component to TypeScript
 * React.FC<GreetingProps> tells TypeScript:
 * - This is a React functional component
 * - It expects props matching GreetingProps
 */
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

// Export the component
export default Greeting;

// function App() {
//   return (
//     <>
//       <h1>Whats React</h1>
//       <p>
//         React is a free and open-source JavaScript library for building user
//         interfaces, primarily for web and mobile applications.
//       </p>
//       <ul>
//         <li>Component Based</li>
//         <li>Virtual DOM</li>
//         <li>JSX</li>
//         <li>Declarative UI</li>
//         <li>Unidirectional Data Flow</li>
//       </ul>
//     </>
//   );
// }

/**Using ARROW FUNCTION */
const App = () => (
  <>
    <h1>Whats React</h1>
    <p>
      React is a free and open-source JavaScript library for building user
      interfaces, primarily for web and mobile applications.
    </p>
    <ul>
      <li>Component Based</li>
      <li>Virtual DOM</li>
      <li>JSX</li>
      <li>Declarative UI</li>
      <li>Unidirectional Data Flow</li>
    </ul>
  </>
);
//Using () to show its a JSX doc

ReactDOM.createRoot(document.getElementById("root")).render(<App />);

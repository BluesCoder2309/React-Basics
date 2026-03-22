/**REACT with JSX*/

const jsxHeading = (
  <>
    <h1 className="head">Hello from JSX!</h1>
    <p>This comes from React Fragment</p>
  </>
);

ReactDOM.createRoot(document.getElementById("root")).render(jsxHeading);

//This doesnt render to the screen though, because browser does not understand JSX, only understands JavaScript. So we need to convert the JSX to javascript for browser to understand it using a compiler called BABEL.

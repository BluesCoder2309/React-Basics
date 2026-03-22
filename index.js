/**JAVASCRIPT */
// const heading = document.createElement("h2");
//       heading.textContent = "Hello from JavaScript";
//       heading.className = "heading";

//       document.getElementById("root").append(heading);

/**REACT with JS*/

const reactHeading = React.createElement(
  "h1",
  { className: "head" },
  "Hello React",
);
//TO RENDER ON THE SCREEN
ReactDOM.createRoot(document.getElementById("root")).render(reactHeading);
console.log("React Element :", reactHeading);

const parent = React.createElement("div",{id : "parent"},[
    React.createElement("div",{id : "child "}, [
        React.createElement("h1", {},"its me"),
        React.createElement("h1",{},"its you")
    ]),
    React.createElement("div",{id : "child 2"}, [
        React.createElement("h1", {},"its me"),
        React.createElement("h1",{},"its you")
    ]),
]);
console.log(parent);//object
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
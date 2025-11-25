let colors = ["red", "green", "blue"];
let colorscolor = ["red", "green", 12];
// console.log(colors[0]);  // Output: red
// console.log(colors.length);  // Output: 3
// console.log(typeof colors);  // Output: object

// for (let i = 0; i < colors.length; i++) {
//   console.log(colors[i]);
// }

// colors.push("yellow");
// console.log(colors);  // Output: ["red", "green", "blue", "yellow"]


for (let i of colors) {
  console.log(i);
}

// Arrow function (ES 6)

const message = (username, age) => {
  return `${username} is ${age} years old.`;
};

// const message2 = (username, age) => {
//   return `${username} is ${age} years old.`;
// };

// A defaut export
export default message;

//export default message2; //Error: A module cannot have multiple default exports.

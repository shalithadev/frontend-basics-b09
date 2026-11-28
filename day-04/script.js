function greeting(name, time) {
  // return "Hello!" + name;

  if (time === "morning") {
    return `Good ${time}! ${name}`;
  }
  // Method 02: Template literals
  return `Hello! ${name}`;
}

// console.log(greeting("Rahuman"));
// console.log(greeting("Rahuman", "morning"));

// 1. JavaScript Promises

// let executeOperation = new Promise((resolve, reject) => {
//   let success = false; // Simulate success or failure
//   if (success) {
//     // Simulate a random delay of 3 seconds
//     setTimeout(() => resolve("Operation was successful!"), 3000);
//   } else {
//     setTimeout(() => reject("Operation failed."), 3000);
//   }
// });

// console.log("Initial State::", executeOperation);

// Handle the Promise
// executeOperation
//   .then((message) => {
//     // Fullfilled status
//     // console.log(executeOperation);
//     // console.log("Fullfilled Response::", message); // "Operation was successful!"
//   })
//   .catch((error) => {
//     // Reject status
//     // console.log(executeOperation);
//     // console.error("Rejected Response::", error); // "Operation failed."
//   });

// 2. Async & Await
async function runApp() {
  try {
    console.log("Initial state", executeOperation);
    const message = await executeOperation;
    console.log("Fullfilled Response::", message);
  } catch (error) {
    console.error("Rejected Response::", error);
  }
}

// runApp();

// ES05: Javascript Function
async function initializeApp() {
  try {
    // const message = await myPromise;
    // console.log("Message : ", message);

    // Fetch user data from a API
    let userResponse = await fetch(
      "https://jsonplaceholder.typicode.com/users/1",
    );
    let user = await userResponse.json();

    if (user?.id) {
      console.log("(1) User : ", user);

      const postsResponse = await fetch(
        `https://jsonplaceholder.typicode.com/posts?userId=${user.id}`,
      );
      const posts = await postsResponse.json();

      console.log("(2) Posts : ", posts);
    }
  } catch (error) {
    console.error("Error fetching data", error);
  }
}

// initializeApp();

// 3. JavaScript Callbacks

function fetchData(callback) {
  setTimeout(() => {
    let person = { name: "John", age: 30 };
    callback(person);
  }, 1000); // Simulate a network request with a 1-second delay
}

// Define a callback function (data processing function)
function handleData(data) {
  console.log("Data received:", data);
}

fetchData(handleData);

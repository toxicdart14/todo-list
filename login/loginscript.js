const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const loginBtn = document.querySelector("#loginForm button");
const signupBtn = document.querySelector("#signupForm button");

// Switch to login
loginTab.addEventListener("click", () => {
  loginTab.classList.add("active");
  signupTab.classList.remove("active");
  loginForm.classList.add("active");
  signupForm.classList.remove("active");
});

// Switch to signup
signupTab.addEventListener("click", () => {
  signupTab.classList.add("active");
  loginTab.classList.remove("active");
  signupForm.classList.add("active");
  loginForm.classList.remove("active");
});


// Redirect to homepage on login
loginBtn.addEventListener("click", () => {
  window.location.href = "../homepage/home.html";
});

// Redirect to homepage on signup
signupBtn.addEventListener("click", () => {
  window.location.href = "../homepage/home.html";
});

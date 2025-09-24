// ========== DARK MODE TOGGLE ==========
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  themeToggle.textContent = 
    document.body.classList.contains("dark-mode") ? "☀ Light Mode" : "🌙 Dark Mode";
});

// ========== FAQ ACCORDION ==========
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(button => {
  button.addEventListener("click", () => {
    const answer = button.nextElementSibling;

    // toggle display
    if (answer.style.display === "block") {
      answer.style.display = "none";
    } else {
      answer.style.display = "block";
    }
  });
});

// ========== FORM VALIDATION ==========
const form = document.getElementById("registrationForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop normal form submission

  // get input values
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // simple validation rules
  if (name === "") {
    formMessage.textContent = "❌ Name is required!";
    formMessage.style.color = "red";
    return;
  }

  if (!validateEmail(email)) {
    formMessage.textContent = "❌ Please enter a valid email!";
    formMessage.style.color = "red";
    return;
  }

  if (password.length < 6) {
    formMessage.textContent = "❌ Password must be at least 6 characters!";
    formMessage.style.color = "red";
    return;
  }

  // if all checks pass
  formMessage.textContent = "✅ Registration successful!";
  formMessage.style.color = "green";

  // clear form
  form.reset();
});

// email validation function
function validateEmail(email) {
  // very basic regex for email
  const re = /\S+@\S+\.\S+/;
  return re.test(email);
}
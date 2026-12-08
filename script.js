const features = {
  faculty: ["Check faculty availability", "Find out when a professor is available before reaching out."],
  topics: ["Browse class topics", "Find the topic you’re working through before asking for help."],
  questions: ["Send a question", "Send a doubt request when you need help with a class topic."]
};
const buttons = document.querySelectorAll("[data-feature]");
const screenTitle = document.querySelector(".screen strong");
const screenBody = document.querySelector(".screen span");
for (const button of buttons) {
  button.addEventListener("click", () => {
    for (const option of buttons) {
      option.setAttribute("aria-pressed", String(option === button));
    }
    const [title, description] = features[button.dataset.feature];
    screenTitle.textContent = title;
    screenBody.textContent = description;
  });
}

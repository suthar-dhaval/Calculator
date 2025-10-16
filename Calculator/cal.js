document.addEventListener("DOMContentLoaded", function () {
  var display = document.getElementById("display");
  display.addEventListener("input", function (e) {
    this.value = this.value.replace(/[^0-9+\-*/.]/g, "");
  });
});

document
  .getElementById("display")
  .addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      try {
        form1.answer.value = eval(form1.answer.value);
      } catch (e) {
        form1.answer.value = "Error";
      }
    }
  });
document
  .getElementById("display")
  .addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      event.preventDefault();
      try {
        form1.answer.value = " ";
      } catch (e) {
        form1.answer.value = "Error";
      }
    }
  });

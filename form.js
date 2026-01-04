const scriptURL = "https://script.google.com/macros/s/AKfycbwxuTUVQDWsN8z50oqOvUEDNQXvBBK-sPVnsDo45yVhF5w3YG7xLBoxZ8BKghZJ7ngC/exec";

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("admissionForm");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    fetch(scriptURL, {
      method: "POST",
      body: new FormData(form)
    })
    .then(res => res.text())
    .then(txt => {
      if (txt.trim() === "SUCCESS") {
        alert("✅ ফরম সফলভাবে জমা হয়েছে");
        form.reset();
      } else {
        alert("❌ ফরম জমা হয়নি");
      }
    })
    .catch(() => {
      alert("❌ সার্ভার ত্রুটি");
    });
  });
});
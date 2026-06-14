function openBook() {
  // Animate cover opening
  const cover = document.getElementById("cover");
  cover.style.transform = "rotateY(-90deg)";
  setTimeout(() => {
    cover.classList.add("hidden");
    document.getElementById("passwordPage").classList.remove("hidden");
  }, 1000); // after animation
}

function checkPassword() {
  const input = document.getElementById("passwordInput").value;
  const correctPassword = "JoashManicum";

  if (input === correctPassword) {
    document.getElementById("passwordPage").classList.add("hidden");
    document.getElementById("flipbook").classList.remove("hidden");

    // Initialize Turn.js flipbook
    $("#flipbook").turn({
      width: 800,
      height: 500,
      autoCenter: true
    });
  } else {
    alert("Incorrect password, try again!");
  }
}


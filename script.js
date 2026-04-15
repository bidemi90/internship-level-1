//   index page script
  let nav_aside = document.getElementById("nav_aside");
  document
    .getElementById("get_started_button")
    .addEventListener("click", function () {
      nav_aside.style.display =
        nav_aside.style.display === "flex" ? "none" : "flex";
    });


    // Insights page script
     document.getElementById("insights_section1_h1").addEventListener("click", function() {
    alert("You clicked the headline!");
  });
  let insights_section1_h1 = document.getElementById("insights_section1_h1");
  let insights_section1_h1_texts_group=[
    "The Sovereignty of Patience: Navigating Volatility in Private Equity",
    "The Logic of Growth: Scaling Wealth Through Precision.",
    "Tactical Foresight: Anticipating Shifts in Global Equity.",
    "Absolute Security: Protecting Capital in a Digital Age."
  ];
  let currentTextIndex = 0;
  setInterval(() => {
    currentTextIndex = (currentTextIndex + 1) % insights_section1_h1_texts_group.length;
    insights_section1_h1.textContent = insights_section1_h1_texts_group[currentTextIndex];

  }, 1000);
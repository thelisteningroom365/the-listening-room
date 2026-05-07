// =========================
// script.js
// =========================

// QUOTES

const quotes = [
    "You don’t have to carry everything alone.",
    "Healing begins when someone truly listens.",
    "Your feelings are valid here.",
    "Sometimes being heard is more important than being advised.",
    "A calm conversation can heal more than silence.",
    "Even the strongest people need someone to listen.",
    "This is your safe space to speak freely."
  ];
  
  const quoteText = document.getElementById("quote-text");
  
  let quoteIndex = 0;
  
  function changeQuote(){
  
    quoteText.style.opacity = 0;
  
    setTimeout(()=>{
  
      quoteText.textContent = quotes[quoteIndex];
  
      quoteText.style.opacity = 1;
  
      quoteIndex++;
  
      if(quoteIndex >= quotes.length){
        quoteIndex = 0;
      }
  
    },500);
  
  }
  
  changeQuote();
  
  setInterval(changeQuote,4000);
  
  
  // REVEAL ANIMATION
  
  const reveals = document.querySelectorAll(".reveal");
  
  function revealOnScroll(){
  
    const windowHeight = window.innerHeight;
  
    reveals.forEach((element)=>{
  
      const revealTop = element.getBoundingClientRect().top;
  
      const revealPoint = 100;
  
      if(revealTop < windowHeight - revealPoint){
        element.classList.add("active");
      }
  
    });
  
  }
  
  window.addEventListener("scroll",revealOnScroll);
  
  revealOnScroll();
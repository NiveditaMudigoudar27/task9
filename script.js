const quoteText = document.getElementById("quote");
const authorText = document.getElementById("author");
const btn = document.getElementById("btn");

const API_KEY = "DhbAVmyQno6EB2nHMEB7xgxpcr0HxdnI063VLK3Y";

async function getQuote() {
  quoteText.textContent = "Loading...";
  authorText.textContent = "";

  try {
    const response = await fetch(
      "https://api.api-ninjas.com/v1/quotes",
      {
        headers: {
  "X-Api-Key": API_KEY
}

        
      }
    );

    const data = await response.json();

    quoteText.textContent = `"${data[0].quote}"`;
    authorText.textContent = `— ${data[0].author}`;
  } catch (error) {
    quoteText.textContent = "Error fetching quote 😢";
  }
}

btn.addEventListener("click", getQuote);

// Load first quote
getQuote();

const reviewContainer = document.getElementById("reviews");
const statusMessage = document.getElementById("status");

const offlineReview = {
    name: "Saved customer review",
    body: "The API is unavailable, so this saved review keeps the page useful while offline."
};

function createReviewCard(review) {
    const card = document.createElement("article");
    card.className = "review";

    const stars = document.createElement("div");
    stars.className = "stars";
    stars.textContent = "★★★★★";

    const title = document.createElement("h2");
    title.textContent = review.name;

    const copy = document.createElement("p");
    copy.textContent = review.body;

    card.append(stars, title, copy);
    return card;
}

async function loadReviews() {
    statusMessage.textContent = "Fetching and parsing JSON data...";
    reviewContainer.replaceChildren();

    try {
        const start = Math.floor(Math.random() * 80);
        const response = await fetch(`https://jsonplaceholder.typicode.com/comments?_start=${start}&_limit=5`);
        if (!response.ok) throw new Error("API request failed");
        const reviews = await response.json();
        reviewContainer.replaceChildren(...reviews.map(createReviewCard));
        statusMessage.textContent = "API data loaded and added to the DOM successfully.";
    } catch (error) {
        reviewContainer.append(createReviewCard(offlineReview));
        statusMessage.textContent = "Offline fallback displayed because the API could not be reached.";
    }
}

document.getElementById("reload").addEventListener("click", loadReviews);
loadReviews();


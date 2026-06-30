const courses = {
    espresso: {
        title: "Espresso Foundations",
        description: "A practical introduction to dialing in espresso and understanding the variables behind a balanced, repeatable shot.",
        duration: "3 hours",
        level: "Beginner",
        price: "₹2,499",
        lessons: ["Set grind size and dose", "Read extraction time and flow", "Taste sour, sweet, and bitter balance", "Build a repeatable home recipe"]
    },
    latte: {
        title: "Latte Art Essentials",
        description: "Build reliable milk texture and hand control before progressing through three classic latte-art patterns.",
        duration: "4 hours",
        level: "Intermediate",
        price: "₹2,999",
        lessons: ["Choose and position the right pitcher", "Create glossy microfoam", "Control height, flow, and placement", "Pour hearts, tulips, and rosettas"]
    },
    brew: {
        title: "The Slow Brew Lab",
        description: "Explore the science of manual brewing and learn how water, grind, ratio, and time shape flavor in the cup.",
        duration: "2.5 hours",
        level: "Beginner",
        price: "₹1,999",
        lessons: ["Select beans for filter brewing", "Match grind size to brew time", "Master bloom and pouring patterns", "Create and adjust your own recipe"]
    }
};

const siteHeader = document.getElementById("siteHeader");
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
const themeButton = document.getElementById("themeButton");
const backToTop = document.getElementById("backToTop");
const toast = document.getElementById("toast");
const courseModal = document.getElementById("courseModal");
const previewModal = document.getElementById("previewModal");
const courseSelect = document.getElementById("course");
let activeCourse = "";
let toastTimer;

document.getElementById("currentYear").textContent = new Date().getFullYear();

function showToast(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("visible");
    toastTimer = setTimeout(() => toast.classList.remove("visible"), 3200);
}

function closeNavigation() {
    siteHeader.classList.remove("menu-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
}

navToggle.addEventListener("click", () => {
    const isOpen = siteHeader.classList.toggle("menu-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

navMenu.querySelectorAll("a").forEach(link => link.addEventListener("click", closeNavigation));

function handleScroll() {
    siteHeader.classList.toggle("scrolled", window.scrollY > 20);
    backToTop.classList.toggle("visible", window.scrollY > 600);
}

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const themes = ["espresso", "sage", "clay"];
let themeIndex = Math.max(0, themes.indexOf(localStorage.getItem("brewHavenTheme") || "espresso"));
document.documentElement.dataset.theme = themes[themeIndex];

themeButton.addEventListener("click", () => {
    themeIndex = (themeIndex + 1) % themes.length;
    const theme = themes[themeIndex];
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("brewHavenTheme", theme);
    showToast(`${theme.charAt(0).toUpperCase() + theme.slice(1)} theme applied`);
});

document.querySelectorAll(".filter-button").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".filter-button").forEach(item => {
            item.classList.remove("active");
            item.setAttribute("aria-pressed", "false");
        });
        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");
        const filter = button.dataset.filter;
        document.querySelectorAll(".course-card").forEach(card => {
            card.classList.toggle("hidden", filter !== "all" && card.dataset.level !== filter);
        });
    });
});

function openCourse(courseKey) {
    const course = courses[courseKey];
    if (!course) return;
    activeCourse = courseKey;
    document.getElementById("modalTitle").textContent = course.title;
    document.getElementById("modalDescription").textContent = course.description;
    document.getElementById("modalFacts").innerHTML = `
        <div><strong>${course.duration}</strong><small>Duration</small></div>
        <div><strong>${course.level}</strong><small>Level</small></div>
        <div><strong>${course.price}</strong><small>Per person</small></div>`;
    const lessonList = document.getElementById("modalLessons");
    lessonList.replaceChildren(...course.lessons.map(lesson => {
        const item = document.createElement("li");
        item.textContent = lesson;
        return item;
    }));
    courseModal.showModal();
    document.body.classList.add("modal-open");
}

document.querySelectorAll(".course-details").forEach(button => button.addEventListener("click", () => openCourse(button.dataset.course)));
document.querySelector("[data-close-modal]").addEventListener("click", () => courseModal.close());
courseModal.addEventListener("close", () => document.body.classList.remove("modal-open"));
courseModal.addEventListener("click", event => {
    if (event.target === courseModal) courseModal.close();
});

function selectCourse(courseName) {
    courseSelect.value = courseName;
    document.getElementById("enroll").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("name").focus({ preventScroll: true }), 650);
}

document.getElementById("modalEnroll").addEventListener("click", () => {
    const course = courses[activeCourse];
    courseModal.close();
    if (course) selectCourse(course.title);
});

document.querySelectorAll(".course-enroll").forEach(button => button.addEventListener("click", () => selectCourse(button.dataset.course)));

function openPreview() {
    previewModal.showModal();
    document.body.classList.add("modal-open");
}

document.getElementById("previewButton").addEventListener("click", openPreview);
document.getElementById("experiencePreview").addEventListener("click", openPreview);
document.querySelector("[data-close-preview]").addEventListener("click", () => previewModal.close());
previewModal.addEventListener("close", () => document.body.classList.remove("modal-open"));
previewModal.addEventListener("click", event => {
    if (event.target === previewModal) previewModal.close();
});
document.querySelector(".preview-enroll").addEventListener("click", () => {
    previewModal.close();
    document.getElementById("masterclasses").scrollIntoView({ behavior: "smooth" });
});

const fallbackReviews = [
    { name: "Priya Menon", body: "A thoughtful, practical class. I understood extraction for the first time and now know exactly how to improve each shot." },
    { name: "Dev Shah", body: "The instructor gave every learner real attention. The exercises were clear, relaxed, and immediately useful at home." },
    { name: "Sana Iqbal", body: "Beautiful studio and a genuinely warm learning experience. The slow brew guide has become part of my morning routine." }
];

function reviewCard(review, index) {
    const article = document.createElement("article");
    article.className = "review-card visible";
    const initials = review.name.split(/\s+/).slice(0, 2).map(word => word[0]).join("").toUpperCase();
    const titles = ["Espresso Foundations", "Latte Art Essentials", "The Slow Brew Lab"];

    const top = document.createElement("div");
    top.className = "review-top";
    top.innerHTML = '<span class="stars">★★★★★</span><span class="quote-mark">“</span>';
    const quote = document.createElement("blockquote");
    quote.textContent = review.body;
    const reviewer = document.createElement("div");
    reviewer.className = "reviewer";
    const avatar = document.createElement("span");
    avatar.textContent = initials;
    const details = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = review.name;
    const course = document.createElement("small");
    course.textContent = titles[index % titles.length];
    details.append(name, course);
    reviewer.append(avatar, details);
    article.append(top, quote, reviewer);
    return article;
}

document.getElementById("loadReviews").addEventListener("click", async event => {
    const button = event.currentTarget;
    const grid = document.getElementById("reviewGrid");
    button.disabled = true;
    button.firstChild.textContent = "Loading reviews ";
    grid.classList.add("loading");
    try {
        const offset = Math.floor(Math.random() * 80) + 1;
        const response = await fetch(`https://jsonplaceholder.typicode.com/comments?_start=${offset}&_limit=3`);
        if (!response.ok) throw new Error("Review service unavailable");
        const data = await response.json();
        grid.replaceChildren(...data.map(reviewCard));
        showToast("Fresh learner stories loaded");
    } catch (error) {
        grid.replaceChildren(...fallbackReviews.map(reviewCard));
        showToast("Showing saved reviews — you may be offline");
    } finally {
        grid.classList.remove("loading");
        button.disabled = false;
        button.firstChild.textContent = "Load fresh reviews ";
    }
});

const enrollmentForm = document.getElementById("enrollmentForm");
enrollmentForm.addEventListener("submit", event => {
    event.preventDefault();
    const fields = [...enrollmentForm.querySelectorAll("input[required], select[required]")];
    fields.forEach(field => field.classList.toggle("invalid", !field.checkValidity()));
    const firstInvalid = fields.find(field => !field.checkValidity());
    const message = document.getElementById("formMessage");
    if (firstInvalid) {
        message.textContent = "Please complete all required fields with valid details.";
        firstInvalid.focus();
        return;
    }
    const learnerName = document.getElementById("name").value.trim();
    const selectedCourse = courseSelect.value;
    message.textContent = `Thanks, ${learnerName}! Your request for ${selectedCourse} has been received.`;
    showToast("Seat request sent successfully");
    enrollmentForm.reset();
    fields.forEach(field => field.classList.remove("invalid"));
});

enrollmentForm.addEventListener("input", event => {
    if (event.target.matches("input, select")) event.target.classList.remove("invalid");
});

document.getElementById("newsletterForm").addEventListener("submit", event => {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) {
        event.currentTarget.reportValidity();
        return;
    }
    event.currentTarget.reset();
    showToast("You’re on the brew-notes list");
});

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

const sections = [...document.querySelectorAll("main section[id]")];
const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        document.querySelectorAll(".nav-link").forEach(link => {
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
    });
}, { rootMargin: "-35% 0px -55%", threshold: 0 });
sections.forEach(section => sectionObserver.observe(section));

window.addEventListener("keydown", event => {
    if (event.key === "Escape") closeNavigation();
});

const articlesData = {
  1: {
    image: "img/articles-1.png",
    avatar: "img/avatar-6.png",
    author: "Jenny Wilson",
    title: "The things we need to check when we want to buy a house",
    description:
      "Want to buy a house but are unsure about what we should know, here I will try to explain what we should know and check when we want to buy a house",
    readTime: "4 min read | 25 Apr 2021",
  },
  2: {
    image: "img/articles-2.png",
    avatar: "img/avatar-1.png",
    author: "Courtney Henry",
    title: "7 Ways to distinguish the quality of the house we want to buy",
    description:
      "Want to buy a house but are unsure about what we should know, here I will try to explain what we should know and check when we want to buy a house",
    readTime: "6 min read | 24 Apr 2021",
  },
  3: {
    image: "img/articles-3.png",
    avatar: "img/avatar-20.png",
    author: "Darlene Roberts",
    title: "The best ways to know the quality of the house we want to buy",
    description:
      "Want to buy a house but are unsure about what we should know, here I will try to explain what we should know and check when we want to buy a house",
    readTime: "2 min read | 24 Apr 2021",
  },
  4: {
    image: "img/about-us-house1.png",
    avatar: "img/avatar-10.png",
    author: "Lupu Andra",
    title: "The best ways to know the quality of the house we want to buy",
    description:
      "Want to buy a house but are unsure about what we should know, here I will try to explain what we should know and check when we want to buy a house",
    readTime: "10 min read | 24 Apr 2025",
  },
  5: {
    image: "img/about-us-house2.png",
    avatar: "img/avatar-17.png",
    author: "Marian Flamaneazu",
    title: "The best ways to know the quality of the house we want to buy",
    description:
      "Want to buy a house but are unsure about what we should know, here I will try to explain what we should know and check when we want to buy a house",
    readTime: "7 min read | 25 Apr 2025",
  },
  6: {
    image: "img/about-us-house3.png",
    avatar: "img/avatar-11.png",
    author: "Vlad Spiridon",
    title: "The best ways to know the quality of the house we want to buy",
    description:
      "Want to buy a house but are unsure about what we should know, here I will try to explain what we should know and check when we want to buy a house",
    readTime: "4 min read | 23 Apr 2025",
  },
  default: {
    image: "img/articles-4.png",
    avatar: "img/avatar-14.png",
    author: "Cameron Williamson",
    title: "12 Things To Know Before Buying A House",
    description:
      "Want to buy a house but are unsure about what we should know, here I will try to explain what we should know and check when we want to buy a house",
    readTime: "8 min read | 25 Apr 2021",
  },
};

const slider = function () {
  const slidesContainer = document.querySelector(".about__cards");
  const slides = document.querySelectorAll(".about__cards > div");

  const dotContainer = document.querySelector(".dots");

  let curSlide = 1;
  const maxSlide = slides.length;
  console.log(maxSlide);
  const createDots = function () {
    slides.forEach(function (_, i) {
      dotContainer.insertAdjacentHTML(
        "beforeend",
        `<button class="dots__dot" data-slide="${i}"></button>`
      );
    });
  };

  const activateDot = function (slide) {
    document
      .querySelectorAll(".dots__dot")
      .forEach((dot) => dot.classList.remove("dots__dot--active"));

    document
      .querySelector(`.dots__dot[data-slide="${slide}"]`)
      .classList.add("dots__dot--active");
  };

  const goToSlide = function (slide) {
    const baseRemPx = 10;
    const slideWidthPx = 75 * baseRemPx;
    const gapPx = 5 * baseRemPx;
    const stepPx = slideWidthPx + gapPx;
    console.log(stepPx);
    let containerOffsetPx = 0;

    if (slide === 0) {
      containerOffsetPx = stepPx;
    } else if (slide === 1) {
      containerOffsetPx = 0;
    } else if (slide === 2) {
      containerOffsetPx = -stepPx;
    }
    slidesContainer.style.transform = `translateX(${containerOffsetPx}px)`;
  };

  const init = function () {
    goToSlide(1);
    createDots();

    activateDot(1);
  };
  init();

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") prevSlide();
    e.key === "ArrowRight" && nextSlide();
  });

  dotContainer.addEventListener("click", function (e) {
    if (e.target.classList.contains("dots__dot")) {
      curSlide = Number(e.target.dataset.slide);
      goToSlide(curSlide);
      activateDot(curSlide);
    }
  });
};

slider();

function updateMainArticle(articleId) {
  const article = articlesData[articleId];

  document.getElementById("mainArticleImage").src = article.image;
  document.getElementById("mainArticleAvatar").src = article.avatar;
  document.getElementById("mainArticleAuthor").textContent = article.author;
  document.getElementById("mainArticleTitle").textContent = article.title;
  document.getElementById("mainArticleDescription").textContent =
    article.description;
  document.getElementById("mainArticleReadTime").textContent = article.readTime;

  const articleItems = document.querySelectorAll(".find-art-container");

  articleItems.forEach((item) => {
    item.addEventListener("click", () => {
      const articleId = item.dataset.articleId;
      updateMainArticle(articleId);
    });
  });
}

updateMainArticle("default");

const orderedArticleIds = ["1", "2", "3", "4", "5", "6"];
let articlesCurrentlyDisplayed = 3;
const articlesToLoadPerClick = 3;

function createArticle(articleId) {
  console.log(articleId);
  const article = articlesData[articleId];
  const articleListContainer = document.querySelector(".find__articles--list");

  const picturesDiv = document.querySelector(".pictures");

  const pictureImg = document.createElement("img");
  pictureImg.classList.add("pictures__picture");
  pictureImg.src = article.image;

  picturesDiv.appendChild(pictureImg);

  const pictureDetailsDiv = document.querySelector(".picture-details");

  const findArtContainer = document.createElement("div");
  findArtContainer.classList.add("find-art-container");

  const manDetailDiv = document.createElement("div");
  manDetailDiv.classList.add("man-detail");

  const avatarImg = document.createElement("img");
  avatarImg.src = article.avatar;
  avatarImg.classList.add("man-detail__photo");
  const manDetailTextDiv = document.createElement("div");
  manDetailTextDiv.classList.add("man-detail__text");
  const authorP = document.createElement("p");
  authorP.classList.add("man-detail__name");

  authorP.textContent = article.author;
  manDetailTextDiv.appendChild(authorP);
  manDetailDiv.appendChild(avatarImg);
  manDetailDiv.appendChild(manDetailTextDiv);
  findArtContainer.appendChild(manDetailDiv);

  const heading5Div = document.createElement("div");
  heading5Div.classList.add("heading-5", "mb-sm-top");
  heading5Div.textContent = article.title;
  findArtContainer.appendChild(heading5Div);

  const timeDiv = document.createElement("div");
  timeDiv.classList.add("time");
  const timeImg = document.createElement("img");
  timeImg.src = "img/time.svg";
  const smTextSpan = document.createElement("span");
  smTextSpan.classList.add("sm-text");
  smTextSpan.textContent = article.readTime;
  timeDiv.appendChild(timeImg);
  timeDiv.appendChild(smTextSpan);
  findArtContainer.appendChild(timeDiv);
  findArtContainer.dataset.articleId = Number(articleId);
  pictureDetailsDiv.appendChild(findArtContainer);
  articleListContainer.appendChild(pictureDetailsDiv);
}

document.getElementById("more-articles").addEventListener("click", function () {
  const startIndex = articlesCurrentlyDisplayed;
  const endIndex = Math.min(
    articlesCurrentlyDisplayed + articlesToLoadPerClick,
    orderedArticleIds.length
  );
  const articleListContainer = document.getElementById("find__articles--list");

  for (let i = startIndex; i < endIndex; i++) {
    const articleId = orderedArticleIds[i];
    const articleElement = createArticle(articleId);
    if (articleElement) {
      articleListContainer.appendChild(articleElement);
    }
  }

  articlesCurrentlyDisplayed = endIndex;
});
function updateCounter(counter, textare, maxLength) {
  const currentLength = textare.value.length;
  counter.textContent = `${currentLength}/${maxLength}`;

  if (currentLength > maxLength) {
    counter.style.color = "red";
  }
}
document.addEventListener("DOMContentLoaded", function () {
  const textare = document.querySelector(".textarea");
  const counter = document.querySelector(".container-counter__counter");
  const maxLength = 500;
  console.log(textare);
  console.log(counter);
  if (textare && counter) {
    updateCounter(counter, textare, maxLength);
    textare.addEventListener("input", function () {
      updateCounter(counter, textare, maxLength);
    });
  }
});

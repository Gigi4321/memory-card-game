let container = document.getElementById("imageContainer");
let restartBtn = document.getElementById("restartBtn");

let locked = false;
let first = null;
let second = null;

const baseCards = [];
for (let i = 0; i < 8; i++) {
  baseCards.push({
    image: `images/image${i + 1}.png`,
  });
}

function initGame() {
  // Reset everything
  container.innerHTML = "";
  first = null;
  second = null;
  locked = false;

  let allCards = [...baseCards, ...baseCards];
  allCards = shuffle(allCards);

  allCards.forEach((el) => {
    container.innerHTML += `
      <div class="card-holder" >
        <div class="card relative h-25 w-25 rounded-3xl flex justify-center items-center">
          <div class="layer w-full h-full absolute inset-0">
            <span class="w-[40px] h-[40px] bg-[#E5BDC1] flex justify-center items-center text-[#D37A92] rounded-[50%]">
              <i class="fa-solid fa-question"></i>
            </span>
          </div>
          <div class="absolute inset-0 img-holder flex justify-center items-center w-full h-full">
            <img src="${el.image}" class="w-[60px]" />
          </div>
        </div>
      </div>
    `;
  });

  let allCardsHtml = Array.from(document.querySelectorAll(".card-holder"));
  allCardsHtml.forEach((card) => {
    card.addEventListener("click", (e) => {
      let cardElement = card.children[0];
      if (locked || cardElement.classList.contains("rotate-y-180")) return;

      cardElement.classList.add("rotate-y-180");

      if (!first) {
        first = cardElement;
      } else {
        second = cardElement;
        locked = true;

        let firstImg = first.querySelector("img").src;
        let secondImg = second.querySelector("img").src;

        if (firstImg === secondImg) {
          first = null;
          second = null;
          locked = false;
        } else {
          setTimeout(() => {
            first.classList.remove("rotate-y-180");
            second.classList.remove("rotate-y-180");
            first = null;
            second = null;
            locked = false;
          }, 1000);
        }
      }
    });
  });
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Add event listener to the button
restartBtn.addEventListener("click", initGame);

// Start the game initially
initGame();

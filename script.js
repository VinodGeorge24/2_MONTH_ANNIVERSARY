const app = document.querySelector("#galleryApp");
const music = document.querySelector("#backgroundMusic");
const musicToggle = document.querySelector("#musicToggle");

// Replace this with your own legally usable audio file path if desired.
const musicPath = "assets/audio/background-music.wav";
const stages = ["photo", "whatHappened", "whatINoticed", "whatIFelt"];

const galleryCopy = {
  // Replace these strings to customize the opening and closing messages.
  title: "A Gallery of Us",
  subtitle: "A quiet walk through some of my favorite memories with you.",
  entranceTitle: "The Private Wing",
  entranceText:
    "Heheheheh WELCOMEEE!!! I wanted to make a gallery like experience so, in a different way, you can walk into my thoughts and see how I felt through some of our key memories and moments. I hope you enjoy :)",
  closingTitle: "The Last Room",
  closingMessage:
    "My love, thank you so much. For being you, the fact I am able to walk with you daily, text you, make plans to see you. When I hear your plans, it delights me to know that you're happy. When you're with your family, it makes me smile to know you're in your element and safe space. I think about you in so many ways. You really power my days, and I really really want to ensure you realize your worth and value. It never is what you do my queen, it is who you are. And that could be a whole book :). Now, if you could return back to your letter <3, or you can stay and click the button and go through it again. I LOVEEEEEE YOUUUUUUSSSS <3 <3 <3",
};

/*
  Edit memories here.

  To add, remove, or reorder memories, change only this array.
  Keep each object shaped like this:

  {
    image: "assets/images/memory-1.jpg",
    alt: "Accessible description of the photo",
    date: "Memory 1",
    title: "Museum-style title",
    whatHappened: "What happened in this photo.",
    whatINoticed: "What I noticed about her.",
    whatIFelt: "What that moment made me feel."
  }

  Helper prompt for each photo:
  - Where were we?
  - What was happening in this moment?
  - What small detail do I remember?
  - What did I notice about her face, smile, laugh, outfit, energy, or presence?
  - What did I feel in that moment?
  - Why does this image matter to me now?
*/
const memories = [
  {
    image: "assets/images/memory-1.jpg",
    alt: "A group gathered around a table during a warm game night.",
    date: "Memory 1",
    title: "The Room Felt Full",
    whatHappened:
      "The first time I met your family! We played piles for the first time, I met some of your friends and met your family for the first time as well! We talked while making charcuterie with everyone, we laughed, it was so much fun. One thing I remember as well was when we were talking about anime, I got to see you interact with people in a comfortable way. It made sense, we only just began seeing each other and were unraveling layers of ourselves, but to me, it made me even more hooked to you. You were loud in a funny way, you were laughing and joking and I knew it was something I wanted to adore and wanted to explore.",
    whatINoticed:
      "One thing I remember was when we were talking about anime, I got to see you interact with people in a comfortable way. It made sense, we only just began seeing each other and were unraveling layers of ourselves, but to me, it made me even more hooked to you. You were loud in a funny way, you were laughing and joking and I knew it was something I wanted to adore and wanted to explore. You were authentic and it made me want to gravitate towards you and what made you who you were.",
    whatIFelt:
      "At the time, I felt pretty fucking nervous! I think in person, I looked excited and did not want to give the vibe that I was nervous, but jeez was I!!! Meeting everyone was like a mental explosion, but it was all amazing! Everyone was so kind and welcoming and I just felt like I was in a dream. Looking back, I feel so grateful. It was the first chapter of the escapades of meeting and seeing your family and friends. If I said no when you asked me to go, out of fear or nerves, I would have missed such fun, and I would have missed a major chapter. I'm blessed my love.",
  },
  {
    image: "assets/images/memory-2.jpg",
    alt: "A couple smiling together at a bowling alley.",
    date: "Memory 2",
    title: "Between the Lanes",
    whatHappened:
      "Bowling for the first time together! I went there with my friends before, and the vibes were incredibly competitve, but with you it felt intimate, romantic and funny! We were making poses, joking and messing with each other. It had our spin. I remember just feeling like I wanted the night to last forever, one of the first of three million times I have felt like time",
    whatINoticed:
      "DEFINITELY the poses! I remember after every attempt, we'd give each other a high five and laugh. Those high fives transitioned into hugs. We were so in our element, and it was so much fun! I remember the lights, the music, the people, the atmosphere, and the feeling of being there with you.",
    whatIFelt:
      "It felt exciting! It was a new experience for us and we both were into it. We had competitive moments but I REMEMBER my rose shaded glasses working overtime. I looked at you every chance I could. Your outfit was cute, your smile just punctured my heart every time. I saw you for the first time in an athletic setting and that made me happy.",
  },
  {
    image: "assets/images/memory-3.jpg",
    alt: "A mirror selfie of a couple smiling together indoors.",
    date: "Memory 3",
    title: "In the Mirror",
    whatHappened:
      "EXPLORING RIDGEWOOD!!! We went to a cafe and chit chatted about everything and nothing. I remember the vibes, the music, the atmosphere, and the feeling of being there with you. Then we went to a small little arcade and played some games. It was so cute to see you reminisce and share memories of you and your family. That picture was a commemoration, and it was so fun finding the right poses.",
    whatINoticed:
      "Throughout the day and night, I remember staring at your smile specifically. I fell in love with it again. It made me want to make you laugh so I could see it again, and again, AND AGAIN. You were so happy and I just wanted to be there with you. After everything and we went to that view, I just appreciated our peace and noticed your hand. How soft and warm it can be (even tho your body highkey cold asf).",
    whatIFelt:
      "I felt like putting a pause on time. I wanted the world to stop and just be with you. I felt like we were in our own world. I felt so many feelings that day and I wanted to just explore it all, hold it closesly, and cherish it. The cafe made me feel like your best friend with our tea time and yap, the arcade made me feel like your boyfriend and that view made me feel like your person. Progressive, appreciative and I knew I was so in love.",
  },
  {
    image: "assets/images/memory-4.jpg",
    alt: "A smiling woman holding a green plush toy in a store.",
    date: "Memory 4",
    title: "Her Smile Found the Light",
    whatHappened:
      "Going to American Dream for the first time together! Walking around it was a bit overwhelming, but in the best way because it was an information overload. We laughed, we joked, we explored, we took pictures, we talked about everything and nothing. I remember the vibes, the music, the atmosphere, and the feeling of being there with you. We then went to build a bear and built our own stuffed animals. We were about to go on line and we were taking pictures of each other. After our 0.5's, I wanted to get a picture of you, and ***masterpiece***.",
    whatINoticed:
      "Throughout that day, I noticed your patience. Finding parking was a pain and you never made me feel rushed at all. You were understanding and supportive, and fucking attractive on top of it. Our stories and smiles filled those walks with a rosy aromatic, and I just wanted to make laps with you while also stopping and just taking your physical presence in. And of course! I noticed your smile. It was so beautiful, and I think specifically here, I just said to take a normal one, and you took a candid, authentic picture with your smile. No prep, no 'give me a second', just you as you were. To this day, I look at this picture at times when I am having a hard day or moment.",
    whatIFelt:
      "Either looking at this picture, thinking about it, or in the moment, it makes me feel giddy. It feels like the moment the lights dim in a theater and everything suddenly matters. The star of the show, captivating everyone in their seats. Can't get up, can't miss the action. It's exactly how I feel, I cannot ever look away.",
  },
  {
    image: "assets/images/memory-5.jpg",
    alt: "A cafe table with a book, iced coffee, and pastries.",
    date: "Memory 5",
    title: "A Quiet Table",
    whatHappened:
      "Our first reading day!!! We explored different cafes, tried different foods, and drove around each spot. In each one, we enjoyed each other, read the books, had our small intervals of conversations and intimacy.",
    whatINoticed:
      "Your excitement. It was the first time I really saw you in your element, and I remember when you came to my library for the first time, you were shocked, surprise and I saw that child-like excitement. It was so cute and I just wanted to be there with you. I wanted to just sit and spectate. I was so glad to be a part of that.",
    whatIFelt:
      "Peace, tranquility, and a sense of calm. It was a perfect day to just be with you and enjoy each other's company. I remember the day was rainy, and it was the perfect backdrop to cuddle up with you with a sweet treat and a great book. It was so intimate and fun because it was an activity where we learned to enjoy each other's company with silence. I just felt joy and gratitude, and refound some of my love for reading. Thank you for sparking that back in me.",
  },
  {
    image: "assets/images/memory-6.jpg",
    alt: "A couple smiling together at a graduation celebration.",
    date: "Memory 6",
    title: "A Day Worth Holding",
    whatHappened:
      "My graduation!!!! WHATTTTT! Man that day still does not feel real. We slept over at my house and got ready together. It was so cute to see you in that new dress, because you genuinely dropped my jaw. It was a reminder that my gilfriend is genuinely royalty. It made it so intimate being together through the morning into the afternoon and throughout the day. My parents weren't there, so more than you ever know, thank you baby. I never really spoke into this, but your presence and having you cheer me on... I'm crying now writing this. It means everything to me.",
    whatINoticed:
      "YOUUUU! Throughout the graduation, all my eyes could look for is you. This wasn't just my day, it was our day. Afterwords, we went to get pizza, see my friends and you met some others. I noticed how genuine and easy it was for you to mesh with the girls and I was so glad that confidence and beautiful energy was shared with my group. I'm so glad I got to flaunt my girlfriend.",
    whatIFelt:
      "It made me feel emotional, grateful, and proud. It was a moment where I felt like I had a partner in crime, and I was so glad to have you there with me. I just break down every time I think about it. It was one of the many instances you showed up, and it was one of the most important and greatest accomplishments of my life. I felt honored to have you. I wanted to run to a private room and shower you with kisses. I wanted you and want you now to take a second and remember how special and amazing you are. I am serious. Close your eyes. NOWWWWWW. Thank you ;)",
  },
  {
    image: "assets/images/memory-7.jpg",
    alt: "A couple standing by the water at night with a city skyline behind them.",
    date: "Memory 7",
    title: "City Lights, Quiet Us",
    whatHappened:
      "Crossover episode with the Ovalles Family!! It was the first time I went out with your family. The car ride, I remember sitting next to you, showing you TikTok's, sharing and laughing and just enjoying each other, while also enjoying time with your family. We got palletas, which were SO YUMMYYYY, and we took time to walk around and made it to this point. It was soooo beautiful and all I knew was that I wanted a picture to commemorate, to look back and enjoy and remember that time.",
    whatINoticed:
      "I rmemeber the romance in the air. As we walked around as a family, everyone was holding someone's hand. I looked at you many times, sometimes you were talking to someone else, maybe not noticing, but when you did and smiled at me, those butterflies fly around my chest. Really, them motherfuckers in there work ovrertime when you look at me. I smile like a kid, because I truly have the most lovely and kind girlfriend. The ambience was gorgeous, the air was a bit chilly but nice. The palletas WERE SO FUCKING GOOD THAT I NEED TO RESTATE IT! .",
    whatIFelt:
      "Gratitude, joy, belonging. I felt like I was part of your family and what y'all do together. I loved just peering into the conversations, the laughter and how you guys interacted with each other. As the months progress, I feel them accepting me more and more and I tell you, I have tears from before and them shits are going to start again. I just feel honored. Truly joyous. Marlene, you are my person. One of my life goals is to ensure you are happy, because that is how much I love you. I want to ensure that daily, if all else fails (which it won't because you have amazing people around you), you have me. You always will. I will and would do anything for you.",
  },
];

let currentScreen = "welcome";
let currentMemoryIndex = 0;
let currentStageIndex = 0;
let musicAvailable = true;

function render() {
  if (currentScreen === "welcome") {
    renderWelcome();
    return;
  }

  if (currentScreen === "entrance") {
    renderEntrance();
    return;
  }

  if (currentScreen === "closing") {
    renderClosing();
    return;
  }

  renderExhibit();
}

function renderWelcome() {
  app.innerHTML = `
    <section class="screen">
      <div class="welcome-card">
        <div class="museum-mark photo-mark">
          <img src="assets/images/gallery-logo.jpg" alt="A playful photo of us together" />
        </div>
        <p class="kicker">Private Exhibition</p>
        <h1>${galleryCopy.title}</h1>
        <p class="lead">${galleryCopy.subtitle}</p>
        <div class="button-row">
          <button class="primary-button" type="button" data-action="enter">Enter the Gallery</button>
        </div>
      </div>
    </section>
  `;
  resetViewportPosition();
}

function renderEntrance() {
  app.innerHTML = `
    <section class="screen">
      <div class="entrance">
        <div class="doorway">
          <p class="kicker">Entrance Hall</p>
          <h2>${galleryCopy.entranceTitle}</h2>
          <p class="lead">${galleryCopy.entranceText}</p>
          <div class="button-row">
            <button class="primary-button" type="button" data-action="begin">Begin the Walk</button>
          </div>
        </div>
      </div>
    </section>
  `;
  resetViewportPosition();
}

function renderExhibit() {
  const memory = memories[currentMemoryIndex];
  const stage = stages[currentStageIndex];
  const stageContent = getStageContent(memory, stage);
  const nextLabel = stage === "whatIFelt" ? "Next Memory" : "Continue";

  app.innerHTML = `
    <section class="screen exhibit-screen ${currentStageIndex > 0 ? "is-text-stage" : "is-photo-stage"}">
      <div class="exhibit">
        <div class="art-wall">
          <figure class="frame">
            <div class="photo-wrap" data-photo-wrap>
              <img src="${memory.image}" alt="${memory.alt}" data-photo />
              <div class="missing-image">This photograph is waiting to be placed in the frame.</div>
            </div>
          </figure>
          <figcaption class="art-label">
            <strong>${memory.title}</strong>
            <p>${memory.date}</p>
          </figcaption>
          <div class="progress" aria-label="Memory ${currentMemoryIndex + 1} of ${memories.length}">
            ${memories
              .map(
                (_, index) =>
                  `<span class="progress-dot ${index === currentMemoryIndex ? "is-active" : ""}"></span>`,
              )
              .join("")}
          </div>
        </div>
        <article class="reflection-panel">
          <p class="stage-count">${stageContent.count}</p>
          <h3 class="stage-title">${stageContent.title}</h3>
          <p class="stage-copy">${stageContent.copy}</p>
          <div class="button-row">
            <button class="primary-button" type="button" data-action="continue">${nextLabel}</button>
            <button class="secondary-button" type="button" data-action="back">Back</button>
          </div>
        </article>
      </div>
    </section>
  `;

  preparePhotoFrame();
  alignExhibitViewport();
}

function renderClosing() {
  app.innerHTML = `
    <section class="screen">
      <div class="closing-card">
        <div class="museum-mark" aria-hidden="true">U</div>
        <p class="kicker">Final Room</p>
        <h2>${galleryCopy.closingTitle}</h2>
        <p class="lead">${galleryCopy.closingMessage}</p>
        <div class="button-row">
          <button class="primary-button" type="button" data-action="restart">Walk Through Again</button>
        </div>
      </div>
    </section>
  `;
  resetViewportPosition();
}

function resetViewportPosition() {
  requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0 }));
}

function alignExhibitViewport() {
  requestAnimationFrame(() => {
    window.scrollTo({ top: 0, left: 0 });
  });
}

function getStageContent(memory, stage) {
  const memoryNumber = `${currentMemoryIndex + 1} / ${memories.length}`;

  if (stage === "photo") {
    return {
      count: `Exhibit ${memoryNumber}`,
      title: memory.title,
      copy: "Take a moment with this photograph before opening the memory behind it.",
    };
  }

  if (stage === "whatHappened") {
    return {
      count: `What happened | ${memoryNumber}`,
      title: "What happened",
      copy: memory.whatHappened,
    };
  }

  if (stage === "whatINoticed") {
    return {
      count: `What I noticed | ${memoryNumber}`,
      title: "What I noticed about her",
      copy: memory.whatINoticed,
    };
  }

  return {
    count: `What I felt | ${memoryNumber}`,
    title: "What that moment made me feel",
    copy: memory.whatIFelt,
  };
}

function preparePhotoFrame() {
  const image = app.querySelector("[data-photo]");
  const wrap = app.querySelector("[data-photo-wrap]");

  if (!image || !wrap) {
    return;
  }

  image.addEventListener("load", () => {
    wrap.classList.toggle("landscape", image.naturalWidth >= image.naturalHeight);
  });

  image.addEventListener("error", () => {
    wrap.classList.add("is-missing");
  });
}

function goForward() {
  if (currentStageIndex < stages.length - 1) {
    currentStageIndex += 1;
    render();
    return;
  }

  if (currentMemoryIndex < memories.length - 1) {
    currentMemoryIndex += 1;
    currentStageIndex = 0;
    render();
    return;
  }

  currentScreen = "closing";
  render();
}

function goBack() {
  if (currentStageIndex > 0) {
    currentStageIndex -= 1;
    render();
    return;
  }

  if (currentMemoryIndex > 0) {
    currentMemoryIndex -= 1;
    currentStageIndex = stages.length - 1;
    render();
    return;
  }

  currentScreen = "entrance";
  render();
}

async function enterGallery() {
  currentScreen = "entrance";
  musicToggle.hidden = false;
  await startMusic();
  render();
}

async function startMusic() {
  if (!musicAvailable || !music) {
    return;
  }

  music.volume = 0.22;

  try {
    if (!music.src) {
      const response = await fetch(musicPath, { method: "HEAD" });

      if (!response.ok) {
        musicAvailable = false;
        updateMusicToggle();
        return;
      }

      music.src = musicPath;
    }

    await music.play();
    updateMusicToggle();
  } catch {
    updateMusicToggle();
  }
}

function toggleMusic() {
  if (!musicAvailable || !music) {
    return;
  }

  if (music.paused) {
    music.play().then(updateMusicToggle).catch(updateMusicToggle);
  } else {
    music.pause();
    updateMusicToggle();
  }
}

function updateMusicToggle() {
  if (!musicAvailable) {
    musicToggle.textContent = "Music unavailable";
    musicToggle.setAttribute("aria-label", "Background music unavailable");
    return;
  }

  const label = music.paused ? "Play music" : "Pause music";
  musicToggle.textContent = music.paused ? "Music off" : "Music on";
  musicToggle.setAttribute("aria-label", label);
}

app.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");

  if (!button) {
    return;
  }

  const action = button.dataset.action;

  if (action === "enter") {
    enterGallery();
  }

  if (action === "begin") {
    currentScreen = "exhibit";
    currentMemoryIndex = 0;
    currentStageIndex = 0;
    render();
  }

  if (action === "continue") {
    goForward();
  }

  if (action === "back") {
    goBack();
  }

  if (action === "restart") {
    currentScreen = "welcome";
    currentMemoryIndex = 0;
    currentStageIndex = 0;
    render();
  }
});

musicToggle.addEventListener("click", toggleMusic);

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" || event.key === "Enter") {
    const active = document.activeElement;
    const isTyping = active && ["INPUT", "TEXTAREA", "SELECT"].includes(active.tagName);

    if (!isTyping && currentScreen === "exhibit") {
      goForward();
    }
  }

  if (event.key === "ArrowLeft" && currentScreen === "exhibit") {
    goBack();
  }

  if (event.key === "Escape" && currentScreen !== "welcome") {
    currentScreen = "welcome";
    currentMemoryIndex = 0;
    currentStageIndex = 0;
    render();
  }
});

render();

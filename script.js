// Global variables
let healthPoints = 0
let healthyFoodCount = 0
let unhealthyFoodCount = 0
let exerciseCount = 0
let stepCount = 0
let waterCount = 0
let gameScore = 0
let memoryCards = []
let flippedCards = []
let matchedPairs = 0
let moves = 0
let meditationTimer = null
let meditationTime = 0
let gameLives = 3
let fruitLevel = 1
let dropsCount = 0
let gameLevel = 1
let gameTime = 30

// Quiz questions
const quizQuestions = [
  {
    question: "Правда ли, что морковь улучшает зрение?",
    answer: true,
    explanation: "Да! Морковь содержит бета-каротин, который полезен для зрения.",
  },
  {
    question: "Нужно ли пить 8 стаканов воды в день?",
    answer: true,
    explanation: "Правильно! Это помогает поддерживать водный баланс организма.",
  },
  {
    question: "Можно ли есть сладкое каждый день?",
    answer: false,
    explanation: "Лучше ограничить сладкое и есть его изредка как лакомство.",
  },
  {
    question: "Полезно ли заниматься спортом каждый день?",
    answer: true,
    explanation: "Да! Регулярная физическая активность укрепляет здоровье.",
  },
  {
    question: "Можно ли заменить овощи витаминами из аптеки?",
    answer: false,
    explanation: "Лучше получать витамины из натуральных продуктов - овощей и фруктов.",
  },
  {
    question: "Полезно ли медитировать каждый день?",
    answer: true,
    explanation: "Да! Медитация помогает снизить стресс и улучшить концентрацию.",
  },
  {
    question: "Можно ли пропускать завтрак?",
    answer: false,
    explanation: "Завтрак - важный прием пищи, который дает энергию на весь день.",
  },
  {
    question: "Полезно ли спать 8 часов в сутки?",
    answer: true,
    explanation: "Правильно! Здоровый сон важен для восстановления организма.",
  },
]

let currentQuizIndex = 0

const memoryCardData = ["🍎", "🥕", "🥦", "🍌", "🏃‍♂️", "💧", "🧘‍♀️", "❤️"]

// Initialize the app
document.addEventListener("DOMContentLoaded", () => {
  updateHealthProgress()
  updateAvatar()
  loadQuizQuestion()
  startBackgroundAnimations()
  initializeMemoryGame()
})

function startBackgroundAnimations() {
  // Random mascot animations
  setInterval(() => {
    const mascot = document.querySelector(".mascot")
    if (mascot && Math.random() > 0.8) {
      mascot.style.transform = "rotate(360deg) scale(1.2)"
      setTimeout(() => {
        mascot.style.transform = "rotate(0deg) scale(1)"
      }, 600)
    }
  }, 8000)

  // Random sparkle effects
  setInterval(() => {
    if (Math.random() > 0.7) {
      createRandomSparkle()
    }
  }, 5000)
}

function showSection(sectionId) {
  const sections = document.querySelectorAll(".section")
  sections.forEach((section) => section.classList.remove("active"))

  const activeSection = document.getElementById(sectionId)
  activeSection.classList.add("active")

  // Add entrance animation
  activeSection.style.opacity = "0"
  activeSection.style.transform = "translateY(30px)"

  setTimeout(() => {
    activeSection.style.transition = "all 0.6s ease"
    activeSection.style.opacity = "1"
    activeSection.style.transform = "translateY(0)"
  }, 50)

  // Update navigation buttons
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.style.transform = "scale(1)"
  })

  event.target.style.transform = "scale(1.1)"
  setTimeout(() => {
    event.target.style.transform = "scale(1)"
  }, 200)
}

function showRecipe(recipeType) {
  const recipes = {
    smoothie: {
      title: "Зеленый смузи",
      ingredients: ["1 банан", "1 стакан шпината", "1/2 авокадо", "1 стакан воды"],
      instructions: "Смешайте все ингредиенты в блендере до однородной массы.",
    },
    salad: {
      title: "Радужный салат",
      ingredients: ["Листья салата", "Помидоры черри", "Морковь", "Огурцы", "Болгарский перец"],
      instructions: "Нарежьте все овощи и смешайте с листьями салата.",
    },
    fruit: {
      title: "Фруктовые шашлычки",
      ingredients: ["Клубника", "Виноград", "Ананас", "Киви"],
      instructions: "Нанижите фрукты на деревянные шпажки в красивом порядке.",
    },
  }

  const recipe = recipes[recipeType]
  if (recipe) {
    showEnhancedCelebration(`${recipe.title}: ${recipe.instructions}`)
  }
}

function selectFood(foodElement) {
  const foodType = foodElement.dataset.type
  const isHealthy = foodType === "healthy"

  // Add selection animation
  foodElement.classList.add("selected")

  // Create floating points animation
  createFloatingPoints(foodElement, isHealthy ? "+10" : "-5", isHealthy)

  // Update counters
  if (isHealthy) {
    healthyFoodCount++
    healthPoints += 10
    document.getElementById("healthyScore").textContent = healthyFoodCount

    // Happy animation for healthy food
    foodElement.style.filter = "brightness(1.5)"
    createParticleEffect(foodElement, "✨")
    setTimeout(() => {
      foodElement.style.filter = "brightness(1)"
    }, 500)
  } else {
    unhealthyFoodCount++
    healthPoints = Math.max(0, healthPoints - 5)
    document.getElementById("unhealthyScore").textContent = unhealthyFoodCount

    // Sad animation for unhealthy food
    foodElement.style.filter = "grayscale(1)"
    createParticleEffect(foodElement, "💔")
    setTimeout(() => {
      foodElement.style.filter = "grayscale(0)"
    }, 1000)
  }

  // Update plate score
  const plateScore = document.getElementById("plateScore")
  plateScore.textContent = `${healthyFoodCount}/5`

  // Update plate
  const plate = document.getElementById("plate")
  if (healthyFoodCount >= 5) {
    plate.classList.add("full")
    showEnhancedCelebration("Отличная тарелка! 🎉")
  }

  updateHealthProgress()
  updateAvatar()

  // Remove selection class after animation
  setTimeout(() => {
    foodElement.classList.remove("selected")
  }, 600)
}

function doExercise(exerciseType) {
  const character = document.getElementById("exerciseCharacter")
  const effects = document.getElementById("exerciseEffects")
  exerciseCount++
  healthPoints += 15

  // Create exercise effects
  createExerciseEffects(effects, exerciseType)

  // Different animations for different exercises
  switch (exerciseType) {
    case "squat":
      character.textContent = "🤸"
      character.style.transform = "scaleY(0.7) rotate(-5deg)"
      break
    case "jump":
      character.textContent = "🤾"
      character.style.transform = "translateY(-30px) scale(1.1)"
      break
    case "run":
      character.textContent = "🏃"
      character.style.transform = "translateX(30px) rotate(10deg)"
      break
    case "yoga":
      character.textContent = "🧘"
      character.style.transform = "scale(1.2) rotate(0deg)"
      break
  }

  // Reset character after animation
  setTimeout(() => {
    character.textContent = "🧍"
    character.style.transform = "none"
    effects.innerHTML = ""
  }, 1200)

  document.getElementById("exerciseCount").textContent = exerciseCount
  updateHealthProgress()
  updateAvatar()

  // Add achievement for milestones
  if (exerciseCount % 10 === 0) {
    showEnhancedCelebration(`${exerciseCount} упражнений! Ты супер! 💪`)
  }
}

function startMeditation(type) {
  const timer = document.getElementById("meditationTimer")
  const guide = document.getElementById("breathingGuide")

  meditationTime = 0
  clearInterval(meditationTimer)

  const messages = {
    breathing: ["Вдох...", "Задержите...", "Выдох...", "Расслабьтесь..."],
    nature: ["Слушайте птиц...", "Чувствуйте ветер...", "Наслаждайтесь тишиной...", "Будьте здесь и сейчас..."],
    body: ["Расслабьте плечи...", "Расслабьте руки...", "Расслабьте ноги...", "Почувствуйте покой..."],
  }

  const typeMessages = messages[type] || messages.breathing
  let messageIndex = 0

  meditationTimer = setInterval(() => {
    meditationTime++
    const minutes = Math.floor(meditationTime / 60)
    const seconds = meditationTime % 60
    timer.querySelector(".timer-display").textContent =
      `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`

    // Change guide message every 4 seconds
    if (meditationTime % 4 === 0) {
      guide.textContent = typeMessages[messageIndex % typeMessages.length]
      messageIndex++
    }

    // Add health points every 30 seconds
    if (meditationTime % 30 === 0) {
      healthPoints += 20
      updateHealthProgress()
      updateAvatar()
      createParticleEffect(timer, "🧘‍♀️")
    }
  }, 1000)

  // Stop after 5 minutes
  setTimeout(() => {
    clearInterval(meditationTimer)
    showEnhancedCelebration("Отличная медитация! 🧘‍♀️")
    guide.textContent = "Медитация завершена"
  }, 300000)
}

function createExerciseEffects(container, exerciseType) {
  const effects = {
    squat: ["💪", "🔥", "💦"],
    jump: ["⚡", "🌟", "💫"],
    run: ["💨", "👟", "🏃‍♂️"],
    yoga: ["🧘‍♀️", "☮️", "🕉️"],
  }

  const effectEmojis = effects[exerciseType] || ["✨"]

  effectEmojis.forEach((emoji, index) => {
    setTimeout(() => {
      const effect = document.createElement("div")
      effect.textContent = emoji
      effect.style.position = "absolute"
      effect.style.fontSize = "2rem"
      effect.style.left = Math.random() * 80 + 10 + "%"
      effect.style.top = Math.random() * 80 + 10 + "%"
      effect.style.animation = "bounce 1s ease-out"
      effect.style.pointerEvents = "none"
      container.appendChild(effect)

      setTimeout(() => {
        effect.remove()
      }, 1000)
    }, index * 200)
  })
}

function addSteps() {
  stepCount += 100
  healthPoints += 5
  document.getElementById("stepCount").textContent = stepCount
  updateHealthProgress()
  updateAvatar()

  // Enhanced visual feedback
  const stepElement = document.getElementById("stepCount")
  stepElement.style.color = "var(--primary-green)"
  stepElement.style.transform = "scale(1.3)"

  // Create step particles
  createParticleEffect(stepElement, "👣")

  setTimeout(() => {
    stepElement.style.color = "inherit"
    stepElement.style.transform = "scale(1)"
  }, 600)
}

// Water functions
function drinkWater() {
  if (waterCount < 8) {
    waterCount++
    healthPoints += 10

    const waterLevel = document.getElementById("waterLevel")
    const percentage = (waterCount / 8) * 100
    waterLevel.style.height = percentage + "%"

    document.getElementById("waterCount").textContent = waterCount

    // Add drinking animation
    const bottle = document.getElementById("waterBottle")
    bottle.style.transform = "scale(1.1)"
    setTimeout(() => {
      bottle.style.transform = "scale(1)"
    }, 300)

    if (waterCount === 8) {
      showEnhancedCelebration("Вода на месте! 🎉")
    }

    updateHealthProgress()
    updateAvatar()
  }
}

function startDropGame() {
  const gameArea = document.getElementById("dropGame")
  const statsElements = {
    drops: document.getElementById("dropsCount"),
    level: document.getElementById("gameLevel"),
    time: document.getElementById("gameTime"),
  }

  // Reset game state
  dropsCount = 0
  gameLevel = 1
  gameTime = 30

  // Update UI
  if (statsElements.drops) statsElements.drops.textContent = dropsCount
  if (statsElements.level) statsElements.level.textContent = gameLevel
  if (statsElements.time) statsElements.time.textContent = gameTime

  gameArea.innerHTML = `
    <div class="game-stats">
      <span>Капли: <span id="dropsCount">0</span></span>
      <span>Уровень: <span id="gameLevel">1</span></span>
      <span>Время: <span id="gameTime">30</span>с</span>
    </div>
    <p>Поймай капли мышкой!</p>
  `

  let gameActive = true

  // Game timer
  const gameTimer = setInterval(() => {
    gameTime--
    const timeElement = document.getElementById("gameTime")
    if (timeElement) timeElement.textContent = gameTime

    if (gameTime <= 0) {
      gameActive = false
      clearInterval(gameTimer)
      clearInterval(dropInterval)
      showEnhancedCelebration(`Игра окончена! Поймано капель: ${dropsCount}`)
      setTimeout(() => {
        gameArea.innerHTML = '<button onclick="startDropGame()" class="game-start-btn">Начать игру</button>'
      }, 3000)
    }
  }, 1000)

  // Drop creation interval
  const dropInterval = setInterval(
    () => {
      if (gameActive) {
        createDrop()
        // Increase level every 10 drops
        if (dropsCount > 0 && dropsCount % 10 === 0) {
          gameLevel++
          const levelElement = document.getElementById("gameLevel")
          if (levelElement) levelElement.textContent = gameLevel
        }
      }
    },
    Math.max(800 - gameLevel * 100, 300),
  )
}

function createDrop() {
  const gameArea = document.getElementById("dropGame")
  const drop = document.createElement("div")
  drop.textContent = "💧"
  drop.style.position = "absolute"
  drop.style.left = Math.random() * 80 + "%"
  drop.style.top = "0px"
  drop.style.fontSize = "2rem"
  drop.style.cursor = "pointer"
  drop.style.animation = `fall ${Math.max(3 - gameLevel * 0.2, 1)}s linear`

  drop.onclick = function () {
    this.remove()
    dropsCount++
    healthPoints += 5

    const dropsElement = document.getElementById("dropsCount")
    if (dropsElement) dropsElement.textContent = dropsCount

    updateHealthProgress()
    showMiniCelebration(this)
    createParticleEffect(this, "💧")
  }

  gameArea.appendChild(drop)

  // Remove drop after animation
  setTimeout(
    () => {
      if (drop.parentNode) {
        drop.remove()
      }
    },
    Math.max(3000 - gameLevel * 200, 1000),
  )
}

function startFruitGame() {
  const gameArea = document.getElementById("fruitGame")
  const catcher = document.getElementById("catcher")

  gameScore = 0
  gameLives = 3
  fruitLevel = 1

  // Update UI elements
  document.getElementById("gameScore").textContent = gameScore
  document.getElementById("gameLives").textContent = gameLives
  document.getElementById("fruitLevel").textContent = fruitLevel

  let gameActive = true
  let fruitCount = 0

  const gameInterval = setInterval(
    () => {
      if (fruitCount < 20 && gameActive && gameLives > 0) {
        createFallingFruit()
        fruitCount++

        // Increase level every 5 fruits
        if (fruitCount % 5 === 0) {
          fruitLevel++
          document.getElementById("fruitLevel").textContent = fruitLevel
          showMiniCelebration(gameArea)
        }
      } else {
        gameActive = false
        clearInterval(gameInterval)
        if (gameLives <= 0) {
          showEnhancedCelebration("Игра окончена! Попробуй еще раз! 🎮")
        } else {
          showEnhancedCelebration(`Отлично! Финальный счет: ${gameScore}! 🏆`)
        }
      }
    },
    Math.max(1000 - fruitLevel * 100, 500),
  )

  // Move catcher with mouse
  gameArea.onmousemove = (e) => {
    if (gameActive) {
      const rect = gameArea.getBoundingClientRect()
      const x = e.clientX - rect.left
      catcher.style.left = Math.min(Math.max(x - 25, 0), gameArea.offsetWidth - 50) + "px"
    }
  }
}


  // Remove item after animation and lose life if it's good
  setTimeout(
    () => {
      if (item.parentNode) {
        if (isGood) {
          gameLives--
          document.getElementById("gameLives").textContent = gameLives
        }
        item.remove()
        clearInterval(checkCollision)
      }
    },
    Math.max(4000 - fruitLevel * 300, 2000),
  )


function initializeMemoryGame() {
  const grid = document.getElementById("memoryGrid")
  if (!grid) return

  // Create pairs of cards
  memoryCards = [...memoryCardData, ...memoryCardData]
  memoryCards = memoryCards.sort(() => Math.random() - 0.5)

  grid.innerHTML = ""
  memoryCards.forEach((card, index) => {
    const cardElement = document.createElement("div")
    cardElement.className = "memory-card"
    cardElement.dataset.card = card
    cardElement.dataset.index = index
    cardElement.textContent = "?"
    cardElement.onclick = () => flipCard(cardElement, index)
    grid.appendChild(cardElement)
  })
}

function startMemoryGame() {
  matchedPairs = 0
  moves = 0
  flippedCards = []

  document.getElementById("pairsFound").textContent = matchedPairs
  document.getElementById("moves").textContent = moves

  initializeMemoryGame()
}

function flipCard(cardElement, index) {
  if (
    flippedCards.length >= 2 ||
    cardElement.classList.contains("flipped") ||
    cardElement.classList.contains("matched")
  ) {
    return
  }

  cardElement.classList.add("flipped")
  cardElement.textContent = memoryCards[index]
  flippedCards.push({ element: cardElement, index: index })

  if (flippedCards.length === 2) {
    moves++
    document.getElementById("moves").textContent = moves

    setTimeout(() => {
      checkMatch()
    }, 1000)
  }
}

function checkMatch() {
  const [card1, card2] = flippedCards

  if (memoryCards[card1.index] === memoryCards[card2.index]) {
    // Match found
    card1.element.classList.add("matched")
    card2.element.classList.add("matched")
    matchedPairs++
    healthPoints += 25

    document.getElementById("pairsFound").textContent = matchedPairs
    updateHealthProgress()
    updateAvatar()

    createParticleEffect(card1.element, "🎉")
    createParticleEffect(card2.element, "✨")

    if (matchedPairs === 8) {
      setTimeout(() => {
        showEnhancedCelebration(`Отлично! Игра завершена за ${moves} ходов! 🧠`)
      }, 500)
    }
  } else {
    // No match
    card1.element.classList.remove("flipped")
    card2.element.classList.remove("flipped")
    card1.element.textContent = "?"
    card2.element.textContent = "?"
  }

  flippedCards = []
}

// Quiz functions
function loadQuizQuestion() {
  const quiz = quizQuestions[currentQuizIndex]
  document.getElementById("quizQuestion").textContent = quiz.question
  document.getElementById("quizResult").textContent = ""
}

function answerQuiz(userAnswer) {
  const quiz = quizQuestions[currentQuizIndex]
  const resultElement = document.getElementById("quizResult")

  if (userAnswer === quiz.answer) {
    resultElement.textContent = "✅ Правильно! " + quiz.explanation
    resultElement.style.color = "var(--primary-green)"
    healthPoints += 20
    showMiniCelebration(resultElement)
  } else {
    resultElement.textContent = "❌ Неправильно. " + quiz.explanation
    resultElement.style.color = "var(--accent-red)"
  }

  updateHealthProgress()
  updateAvatar()

  // Next question
  setTimeout(() => {
    currentQuizIndex = (currentQuizIndex + 1) % quizQuestions.length
    loadQuizQuestion()
  }, 3000)
}

function updateHealthProgress() {
  const maxPoints = 500
  const percentage = Math.min((healthPoints / maxPoints) * 100, 100)
  const progressFill = document.getElementById("healthProgress")
  const progressIndicator = document.getElementById("progressIndicator")

  progressFill.style.width = percentage + "%"
  progressIndicator.style.left = percentage + "%"

  document.getElementById("healthPoints").textContent = healthPoints

  // Add glow effect when progress increases
  progressFill.style.boxShadow = "0 0 20px rgba(76, 175, 80, 0.6)"
  setTimeout(() => {
    progressFill.style.boxShadow = "none"
  }, 500)
}

function updateAvatar() {
  const avatar = document.getElementById("healthAvatar")
  const avatarWrapper = document.querySelector(".avatar-wrapper")

  // Remove existing glow
  avatarWrapper.classList.remove("glowing")

  if (healthPoints < 50) {
    avatar.textContent = "😐"
  } else if (healthPoints < 150) {
    avatar.textContent = "🙂"
    avatarWrapper.classList.add("glowing")
  } else if (healthPoints < 300) {
    avatar.textContent = "😊"
    avatarWrapper.classList.add("glowing")
  } else if (healthPoints < 450) {
    avatar.textContent = "😄"
    avatarWrapper.classList.add("glowing")
  } else {
    avatar.textContent = "🤩"
    avatarWrapper.classList.add("glowing")
  }

  // Add growth animation
  avatar.style.transform = "scale(1.3) rotate(10deg)"
  setTimeout(() => {
    avatar.style.transform = "scale(1) rotate(0deg)"
  }, 400)
}

function showEnhancedCelebration(message) {
  // Create confetti effect
  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      createConfetti()
    }, i * 50)
  }

  // Show success message with better styling
  const messageEl = document.createElement("div")
  messageEl.textContent = message
  messageEl.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: linear-gradient(135deg, var(--secondary-yellow), var(--accent-orange));
    color: white;
    padding: 2rem 3rem;
    border-radius: 25px;
    font-size: 2rem;
    font-weight: bold;
    z-index: 10000;
    animation: bounce 1s ease-in-out;
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    text-align: center;
    border: 3px solid white;
    max-width: 80vw;
    word-wrap: break-word;
  `

  document.body.appendChild(messageEl)

  setTimeout(() => {
    messageEl.remove()
  }, 4000)
}

function createParticleEffect(element, emoji) {
  const rect = element.getBoundingClientRect()

  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      const particle = document.createElement("div")
      particle.textContent = emoji
      particle.style.cssText = `
        position: fixed;
        left: ${rect.left + rect.width / 2}px;
        top: ${rect.top + rect.height / 2}px;
        font-size: 1.5rem;
        pointer-events: none;
        animation: particleFloat 2s ease-out forwards;
        z-index: 1000;
      `

      // Add random direction
      const angle = (Math.PI * 2 * i) / 5
      const distance = 50 + Math.random() * 30
      particle.style.setProperty("--end-x", Math.cos(angle) * distance + "px")
      particle.style.setProperty("--end-y", Math.sin(angle) * distance + "px")

      document.body.appendChild(particle)

      setTimeout(() => {
        particle.remove()
      }, 2000)
    }, i * 100)
  }
}

function createFloatingPoints(element, points, isPositive) {
  const rect = element.getBoundingClientRect()
  const pointsEl = document.createElement("div")
  pointsEl.textContent = points
  pointsEl.style.cssText = `
    position: fixed;
    left: ${rect.left + rect.width / 2}px;
    top: ${rect.top}px;
    color: ${isPositive ? "var(--primary-green)" : "var(--accent-red)"};
    font-size: 1.5rem;
    font-weight: bold;
    pointer-events: none;
    animation: floatUp 2s ease-out forwards;
    z-index: 1000;
  `

  document.body.appendChild(pointsEl)

  setTimeout(() => {
    pointsEl.remove()
  }, 2000)
}

function createRandomSparkle() {
  const sparkle = document.createElement("div")
  sparkle.textContent = ["✨", "⭐", "💫", "🌟"][Math.floor(Math.random() * 4)]
  sparkle.style.cssText = `
    position: fixed;
    left: ${Math.random() * window.innerWidth}px;
    top: ${Math.random() * window.innerHeight}px;
    font-size: 2rem;
    pointer-events: none;
    animation: sparkle 3s ease-in-out;
    z-index: 100;
  `

  document.body.appendChild(sparkle)

  setTimeout(() => {
    sparkle.remove()
  }, 3000)
}

// Celebration functions
function showCelebration() {
  // Create confetti effect
  for (let i = 0; i < 20; i++) {
    setTimeout(() => {
      createConfetti()
    }, i * 100)
  }

  // Show success message
  const message = document.createElement("div")
  message.textContent = "🎉 Отлично! Ты молодец! 🎉"
  message.style.position = "fixed"
  message.style.top = "50%"
  message.style.left = "50%"
  message.style.transform = "translate(-50%, -50%)"
  message.style.background = "var(--secondary-yellow)"
  message.style.padding = "20px"
  message.style.borderRadius = "20px"
  message.style.fontSize = "2rem"
  message.style.zIndex = "10000"
  message.style.animation = "bounce 1s ease-in-out"

  document.body.appendChild(message)

  setTimeout(() => {
    message.remove()
  }, 3000)
}

function showMiniCelebration(element) {
  const rect = element.getBoundingClientRect()
  const celebration = document.createElement("div")
  celebration.textContent = "✨"
  celebration.style.position = "fixed"
  celebration.style.left = rect.left + "px"
  celebration.style.top = rect.top + "px"
  celebration.style.fontSize = "2rem"
  celebration.style.pointerEvents = "none"
  celebration.style.animation = "bounce 0.5s ease-out"
  celebration.style.zIndex = "1000"

  document.body.appendChild(celebration)

  setTimeout(() => {
    celebration.remove()
  }, 500)
}

function createConfetti() {
  const confetti = document.createElement("div")
  const colors = ["🎉", "🎊", "✨", "🌟", "💫"]
  confetti.textContent = colors[Math.floor(Math.random() * colors.length)]
  confetti.style.position = "fixed"
  confetti.style.left = Math.random() * window.innerWidth + "px"
  confetti.style.top = "-50px"
  confetti.style.fontSize = "2rem"
  confetti.style.pointerEvents = "none"
  confetti.style.animation = "fall 3s linear"
  confetti.style.zIndex = "1000"

  document.body.appendChild(confetti)

  setTimeout(() => {
    confetti.remove()
  }, 3000)
}

const additionalCSS = `
@keyframes particleFloat {
  0% {
    opacity: 1;
    transform: translate(0, 0) scale(1);
  }
  100% {
    opacity: 0;
    transform: translate(var(--end-x), var(--end-y)) scale(0.5);
  }
}

@keyframes floatUp {
  0% {
    opacity: 1;
    transform: translateY(0);
  }
  100% {
    opacity: 0;
    transform: translateY(-50px);
  }
}

@keyframes sparkle {
  0% {
    opacity: 0;
    transform: scale(0.5) rotate(0deg);
  }
  50% {
    opacity: 1;
    transform: scale(1) rotate(180deg);
  }
  100% {
    opacity: 0;
    transform: scale(0.5) rotate(360deg);
  }
}

.glowing {
  animation: glow 2s ease-in-out infinite alternate;
}

@keyframes glow {
  from {
    box-shadow: 0 0 10px rgba(255, 193, 7, 0.5);
  }
  to {
    box-shadow: 0 0 20px rgba(255, 193, 7, 0.8);
  }
}
`

// Add the additional CSS to the document
const style = document.createElement("style")
style.textContent = additionalCSS
document.head.appendChild(style)

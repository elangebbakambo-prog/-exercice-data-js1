const target = document.getElementById("target");          // On récupère l’élément HTML où le texte sera affiché

const words = ["developpeur", "photographe", "creatif"];  // Tableau contenant les mots à afficher
let wordIndex = 0;                                        // Index du mot actuel (commence au premier)

// 🎨 Fonction qui retourne une couleur aléatoire
const randomColor = () => {
  const colors = [                                       // Tableau de couleurs possibles
    "#8A2BE2", // violet
    "#00BFFF", // bleu
    "#00FF99", // vert
    "#FF1493", // rose
    "#FFD700", // jaune
    "#FF4500"  // orange
  ];
  return colors[Math.floor(Math.random() * colors.length)]; // Choisit une couleur au hasard
};

const showWord = () => {
  target.innerHTML = "";                                  // Supprime le mot précédent (vide le conteneur)

  const word = words[wordIndex];                          // Récupère le mot actuel depuis le tableau
  const color = randomColor();                            // Génère UNE couleur pour tout le mot

  [...word].forEach((letter, index) => {                  // Transforme le mot en lettres et boucle dessus
    const span = document.createElement("span");          // Crée un <span> pour UNE lettre
    span.textContent = letter;                            // Met la lettre dans le span
    span.style.color = color;                             // Applique la couleur au span

    // Délai différent pour chaque lettre → effet machine à écrire
    span.style.animationDelay = `${index * 0.08}s`;       // Chaque lettre arrive un peu après la précédente

    target.appendChild(span);                             // Ajoute la lettre dans le HTML
  });

  // ⏱ Temps pendant lequel le mot reste visible
  setTimeout(() => {
    target.classList.add("fade-out");                     // Ajoute la classe CSS pour l’animation de disparition
  }, 3000);                                               // Attend 3 secondes avant de commencer à effacer

  // 🔁 Passage au mot suivant
  setTimeout(() => {
    target.classList.remove("fade-out");                  // Retire l’animation de disparition
    wordIndex = (wordIndex + 1) % words.length;           // Passe au mot suivant (revient à 0 à la fin)
    showWord();                                           // Relance la fonction pour afficher le prochain mot
  }, 4000);                                               // Attente totale avant changement de mot
};

showWord();                                               // Lance l’animation au chargement de la page

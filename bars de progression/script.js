// Lorsque la page a complètement chargé, on lance la fonction animeteSkills()
window.onload = function() {
    animeteSkills()
}

// Définition de la fonction qui animera les barres ou valeurs de compétences
function animeteSkills() {
    // Sélectionne tous les éléments HTML ayant la classe "skills"
    let skills = document.querySelectorAll(".skills")

    // Pour chaque élément trouvé, on applique une animation numérique
    skills.forEach(function(skill) {
        // Récupère la valeur finale à atteindre (le texte dans l'élément)
        // et la convertit en nombre entier
        let endValue = parseInt(skill.textContent)

        // Durée totale de l’animation (en millisecondes)
        let duration = 3000  // ici 3 secondes

        // Calcul de la valeur à ajouter à chaque "tick" (toutes les 10 ms)
        // pour arriver à endValue à la fin des 3 secondes
        let increment = endValue / (duration / 10)

        // Valeur de départ (le compteur commence à 0)
        let current = 0

        // Crée un minuteur qui exécute une fonction toutes les 10 millisecondes
        let timer = setInterval(function() {
            // Si la valeur actuelle dépasse ou atteint la valeur finale
            if (current >= endValue) {
                // On arrête le minuteur (l'animation s'arrête)
                clearInterval(timer)
            } else {
                // Sinon, on incrémente la valeur
                current += increment

                // On affiche la valeur arrondie suivie du symbole "%"
                skill.textContent = Math.round(current) + "%"
            }
        }, 10) // La fonction se répète toutes les 10 millisecondes
    })
}

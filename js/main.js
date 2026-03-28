/* ============================================
   lwillery.com — main JS
   ============================================ */

gsap.registerPlugin(ScrollTrigger);

/* ============================================
   HERO — Animation en deux phases

   Pourquoi xPercent / yPercent ?
   ───────────────────────────────
   Les cartes ont left: 50%; top: 50% en CSS.
   Ça positionne leur coin supérieur-gauche au centre du viewport.
   Pour les centrer visuellement, il faudrait transform: translate(-50%, -50%).
   Mais si on met ça en CSS ET qu'on laisse GSAP animer scale/x/y,
   GSAP écrase le transform CSS à chaque frame → le centrage disparaît.

   Solution : on laisse GSAP tout gérer.
   xPercent: -50 = translateX(-50% de la largeur de l'élément)
   yPercent: -50 = translateY(-50% de la hauteur de l'élément)
   Ces propriétés s'additionnent à x/y, elles ne se remplacent pas.
   Résultat : la carte est bien centrée, et x/y peuvent être animés librement.
   ============================================ */

const cards = gsap.utils.toArray('.hero__card');
// gsap.utils.toArray() convertit un selector CSS en vrai tableau JS.
// Pratique pour .forEach() et pour les stagger.

const heroCopy = document.querySelector('.hero__copy');


/* ─── ÉTAT INITIAL ───────────────────────────────────────────────────────── */

// gsap.set() est comme un .to() instantané (durée 0).
// On pose ici l'état de départ avant que la timeline commence.
// scale: 1.5 + opacity: 0 = l'effet "venant de l'avant / du fond".
gsap.set(cards, {
  xPercent: -50,
  yPercent: -50,
  scale: 1.5,
  opacity: 0,
  transformOrigin: 'center center',
});


/* ─── TIMELINE PRINCIPALE ────────────────────────────────────────────────── */

// gsap.timeline() enchaîne les animations.
// Par défaut, chaque .to() commence quand le précédent se termine.
// On peut déroger à ça avec le paramètre de position (3e argument du .to()).
const heroTl = gsap.timeline();


/* ─── PHASE 1 : Entrée en stagger ───────────────────────────────────────── */

// .to(targets, vars) anime de l'état actuel vers les valeurs de vars.
//
// stagger: 0.12 → chaque carte démarre 120ms après la précédente.
// GSAP calcule automatiquement les délais pour chaque élément du tableau.
//
// ease: 'expo.out' → départ fulgurant, atterrissage très doux.
// C'est l'easing qui donne l'impression que quelque chose "arrive"
// avec de l'élan et se pose. Evite le côté mécanique d'un 'linear'.
heroTl.to(cards, {
  scale: 1,
  opacity: 1,
  duration: 0.9,
  stagger: 0.12,
  ease: 'expo.out',
});


/* ─── PAUSE ENTRE LES PHASES ─────────────────────────────────────────────── */

// addLabel(nom, position) place un marqueur nommé dans la timeline.
// '+=0.5' = 500ms après la fin de la Phase 1.
// Ce label devient une ancre réutilisable pour la Phase 2
// (plus lisible et maintenable que des offsets en secondes brutes).
heroTl.addLabel('scatter', '+=0.5');


/* ─── PHASE 2 : Dispersion ───────────────────────────────────────────────── */

// Chaque carte a une destination unique → on boucle et on ajoute
// un .to() individuel par carte.
//
// x et y sont en unités viewport (vw/vh) : ils représentent le décalage
// depuis la position centrée. Ex: x: '-38vw' = 38% de la largeur du
// viewport vers la gauche depuis le centre.
//
// rotation en degrés — valeurs faibles (< 15°) pour un résultat naturel.
const scatterPositions = [
  { x: '-38vw', y: '-22vh', rotation:  -8 }, // haut-gauche
  { x:  '30vw', y: '-26vh', rotation:   5 }, // haut-droite
  { x: '-40vw', y:   '8vh', rotation:  12 }, // milieu-gauche
  { x:  '34vw', y:  '14vh', rotation:  -6 }, // milieu-droite
  { x: '-12vw', y:  '28vh', rotation:   3 }, // bas-centre-gauche
  { x:  '22vw', y:  '26vh', rotation: -10 }, // bas-droite
];

cards.forEach((card, i) => {
  // Position : 'scatter+=${i * 0.07}'
  // Toutes les cartes partent depuis le label 'scatter',
  // avec un micro-décalage de 70ms entre chaque.
  // Sans ça, toutes partiraient au même instant → dispersion trop mécanique.
  //
  // ease: 'power2.inOut' → départ lent, accélération au milieu, freinage à l'arrivée.
  // Adapté à un repositionnement : donne du poids et de l'intention au mouvement.
  heroTl.to(card, {
    x: scatterPositions[i].x,
    y: scatterPositions[i].y,
    rotation: scatterPositions[i].rotation,
    duration: 1.4,
    ease: 'power2.inOut',
  }, `scatter+=${i * 0.07}`);
});


/* ─── RÉVÉLATION DU COPY ─────────────────────────────────────────────────── */

// Ancré au label 'scatter' : le texte apparaît au moment
// où les cartes commencent à se disperser.
// Ça crée un lien visuel entre le mouvement des cartes et l'identité.
heroTl.to(heroCopy, {
  opacity: 1,
  duration: 1,
  ease: 'power2.out',
}, 'scatter');

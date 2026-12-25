// duo-flip.js - Logique et règles du mode DUO Flip
//
// Particularité du mode : chaque carte a DEUX faces (claire / sombre). Toute la table
// joue toujours sur la MÊME face en même temps (game.side = "light" ou "dark"). Quand
// quelqu'un pose une carte "flip", TOUTES les cartes encore en jeu (mains, pioche,
// défausse) retournent instantanément sur leur autre face.
//
// Pour garder le reste du code (script.js, l'affichage, le tri de la main...) simple,
// une carte expose toujours sa face ACTIVE directement à plat (card.type/color/value,
// exactement comme dans duo.js), et range sa face cachée dans card.otherFace. Retourner
// une carte, c'est juste échanger ces deux côtés (voir flipFace ci-dessous) : aucun code
// en dehors de ce fichier n'a donc besoin de savoir qu'une carte a deux faces.
//
// Face claire : chiffres, Passe, Inversion, +1, Flip (cartes de couleur),
//               Joker, Joker +2 (cartes sans couleur).
// Face sombre (couleurs "inversées" : rouge->rose, bleu->violet, vert->turquoise,
//               jaune->orange) : chiffres, Passe Tout le Monde, Inversion, +5, Flip,
//               Joker, Roulette (c'est celui qui pose la Roulette qui choisit la
//               couleur, pas celui qui la subit).
//
// Pas de règle de la pitié dans ce mode : on peut avoir autant de cartes qu'on veut.

const LIGHT_COLORS = ["red", "blue", "green", "yellow"];
const DARK_COLORS = ["pink", "purple", "turquoise", "orange"];

export const COLOR_PALETTES = {
    light: LIGHT_COLORS,
    dark: DARK_COLORS
};

// ---------------------------------------------------------------------------
// OUTILS DE BASE
// ---------------------------------------------------------------------------

export function shuffleDeck(deck) {
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
}

function isWildType(type) {
    return type === "wild" || type === "wild_plus2" || type === "roulette";
}

// Une carte a-t-elle besoin qu'on choisisse une couleur pour la jouer ?
export function needsColorChoice(card) {
    return isWildType(card.type);
}

export function isTwoPlayerGame(game) {
    return Object.keys(game.hands || {}).length === 2;
}

// ---------------------------------------------------------------------------
// CONSTRUCTION DU PAQUET (deux faces par carte)
// ---------------------------------------------------------------------------

function buildFaceCards(colors, { skipType, plusType, plusValue, wildSecond }) {
    const cards = [];

    for (const color of colors) {
        cards.push({ type: "number", color, value: 0 });
        for (let value = 1; value <= 9; value++) {
            cards.push({ type: "number", color, value });
            cards.push({ type: "number", color, value });
        }

        for (let i = 0; i < 2; i++) {
            cards.push({ type: skipType, color });
            cards.push({ type: "reverse", color });
            cards.push({ type: plusType, color });
            cards.push({ type: "flip", color });
        }
    }

    for (let i = 0; i < 4; i++) {
        cards.push({ type: "wild", color: null });
        cards.push({ type: wildSecond, color: null });
    }

    return cards;
}

function buildLightCards() {
    return buildFaceCards(LIGHT_COLORS, { skipType: "skip", plusType: "plus1", wildSecond: "wild_plus2" });
}

function buildDarkCards() {
    return buildFaceCards(DARK_COLORS, { skipType: "skip_all", plusType: "plus5", wildSecond: "roulette" });
}

// Les deux faces sont appariées une fois, indépendamment.
export function createDeck() {
    const light = buildLightCards();
    const dark = shuffleDeck(buildDarkCards());

    const cards = light.map((face, i) => ({
        id: crypto.randomUUID(),
        type: face.type,
        side: "light",
        color: face.color ?? null,
        value: face.value ?? null,

        recto: { ...face },
        verso: { ...dark[i] },
        otherFace: {
            type: dark[i].type,
            color: dark[i].color ?? null,
            value: dark[i].value ?? null
        }
    }));

    return shuffleDeck(cards);
}

// Retourne UNE carte sur son autre face (échange simplement les deux côtés)
function flipFace(card) {
    const front = {
        type: card.type,
        color: card.color ?? null,
        value: card.value ?? null
    };

    const back = card.otherFace;

    card.type = back.type;
    card.color = back.color ?? null;
    card.value = back.value ?? null;
    card.otherFace = front;
    card.side = card.side === "dark" ? "light" : "dark";
}

// Retourne TOUTES les cartes encore en jeu (pioche, mains, défausse) et change de face
function flipEverything(game) {
    game.deck.forEach(flipFace);
    game.discardPile.forEach(flipFace);
    Object.values(game.hands).forEach(hand => hand.forEach(flipFace));
    game.side = game.side === "light" ? "dark" : "light";
}

// ---------------------------------------------------------------------------
// CRÉATION DE LA PARTIE
// ---------------------------------------------------------------------------

export function createGameState(playerIds) {
    const deck = createDeck();
    const hands = {};

    for (const id of playerIds) hands[id] = [];

    for (let i = 0; i < 7; i++) {
        for (const id of playerIds) {
            hands[id].push(deck.pop());
        }
    }

    // La première carte de la défausse est toujours une carte numérotée
    const skipped = [];
    let firstCard = null;
    while (deck.length > 0) {
        const candidate = deck.pop();
        if (candidate.type === "number") {
            firstCard = candidate;
            break;
        }
        skipped.push(candidate);
    }
    deck.push(...skipped);
    shuffleDeck(deck);

    return {
        order: [...playerIds],
        hands,
        deck,
        discardPile: [firstCard],
        currentPlayer: playerIds[0],
        direction: 1,
        currentColor: firstCard.color,
        side: "light", // la partie démarre toujours sur la face claire
        unoCalled: {},
        unoRequired: {},
        lastEvent: null
    };
}

export function isMyTurn(game, playerId) {
    return game.currentPlayer === playerId;
}

export function nextPlayer(game, playerIds, finishOrder = []) {
    const activePlayerIds = playerIds.filter(id => !finishOrder.includes(id));
    if (activePlayerIds.length <= 1) return;

    const currentIndex = activePlayerIds.indexOf(game.currentPlayer);
    let nextIndex = currentIndex + game.direction;

    if (nextIndex >= activePlayerIds.length) nextIndex = 0;
    if (nextIndex < 0) nextIndex = activePlayerIds.length - 1;

    game.currentPlayer = activePlayerIds[nextIndex];
}

// ---------------------------------------------------------------------------
// JOUABILITÉ
// ---------------------------------------------------------------------------

// (stackCount n'est pas utilisé ici : ce mode ne cumule pas les attaques. Le paramètre
// est accepté pour garder la même signature que les autres modes.)
export function canPlayCard(card, topCard, currentColor) {
    if (isWildType(card.type)) return true;
    if (card.color === currentColor) return true;

    if (card.type === "number") {
        return topCard.type === "number" && card.value === topCard.value;
    }
    return card.type === topCard.type;
}

// ---------------------------------------------------------------------------
// PIOCHE
// ---------------------------------------------------------------------------

function drawFromDeck(game) {
    if (game.deck.length === 0 && game.discardPile.length > 1) {
        const top = game.discardPile[game.discardPile.length - 1];
        const recycled = game.discardPile.slice(0, -1);

        game.deck = shuffleDeck(recycled);
        game.discardPile = [top];
    }

    if (game.deck.length === 0) return null;
    return game.deck.pop();
}

function drawCardsFor(game, playerId, amount) {
    let drawn = 0;

    for (let i = 0; i < amount; i++) {
        const card = drawFromDeck(game);
        if (!card) break;

        game.hands[playerId].push(card);
        drawn++;
    }

    delete game.unoCalled[playerId];
    delete game.unoRequired[playerId];

    return drawn;
}

export function drawCard(game, playerId, hasDrawnThisTurn) {
    if (!isMyTurn(game, playerId)) return null;
    if (hasDrawnThisTurn) return null;

    const card = drawFromDeck(game);
    if (!card) return null;

    game.hands[playerId].push(card);
    delete game.unoCalled[playerId];
    delete game.unoRequired[playerId];

    return card;
}

// ---------------------------------------------------------------------------
// JOUER UNE CARTE
// ---------------------------------------------------------------------------

// options.color : couleur choisie (Joker, Joker +2, et Roulette — pour la Roulette,
// c'est bien celui qui POSE la carte qui choisit, à la différence de DUO No Mercy)
export function playCard(game, playerId, cardId, playerIds = [], finishOrder = [], options = {}) {
    if (!isMyTurn(game, playerId)) return false;

    const hand = game.hands[playerId];
    if (!hand) return false;

    const cardIndex = hand.findIndex(card => card.id === cardId);
    if (cardIndex === -1) return false;

    const card = hand[cardIndex];
    const playedType = card.type;
    const topCard = game.discardPile[game.discardPile.length - 1];

    if (!canPlayCard(card, topCard, game.currentColor)) return false;

    const palette = COLOR_PALETTES[game.side];
    if (needsColorChoice(card) && !palette.includes(options.color)) return false;

    hand.splice(cardIndex, 1);
    game.discardPile.push(card);

    if (hand.length !== 1) {
        delete game.unoRequired[playerId];
        delete game.unoCalled[playerId];
    }

    if (card.color) {
        game.currentColor = card.color;
    } else if (options.color) {
        game.currentColor = options.color;
    }

    game.lastEvent = {
        type: card.type,
        playerId,
        color: needsColorChoice(card) ? game.currentColor : null,
        timestamp: Date.now()
    };

    // Flip : toutes les cartes encore en jeu changent de face, y compris celle qu'on
    // vient de poser — la couleur de la table devient donc celle de son AUTRE côté.
    if (playedType === "flip") {
        flipEverything(game);
        const newTop = game.discardPile[game.discardPile.length - 1];
        game.currentColor = newTop.color || COLOR_PALETTES[game.side][palette.indexOf(game.currentColor)] || COLOR_PALETTES[game.side][0];
        game.lastEvent.color = game.currentColor;
    }

    if (playedType === "reverse") {
        game.direction *= -1;
    }

    nextPlayer(game, playerIds, finishOrder);

    if (playedType === "skip" || (playedType === "reverse" && isTwoPlayerGame(game))) {
        game.lastEvent.targetPlayerId = game.currentPlayer;
        nextPlayer(game, playerIds, finishOrder);
    }

    // Passe Tout le Monde : tout le monde est sauté, le joueur rejoue (sauf s'il vient
    // de finir sa main : la partie continue normalement pour lui sans qu'il rejoue)
    if (playedType === "skip_all" && hand.length > 0) {
        game.currentPlayer = playerId;
    }

    if (playedType === "plus1" || playedType === "plus5" || playedType === "wild_plus2") {
        const targetId = game.currentPlayer;
        const amount = playedType === "plus5" ? 5 : (playedType === "wild_plus2" ? 2 : 1);

        game.lastEvent.targetPlayerId = targetId;
        game.lastEvent.count = drawCardsFor(game, targetId, amount);

        nextPlayer(game, playerIds, finishOrder);
    }

    // Roulette : le joueur SUIVANT pioche jusqu'à obtenir la couleur choisie par celui
    // qui a posé la carte, puis son tour est passé
    if (playedType === "roulette") {
        const targetId = game.currentPlayer;
        const targetHand = game.hands[targetId];

        let count = 0;
        while (true) {
            const drawn = drawFromDeck(game);
            if (!drawn) break;

            targetHand.push(drawn);
            count++;
            if (drawn.color === options.color) break;
        }

        delete game.unoCalled[targetId];
        delete game.unoRequired[targetId];

        game.lastEvent.targetPlayerId = targetId;
        game.lastEvent.count = count;

        nextPlayer(game, playerIds, finishOrder);
    }

    if (isWildType(playedType) && hand.length === 0) { game.lastEvent.wildPenalty = drawCardsFor(game, playerId, 2); }
    return true;
}

// ---------------------------------------------------------------------------
// AFFICHAGE
// ---------------------------------------------------------------------------

// Nom du fichier image d'une carte (sans le dossier ni l'extension)
export function getCardImageName(card) {
    switch (card.type) {
        case "number": return `${card.color}-${card.value}`;
        case "skip": return `${card.color}-skip`;
        case "skip_all": return `${card.color}-skip-all`;
        case "reverse": return `${card.color}-reverse`;
        case "plus1": return `${card.color}-plus1`;
        case "plus5": return `${card.color}-plus5`;
        case "flip": return `${card.color}-flip`;
        case "wild": return card.side === "dark" ? "wild-dark" : "wild";
        case "wild_plus2": return "wild-plus2";
        case "roulette": return "roulette";
        default: return null;
    }
}
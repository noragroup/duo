// Mode DUO personnalisé — module ES
// CONFIGURATION
const CONFIG = {
    "format": "duo-mode-config",
    "version": 1,
    "images": {
        "directory": "images/duo-infinity",
        "extension": ".webp"
    },
    "mode": {
        "name": "DUO Infinity",
        "description": "Un mode DUO dans lequel le temps d'une partie est aussi infini que le nombre de cartes que vous aurez en main!",
        "players": "Libre"
    },
    "rules": {
        "handLimit": null,
        "startingHand": 7,
        "winCondition": "empty_hand",
        "targetScore": 500,
        "stacking": "any",
        "playAfterDraw": "yes",
        "extraRules": ""
    },
    "colors": [
        {
            "id": "red",
            "name": "Rouge",
            "hex": "#ed5360"
        },
        {
            "id": "blue",
            "name": "Bleu",
            "hex": "#438ee9"
        },
        {
            "id": "green",
            "name": "Vert",
            "hex": "#38b88b"
        },
        {
            "id": "yellow",
            "name": "Jaune",
            "hex": "#e8c34d"
        }
    ],
    "cards": [
        {
            "imageId": "draw1",
            "id": "f0793033-56a0-4e30-ab8e-2c7187f7d918",
            "name": "+1 Couleur",
            "type": "action",
            "colorMode": "color",
            "color": null,
            "value": null,
            "copies": 2,
            "description": "",
            "effects": [
                {
                    "id": "05ff8868-24a3-4ef1-8234-2e304062b541",
                    "type": "draw",
                    "amount": 1,
                    "target": "next",
                    "factor": 2,
                    "colorAction": "choose",
                    "condition": "always",
                    "notes": ""
                }
            ]
        },
        {
            "imageId": "draw2",
            "id": "a9001bac-a4ef-4d55-822c-d68f6d2cf77e",
            "name": "+2 Wild",
            "type": "wild_action",
            "colorMode": "wild",
            "color": null,
            "value": null,
            "copies": 4,
            "description": "",
            "effects": [
                {
                    "id": "f0506463-c67e-4270-8774-24ef45e763f7",
                    "type": "draw",
                    "amount": 2,
                    "target": "next",
                    "factor": 2,
                    "colorAction": "choose",
                    "condition": "always",
                    "notes": ""
                }
            ]
        },
        {
            "imageId": "draw6",
            "id": "9adc8c10-0911-4fca-aab2-e13b378bbc20",
            "name": "+6",
            "type": "wild_action",
            "colorMode": "wild",
            "color": null,
            "value": null,
            "copies": 4,
            "description": "",
            "effects": [
                {
                    "id": "abe8b2a7-71a6-46f7-b1a6-4c3cc61e4200",
                    "type": "draw",
                    "amount": 6,
                    "target": "next",
                    "factor": 2,
                    "colorAction": "choose",
                    "condition": "always",
                    "notes": ""
                }
            ]
        },
        {
            "imageId": "draw8",
            "id": "461b7b0b-b17c-48da-a847-8dac78bf3652",
            "name": "+8",
            "type": "wild_action",
            "colorMode": "wild",
            "color": null,
            "value": null,
            "copies": 4,
            "description": "",
            "effects": [
                {
                    "id": "8cdef707-ff70-483f-ae1e-02ac03a56d35",
                    "type": "draw",
                    "amount": 8,
                    "target": "next",
                    "factor": 2,
                    "colorAction": "choose",
                    "condition": "always",
                    "notes": ""
                }
            ]
        },
        {
            "imageId": "draw10",
            "id": "4d499dea-dde5-4142-a7fa-5de71b1dfdfb",
            "name": "+10",
            "type": "wild_action",
            "colorMode": "wild",
            "color": null,
            "value": null,
            "copies": 4,
            "description": "",
            "effects": [
                {
                    "id": "29b2a2ef-c69f-4a73-9ce4-51c1df6fe627",
                    "type": "draw",
                    "amount": 10,
                    "target": "next",
                    "factor": 2,
                    "colorAction": "choose",
                    "condition": "always",
                    "notes": ""
                }
            ]
        },
        {
            "imageId": "double",
            "id": "7b82660c-8826-448d-b1a5-08693a5d91aa",
            "name": "x2",
            "type": "wild_action",
            "colorMode": "wild",
            "color": null,
            "value": null,
            "copies": 4,
            "description": "",
            "effects": [
                {
                    "id": "51b591df-612b-457c-b20f-4348c9fe08bd",
                    "type": "multiply",
                    "amount": 0,
                    "target": "next",
                    "factor": 2,
                    "colorAction": "choose",
                    "condition": "always",
                    "notes": ""
                }
            ]
        },
        {
            "imageId": "half",
            "id": "51dac7b2-e604-43c1-a168-abd9c523571a",
            "name": "/2",
            "type": "wild_action",
            "colorMode": "wild",
            "color": null,
            "value": null,
            "copies": 4,
            "description": "",
            "effects": [
                {
                    "id": "9087ba4e-eebe-4afc-8864-d9d32f43e6cd",
                    "type": "divide",
                    "amount": 0,
                    "target": "self",
                    "factor": 2,
                    "colorAction": "choose",
                    "condition": "always",
                    "notes": ""
                }
            ]
        },
        {
            "imageId": "target4",
            "id": "5a4fa897-4b45-4b26-bf71-410cdf8ebe83",
            "name": "+4 Ciblé",
            "type": "wild_action",
            "colorMode": "wild",
            "color": null,
            "value": null,
            "copies": 4,
            "description": "",
            "effects": [
                {
                    "id": "463dcf96-bcac-4fa8-b061-f4c0bd4ed0d0",
                    "type": "draw",
                    "amount": 4,
                    "target": "choose",
                    "factor": 2,
                    "colorAction": "choose",
                    "condition": "always",
                    "notes": ""
                }
            ]
        },
        {
            "imageId": "all-draw4",
            "id": "00ca9437-31f2-49f8-a605-a62057a9b18b",
            "name": "+4 Général",
            "type": "wild_action",
            "colorMode": "wild",
            "color": null,
            "value": null,
            "copies": 4,
            "description": "",
            "effects": [
                {
                    "id": "2d6830ee-ad66-4a61-9294-b2dea8301f48",
                    "type": "draw",
                    "amount": 4,
                    "target": "all_others",
                    "factor": 2,
                    "colorAction": "choose",
                    "condition": "always",
                    "notes": ""
                }
            ]
        },
        {
            "imageId": "replay",
            "id": "6d188117-3f55-4981-bdf4-2dda34230911",
            "name": "Replay",
            "type": "action",
            "colorMode": "color",
            "color": null,
            "value": null,
            "copies": 2,
            "description": "",
            "effects": [
                {
                    "id": "df20be65-fc5c-4ef0-b1a9-d3b2d4f91be3",
                    "type": "extra",
                    "amount": 2,
                    "target": "next",
                    "factor": 2,
                    "colorAction": "choose",
                    "condition": "always",
                    "notes": ""
                }
            ]
        },
        {
            "imageId": "replay",
            "id": "411a8d16-a589-411a-931b-2c813768920b",
            "name": "Replay Wild",
            "type": "wild_action",
            "colorMode": "wild",
            "color": null,
            "value": null,
            "copies": 4,
            "description": "",
            "effects": [
                {
                    "id": "d2374df6-69c6-41f7-b6e6-47a0bebd9701",
                    "type": "extra",
                    "amount": 2,
                    "target": "next",
                    "factor": 2,
                    "colorAction": "choose",
                    "condition": "always",
                    "notes": ""
                }
            ]
        },
        {
            "imageId": "minus1",
            "id": "16fdf7db-536b-4e1f-b1c8-1804beeef436",
            "name": "-1",
            "type": "action",
            "colorMode": "color",
            "color": null,
            "value": null,
            "copies": 2,
            "description": "",
            "effects": [
                {
                    "id": "7618c782-fed7-4937-854d-95152deb130d",
                    "type": "discard",
                    "amount": 1,
                    "target": "attacker",
                    "factor": 2,
                    "colorAction": "choose",
                    "condition": "always",
                    "notes": ""
                }
            ]
        },
        {
            "imageId": "minus1",
            "id": "7a5dd4b9-2eb0-45f0-a4a1-d63db0d4033f",
            "name": "-1 Wild",
            "type": "wild_action",
            "colorMode": "wild",
            "color": null,
            "value": null,
            "copies": 4,
            "description": "",
            "effects": [
                {
                    "id": "21124bf1-41f4-49b7-95fb-882c428c2fc4",
                    "type": "discard",
                    "amount": 1,
                    "target": "attacker",
                    "factor": 2,
                    "colorAction": "choose",
                    "condition": "always",
                    "notes": ""
                }
            ]
        },
        {
            "imageId": "minus2",
            "id": "007fcf73-db6c-4ff7-85f2-0543892971a8",
            "name": "-2",
            "type": "wild_action",
            "colorMode": "wild",
            "color": null,
            "value": null,
            "copies": 4,
            "description": "",
            "effects": [
                {
                    "id": "de5d4607-a350-4a70-bbfa-295c76edc42b",
                    "type": "discard",
                    "amount": 2,
                    "target": "attacker",
                    "factor": 2,
                    "colorAction": "choose",
                    "condition": "always",
                    "notes": ""
                }
            ]
        },
        {
            "imageId": "swap",
            "id": "2f9fc119-73ce-4139-b8b4-09fb89cdb47d",
            "name": "Échange",
            "type": "wild_action",
            "colorMode": "wild",
            "color": null,
            "value": null,
            "copies": 2,
            "description": "",
            "effects": [
                {
                    "id": "f25f4aa8-7306-4bde-b05f-5743c7a8b0e2",
                    "type": "swap_hands",
                    "amount": 2,
                    "target": "choose",
                    "factor": 2,
                    "colorAction": "choose",
                    "condition": "always",
                    "notes": ""
                }
            ]
        },
        {
            "imageId": "reverse",
            "id": "1b72f759-91c2-4ff7-ab95-8bf2447f3e40",
            "name": "Reverse Wild",
            "type": "wild_action",
            "colorMode": "wild",
            "color": null,
            "value": null,
            "copies": 4,
            "description": "",
            "effects": [
                {
                    "id": "72d9257a-d88e-4537-8ca4-02d01974fd1b",
                    "type": "reverse",
                    "amount": 2,
                    "target": "next",
                    "factor": 2,
                    "colorAction": "choose",
                    "condition": "always",
                    "notes": ""
                }
            ]
        },
        {
            "imageId": "skip",
            "id": "a161958d-0390-4331-a101-f8f30a0b55ea",
            "name": "Skip Wild",
            "type": "wild_action",
            "colorMode": "wild",
            "color": null,
            "value": null,
            "copies": 4,
            "description": "",
            "effects": [
                {
                    "id": "c0ed8b09-8634-4096-81d6-f86a7a045957",
                    "type": "skip",
                    "amount": 2,
                    "target": "next",
                    "factor": 2,
                    "colorAction": "choose",
                    "condition": "always",
                    "notes": ""
                }
            ]
        },
        {
            "imageId": "steal",
            "id": "95ba97a0-a5d6-42b9-b21e-a687b9a7d54b",
            "name": "Vol",
            "type": "wild_action",
            "colorMode": "wild",
            "color": null,
            "value": null,
            "copies": 2,
            "description": "",
            "effects": [
                {
                    "id": "70c338b2-548c-461d-9a27-dc3891924ed8",
                    "type": "steal_choice",
                    "amount": 2,
                    "target": "next",
                    "factor": 2,
                    "colorAction": "choose",
                    "condition": "always",
                    "notes": ""
                }
            ]
        },
        {
            "imageId": "eye",
            "id": "8c611caf-d5bb-477e-a72d-38eb8bf419a6",
            "name": "Oeil",
            "type": "wild_action",
            "colorMode": "wild",
            "color": null,
            "value": null,
            "copies": 2,
            "description": "",
            "effects": [
                {
                    "id": "6e3182cc-9288-4732-83be-b6107b809cf5",
                    "type": "peek",
                    "amount": 2,
                    "target": "next",
                    "factor": 2,
                    "colorAction": "choose",
                    "condition": "always",
                    "notes": ""
                }
            ]
        },
        {
            "imageId": "shield",
            "id": "baec312f-979d-404a-bde5-6e52928c6ad3",
            "name": "Bouclier",
            "type": "wild_action",
            "colorMode": "wild",
            "color": null,
            "value": null,
            "copies": 2,
            "description": "",
            "effects": [
                {
                    "id": "2b4614b0-dd52-40b0-908d-35ed166b761c",
                    "type": "protect",
                    "amount": 2,
                    "target": "next",
                    "factor": 2,
                    "colorAction": "choose",
                    "condition": "always",
                    "notes": ""
                }
            ]
        },
        {
            "imageId": "kill",
            "id": "3c696239-3e66-483d-8765-8614ba48ad03",
            "name": "Élimination",
            "type": "wild_action",
            "colorMode": "wild",
            "color": null,
            "value": null,
            "copies": 1,
            "description": "",
            "effects": [
                {
                    "id": "69da4a96-4238-446e-b805-0406b0f67946",
                    "type": "kill",
                    "amount": 0,
                    "target": "choose",
                    "factor": 2,
                    "colorAction": "choose",
                    "condition": "always",
                    "notes": ""
                }
            ]
        },
        {
            "imageId": "infinity",
            "id": "3bed582d-7843-4f8b-8a8c-a55fb07ffe56",
            "name": "Infinity",
            "type": "wild_action",
            "colorMode": "wild",
            "color": null,
            "value": null,
            "copies": 1,
            "description": "",
            "effects": [
                {
                    "id": "f4235be1-2e14-482f-8119-7980ec7e2a95",
                    "type": "instant_win",
                    "amount": 0,
                    "target": "self",
                    "factor": 2,
                    "colorAction": "choose",
                    "condition": "always",
                    "notes": ""
                }
            ]
        }
    ],
    "baseCards": [
        {
            "label": "0 COULEUR",
            "type": "number",
            "value": 0,
            "copies": 2,
            "enabled": true,
            "wild": false,
            "imageId": "0"
        },
        {
            "label": "1 COULEUR",
            "type": "number",
            "value": 1,
            "copies": 2,
            "enabled": true,
            "wild": false,
            "imageId": "1"
        },
        {
            "label": "2 COULEUR",
            "type": "number",
            "value": 2,
            "copies": 2,
            "enabled": true,
            "wild": false,
            "imageId": "2"
        },
        {
            "label": "3 COULEUR",
            "type": "number",
            "value": 3,
            "copies": 2,
            "enabled": true,
            "wild": false,
            "imageId": "3"
        },
        {
            "label": "4 COULEUR",
            "type": "number",
            "value": 4,
            "copies": 2,
            "enabled": true,
            "wild": false,
            "imageId": "4"
        },
        {
            "label": "5 COULEUR",
            "type": "number",
            "value": 5,
            "copies": 2,
            "enabled": true,
            "wild": false,
            "imageId": "5"
        },
        {
            "label": "6 COULEUR",
            "type": "number",
            "value": 6,
            "copies": 2,
            "enabled": true,
            "wild": false,
            "imageId": "6"
        },
        {
            "label": "7 COULEUR",
            "type": "number",
            "value": 7,
            "copies": 2,
            "enabled": true,
            "wild": false,
            "imageId": "7"
        },
        {
            "label": "8 COULEUR",
            "type": "number",
            "value": 8,
            "copies": 2,
            "enabled": true,
            "wild": false,
            "imageId": "8"
        },
        {
            "label": "9 COULEUR",
            "type": "number",
            "value": 9,
            "copies": 2,
            "enabled": true,
            "wild": false,
            "imageId": "9"
        },
        {
            "label": "Reverse COULEUR",
            "type": "reverse",
            "copies": 2,
            "enabled": true,
            "wild": false,
            "imageId": "reverse"
        },
        {
            "label": "Skip COULEUR",
            "type": "skip",
            "copies": 2,
            "enabled": true,
            "wild": false,
            "imageId": "skip"
        },
        {
            "label": "+2 COULEUR",
            "type": "draw2",
            "copies": 2,
            "enabled": true,
            "wild": false,
            "imageId": "draw2"
        },
        {
            "label": "+4 COULEUR",
            "type": "draw4_color",
            "copies": 2,
            "enabled": true,
            "wild": false,
            "imageId": "draw4"
        },
        {
            "label": "+4 WILD",
            "type": "draw4",
            "copies": 4,
            "enabled": true,
            "wild": true,
            "imageId": "draw4"
        },
        {
            "label": "Joker WILD",
            "type": "wild",
            "copies": 4,
            "enabled": true,
            "wild": true,
            "imageId": "wild"
        }
    ]
};

// MOTEUR DE JEU
const COLORS = CONFIG.colors.map(c=>c.id);
export const modeConfig = CONFIG;
export const RULES = { ...CONFIG.rules, handSize: CONFIG.rules.startingHand };
export const IMAGE_DIRECTORY = CONFIG.images?.directory ?? "images/";
export const IMAGE_EXTENSION = CONFIG.images?.extension ?? ".webp";

// Nom sans dossier ni extension, comme dans duo-no-mercy.js.
export function getCardImageName(card) {
    const key = card.imageKey || (card.type === "number" ? String(card.value) : ({draw4_color:"draw4", discard_all:"discard-all", skip_all:"skip-all"}[card.type] || card.type));
    return card.color ? `${card.color}-${key}` : key;
}

// Chemin complet à utiliser dans le src de l'image.
export function getCardImagePath(card) {
    const directory = IMAGE_DIRECTORY.replace(/\/+$/, "");
    return (directory ? directory + "/" : "") + getCardImageName(card) + IMAGE_EXTENSION;
}

export function isWildCard(card) { return card.color == null; }
export function getSharedState(game) {
    const { hands, ...shared } = game;
    return JSON.parse(JSON.stringify(shared));
}
export function getActivePlayers(game, playerIds = [], finishOrder = []) {
    return (game.order || playerIds).filter(id => game.hands?.[id] && !finishOrder.includes(id) && !(game.eliminated || []).includes(id));
}
export function isGameOver(game, playerIds = [], finishOrder = []) {
    return !!game.instantWinner || getActivePlayers(game, playerIds, finishOrder).length <= 1;
}
export function needsTargetChoice(game, playerId, card) {
    return getCardInteraction(card).choosePlayer;
}
export function isCardPlayable(game, playerId, card) {
    return !game.pendingDiscard && isMyTurn(game, playerId) && canPlayCard(card, game.discardPile?.at(-1), game.currentColor, game.hands?.[playerId], game.stackCount || 0);
}

export function createDeck(){
 const deck=[];
 for(const c of CONFIG.baseCards.filter(c=>c.enabled)) for(const color of c.wild?[null]:COLORS) for(let i=0;i<c.copies;i++) deck.push({id:crypto.randomUUID(),color,type:c.type,imageId:c.imageId||String(c.type==='number'?c.value:c.type),...(c.type==='number'?{value:c.value}:{})});
 for(const c of CONFIG.cards) for(const color of c.colorMode==='wild'?[null]:COLORS) for(let i=0;i<c.copies;i++) deck.push({id:crypto.randomUUID(),color,type:c.type==='number'?'number':(c.imageId||'custom_'+c.id),imageId:c.imageId||c.id,value:c.value,customId:c.id,name:c.name,description:c.description});
 for(const card of deck){card.imageKey=card.imageId;card.imageId=getCardImageName(card);card.imagePath=getCardImagePath(card);}
 return deck;
}
export function getAttackPower(card){return !card.customId ? ({draw2:2,draw4:4,draw4_color:4}[card.type]||0) : effects(card).filter(e=>e.type==='draw' && !['self','attacker'].includes(e.target) && e.condition!=='optional').reduce((n,e)=>n+Math.max(0,Number(e.amount)||0),0);}
export function canPlayCard(card,topCard,currentColor,hand,stackCount=0){if(stackCount>0)return getAttackPower(card)>0 && (CONFIG.rules.stacking!=='higher' || getAttackPower(card)>=getAttackPower(topCard));return card.color==null || card.color===currentColor || (topCard && card.type===topCard.type && (card.type!=='number'||card.value===topCard.value));}

export function shuffleDeck(deck) {
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
}

export function recycleDiscardPile(game) {
    if (game.discardPile.length <= 1) {
        return false;
    }

    const topCard = game.discardPile[game.discardPile.length - 1];
    const recycledCards = game.discardPile.slice(0, -1);

    shuffleDeck(recycledCards);

    game.deck = recycledCards;
    game.discardPile = [topCard];

    console.log("♻️ Défausse recyclée :", game.deck.length, "cartes disponibles");
    return true;
}

export function dealCards(deck, playerIds) {
    if(deck.length < playerIds.length * CONFIG.rules.startingHand + 1) throw Error("Paquet insuffisant");
    const hands = {};
    for (const playerId of playerIds) {
        hands[playerId] = [];
    }

    for (let i = 0; i < CONFIG.rules.startingHand; i++) {
        for (const playerId of playerIds) {
            hands[playerId].push(deck.pop());
        }
    }

    return {
        hands: hands,
        remainingDeck: deck
    };
}

export function createGameState(playerIds) {
    const deck = shuffleDeck(createDeck());
    const result = dealCards(deck, playerIds);

    const initialCards = [];
    let firstCard = null;

    while (result.remainingDeck.length > 0) {
        const candidate = result.remainingDeck.pop();
        if (candidate.type === "number") {
            firstCard = candidate;
            break;
        }
        initialCards.push(candidate);
    }

    if(!firstCard) firstCard=initialCards.pop();
    result.remainingDeck.push(...initialCards);
    shuffleDeck(result.remainingDeck);

    return {
        order: [...playerIds],    // ordre des places, ne change jamais (voir duo-no-mercy.js)
        hands: result.hands,
        deck: result.remainingDeck,
        discardPile: [firstCard],
        currentPlayer: playerIds[0],
        direction: 1,
        currentColor: firstCard.color || COLORS[0],
        unoCalled: {},
        unoRequired: {},
        lastDraw4Player: null,
        draw4PreviousColor: null,
        draw4TargetPlayer: null,
        protections: {},
        stackCount: 0,
        attackQueue: [],
        lastEvent: null           // dernier effet de carte, affiché en bulle à tous les joueurs
    };
}

export function isMyTurn(game, playerId) {
    return !game.instantWinner && !game.pendingDiscard && !(game.eliminated||[]).includes(playerId) && game.currentPlayer === playerId;
}

export function nextPlayer(game, playerIds, finishOrder = []) {
    const activePlayerIds = playerIds.filter(id => !finishOrder.includes(id) && !(game.eliminated || []).includes(id));
    if (activePlayerIds.length <= 1) return;

    const currentIndex = activePlayerIds.indexOf(game.currentPlayer);
    let nextIndex = currentIndex + game.direction;

    if (nextIndex >= activePlayerIds.length) nextIndex = 0;
    if (nextIndex < 0) nextIndex = activePlayerIds.length - 1;

    game.currentPlayer = activePlayerIds[nextIndex];
    game.drawnBy=null;
}

export function isTwoPlayerGame(game) {
    return Object.keys(game.hands || {}).length === 2;
}

// Cette carte demande-t-elle de choisir une couleur ?
export function needsColorChoice(card) {
    return card.color == null || effects(card).some(e=>e.type==="choose_color" && e.colorAction==="choose");
}

// Fait piocher `count` cartes à un joueur (la défausse est recyclée si la pioche est vide).
// Retourne le nombre de cartes réellement piochées.
function drawCardsFor(game, playerId, count) {
    let drawn = 0;

    for (let i = 0; i < count; i++) {
        if(CONFIG.rules.handLimit !== null && game.hands[playerId].length >= CONFIG.rules.handLimit) break;
        if (game.deck.length === 0) recycleDiscardPile(game);
        if (game.deck.length === 0) break;

        game.hands[playerId].push(game.deck.pop());
        drawn++;
    }

    delete game.unoCalled[playerId];
    delete game.unoRequired[playerId];

    return drawn;
}

// options.color : couleur choisie (obligatoire pour le Joker et le Joker +4)
export function playCard(game, playerId, cardId, playerIds, finishOrder = [], options = {}) {
    normalize(game);
    if (!isMyTurn(game, playerId)) return false;

    const hand = game.hands[playerId];
    const cardIndex = hand.findIndex(card => card.id === cardId);
    if (cardIndex === -1) return false;

    const card = hand[cardIndex];
    const topCard = game.discardPile[game.discardPile.length - 1];

    if (!canPlayCard(card, topCard, game.currentColor, hand, game.stackCount || 0)) {
        return false;
    }

    // Joker : la couleur est obligatoire (vérifiée avant de modifier quoi que ce soit)
    if (needsColorChoice(card) && !COLORS.includes(options.color)) {
        return false;
    }

    if(CONFIG.rules.playAfterDraw === "no" && game.drawnBy === playerId) return false;
    if(game.pendingDiscard) return false;
    if(card.type==='revive'){if(!(game.eliminated||[]).includes(options.targetPlayerId)||!playerIds.includes(options.targetPlayerId))return false;}else if(needsTargetChoice(game,playerId,card) && !getActivePlayers(game,playerIds,finishOrder).filter(id=>id!==playerId).includes(options.targetPlayerId)) return false;
    const special=effects(card).filter(e=>['steal_choice','peek'].includes(e.type) && (e.condition!=='optional'||options.acceptOptional));
    if(special.length && (!playerIds.includes(options.targetPlayerId)||finishOrder.includes(options.targetPlayerId)||options.targetPlayerId===playerId))return false;
    if(special.some(e=>e.type==='steal_choice')&&!game.hands[options.targetPlayerId]?.some(c=>c.id===options.targetCardId))return false;
    game.drawnBy=null;
    const previousColor = game.currentColor;

    hand.splice(cardIndex, 1);
    game.discardPile.push(card);

    if (hand.length !== 1) {
        delete game.unoRequired[playerId];
        delete game.unoCalled[playerId];
    }

    if (card.color && !needsColorChoice(card)) {
        game.currentColor = card.color;
    } else if (options.color) {
        game.currentColor = options.color;
    }

    // Événement affiché en bulle à tous les joueurs
    game.lastEvent = {
        type: card.type,
        playerId: playerId,
        color: needsColorChoice(card) ? game.currentColor : null,
        timestamp: Date.now()
    };

    if (!card.customId && card.type === "draw4" && card.color === null) {
        game.lastDraw4Player = playerId;
        game.draw4PreviousColor = previousColor;
        game.draw4TargetPlayer = null;
    }

    if (!card.customId && card.type === "reverse") {
        game.direction *= -1;
    }

    nextPlayer(game, playerIds, finishOrder);

    if (!card.customId && (card.type === "skip" || (card.type === "reverse" && getActivePlayers(game,playerIds,finishOrder).length === 2))) {
        game.lastEvent.targetPlayerId = game.currentPlayer; // le joueur dont le tour est passé
        if(card.type === "reverse" || !blocked(game,game.currentPlayer,playerId)) nextPlayer(game, playerIds, finishOrder);
    }

    if (!card.customId && (card.type === "draw2" || card.type === "draw4" || card.type === "draw4_color")) {
        const targetId = game.currentPlayer;
        if(card.type === "draw4") game.draw4TargetPlayer=targetId;
        const amount = card.type === "draw2" ? 2 : 4;

        game.lastEvent.targetPlayerId = targetId;
        if(CONFIG.rules.stacking!=="none" && CONFIG.rules.stacking!=="off"){queueAttack(game,[targetId],amount,playerId);}else if(!blocked(game,targetId,playerId)){game.lastEvent.count = drawCardsFor(game, targetId, amount);
        nextPlayer(game, playerIds, finishOrder);}else game.lastEvent.count=0;
    }

    applyEffects(game,card,playerId,playerIds,finishOrder,options);
    return true;
}

// Une attaque générale donne à chaque adversaire une possibilité de répondre.
function queueAttack(g,targets,n,self){
 const total=(g.stackCount||0)+n;
 const queue=[...new Set(targets)].filter(id=>g.hands[id] && !blocked(g,id,self));
 g.attackQueue=queue;g.stackCount=queue.length?total:0;
 if(queue.length)g.currentPlayer=queue[0];
 g.lastEvent.count=g.stackCount;g.lastEvent.targetPlayerId=queue[0]||null;
}
export function drawCard(game, playerId, hasDrawnThisTurn, playerIds=game.order, finishOrder=[]) {
    normalize(game);
    if (!isMyTurn(game, playerId)) return null;
    if (game.pendingDiscard) return null;
    if(game.stackCount>0){
        const count=game.stackCount, before=game.hands[playerId].length;
        drawCardsFor(game,playerId,count);
        const drawn=game.hands[playerId].slice(before);
        game.attackQueue=(game.attackQueue||[]).filter(id=>id!==playerId && game.hands[id] && !finishOrder.includes(id));
        if(game.attackQueue.length)game.currentPlayer=game.attackQueue[0];
        else {game.stackCount=0;nextPlayer(game,playerIds,finishOrder);}
        game.drawnBy=null;
        game.lastEvent={type:'attack_paid',playerId,count:drawn.length,timestamp:Date.now()};
        return {drawn,endsTurn:true,eliminated:false};
    }
    if (hasDrawnThisTurn) return null;

    if(CONFIG.rules.handLimit !== null && game.hands[playerId].length >= CONFIG.rules.handLimit) return null;
    if (game.deck.length === 0) {
        const recycled = recycleDiscardPile(game);
        if (!recycled) return null;
    }

    const card = game.deck.pop();
    game.hands[playerId].push(card);
    game.drawnBy=playerId;

    delete game.unoCalled[playerId];
    delete game.unoRequired[playerId];

    return card;
}
function blocked(g,id,self){if(id===self||!g.protections?.[id])return false;delete g.protections[id];(g.lastEvent.blockedTargets??=[]).push(id);return true;}
export function getCardInteraction(card){const es=effects(card);return {revive:es.some(e=>e.type==='revive'),choosePlayer:es.some(e=>e.target==='choose'||['steal_choice','peek','swap_hands','kill','revive'].includes(e.type)),chooseCard:es.some(e=>e.type==='steal_choice'),peek:es.some(e=>e.type==='peek')};}
// À appeler côté jeu autorisé, uniquement pour le joueur bénéficiaire.
export function getViewedHand(game,viewerId){const v=game.lastEvent?.view;return v?.viewerId===viewerId?(game.hands[v.targetPlayerId]||[]).map(c=>({...c})):null;}
function effects(card){if(card.type==='revive')return [{type:'revive',target:'choose'}];return CONFIG.cards.find(c=>c.id===card.customId)?.effects||[];}
function applyEffects(g,card,self,ids,finished,o){
 const active=ids.filter(id=>!finished.includes(id)&&!(g.eliminated||[]).includes(id)); const others=active.filter(id=>id!==self); const neighbor=d=>active[(active.indexOf(self)+d+active.length)%active.length];
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 const targets=e=> (e.type==='swap_hands' && o.targetPlayerId ? [o.targetPlayerId] : ({self:[self],attacker:[self],next:[neighbor(g.direction)],previous:[neighbor(-g.direction)],everyone:active,all_others:others,random:[pick(others)],choose:[o.targetPlayerId]}[e.target]||[g.currentPlayer])).filter(id=>active.includes(id));
 const take=(id,n)=>{const a=g.hands[id],out=[];while(n-->0&&a.length)out.push(a.splice(Math.floor(Math.random()*a.length),1)[0]);return out;};
 const move=(from,to,n)=>{if(from===to)return;const room=CONFIG.rules.handLimit===null?n:Math.max(0,CONFIG.rules.handLimit-g.hands[to].length);g.hands[to].push(...take(from,Math.min(n,room)));};
 let previous=null;
 function run(e){if(e.condition==='optional'&&!o.acceptOptional)return;const n=Math.max(0,Math.min(1000,Math.floor(e.amount||0)));const f=Math.max(1,Number(e.factor)||1);
 if(e.type==='reverse'){g.direction*=-1;g.currentPlayer=neighbor(g.direction);if(active.length===2){g.lastEvent.targetPlayerId=g.currentPlayer;g.currentPlayer=self;}return;}
 if(e.type==='skip'){if(!blocked(g,g.currentPlayer,self))nextPlayer(g,ids,finished);return;} if(e.type==='extra'){g.currentPlayer=self;return;}
 if(e.type==='choose_color'){const c=e.colorAction==='random'?pick(COLORS):e.colorAction==='force'?e.chosenColor:o.color;if(COLORS.includes(c))g.currentColor=c;return;}
 if(e.type==='add_self'){drawCardsFor(g,self,n);return;}
 if(e.type==='shuffle'){for(const id of active)if(!blocked(g,id,self))shuffleDeck(g.hands[id]);return;}
 if(e.type==='instant_win'){g.instantWinner=self;g.pendingDiscard=null;g.discardChoices=[];return;}
 if(e.type==='revive'){const id=o.targetPlayerId;g.eliminated=(g.eliminated||[]).filter(x=>x!==id);g.hands[id]=[];drawCardsFor(g,id,CONFIG.rules.startingHand);g.lastEvent.targetPlayerId=id;return;}
 if(e.type==='kill'){const id=o.targetPlayerId;g.lastEvent.targetPlayerId=id;if(!others.includes(id)||blocked(g,id,self))return; if(!(g.eliminated||[]).includes(id)){(g.eliminated??=[]).push(id);if(!g.reviveIntroduced){g.reviveIntroduced=true;const c={id:crypto.randomUUID(),type:"revive",imageKey:"revive",imageId:"revive",name:"Réanimation"};c.imagePath=getCardImagePath(c);g.deck.push(c);shuffleDeck(g.deck);}g.discardPile.splice(g.discardPile.length-1,0,...g.hands[id]);g.hands[id]=[];delete g.protections[id];if(g.currentPlayer===id){const remaining=active.filter(x=>!(g.eliminated||[]).includes(x));for(let i=1;i<=active.length;i++){const candidate=active[(active.indexOf(id)+g.direction*i+active.length*2)%active.length];if(remaining.includes(candidate)){g.currentPlayer=candidate;break;}}}}return;}
 if(e.type==='protect'){(g.protections??={})[self]=true;return;}
 if(e.type==='peek'||e.type==='steal_choice'){const id=o.targetPlayerId;if(!others.includes(id)||blocked(g,id,self))return;if(e.type==='peek'){g.lastEvent.view={viewerId:self,targetPlayerId:id};return;}const h=g.hands[id],i=h.findIndex(c=>c.id===o.targetCardId);if(i>=0&&(CONFIG.rules.handLimit===null||g.hands[self].length<CONFIG.rules.handLimit))g.hands[self].push(h.splice(i,1)[0]);return;}
 if(e.type==='draw' && !['self','attacker'].includes(e.target) && CONFIG.rules.stacking!=="none" && CONFIG.rules.stacking!=="off"){queueAttack(g,targets(e).filter(id=>id!==self),n,self);return;}
 for(const id of targets(e)){if(blocked(g,id,self))continue;const hand=g.hands[id];switch(e.type){case 'draw':drawCardsFor(g,id,n);break;case 'give':move(self,id,n);break;case 'take':case 'steal':move(id,self,n);break;case 'discard':queueDiscard(g,id,Math.min(n,hand.length));break;case 'multiply':drawCardsFor(g,id,Math.min(1000,Math.floor(hand.length*(f-1))));break;case 'divide':queueDiscard(g,id,hand.length-Math.floor(hand.length/f));break;case 'swap_hands':if(id!==self)[g.hands[id],g.hands[self]]=[g.hands[self],g.hands[id]];break;case 'swap_cards':if(id!==self){const k=Math.min(n,hand.length,g.hands[self].length),a=take(id,k),b=take(self,k);g.hands[id].push(...b);g.hands[self].push(...a);}break;}}
 }
 for(const e of effects(card)){if(g.instantWinner)break;if(e.type==='repeat'){if(previous)for(let i=0;i<Math.min(100,Math.max(0,e.amount||0));i++)run(previous);}else{run(e);previous=e;}}
 for(const id of active)if(g.hands[id].length!==1){delete g.unoCalled[id];delete g.unoRequired[id];}
}

// Firebase peut omettre les tableaux et objets vides.
function normalize(game) {
    for (const key of ["deck", "discardPile"]) game[key] ||= [];
    for (const key of ["hands", "unoCalled", "unoRequired", "protections"]) game[key] ||= {};
}

// Sélection de défausse : le propriétaire de la main choisit les cartes.
function queueDiscard(game, playerId, count) {
    if (!count) return;
    const queue = game.discardChoices ||= [];
    queue.push({playerId, count});
    game.pendingDiscard = queue[0];
}
export function getPendingDiscard(game) { return game.pendingDiscard || null; }
export function resolveDiscardChoice(game, playerId, cardIds) {
    normalize(game);
    const pending = game.pendingDiscard;
    if (!pending || pending.playerId !== playerId || !Array.isArray(cardIds)) return false;
    const hand = game.hands[playerId] || [];
    const count = Math.min(pending.count, hand.length);
    const selected = new Set(cardIds);
    if (selected.size !== count || cardIds.length !== count || !cardIds.every(id=>hand.some(c=>c.id===id))) return false;
    const removed = hand.filter(c=>selected.has(c.id));
    game.hands[playerId] = hand.filter(c=>!selected.has(c.id));
    game.discardPile.splice(Math.max(0,game.discardPile.length-1),0,...removed);
    delete game.unoCalled[playerId]; delete game.unoRequired[playerId];
    const queue = game.discardChoices || []; queue.shift();
    game.pendingDiscard = queue[0] || null;
    return true;
}

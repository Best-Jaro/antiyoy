
let url = "https://tinkr.tech/sdb/Antiyoyjaro/jaroyoy";
let result;
let userNameInput = ez.dom.select("#userName").at(0)
let joinButton = ez.dom.select("#join").at(0)
let bottomUiElem = ez.dom.select("#bottomUi").at(0)
let userData = ""
let gameStartButton;

async function fetchData() {
    result = await ez.request.get(url);
    // console.log(result);
    const game = ez.dom.select("#game").at(0)
    ez.dom.removeChildren(game)
    for (const hex of result.body.map) {
        if (hex.type === "impassable") {
            continue
        } else {
            ez.dom.create(game, {
                tag: "img",
                src: "https://tinkr.tech" + hex.image,
                style: {
                    position: "absolute",
                    left: hex.x + "px",
                    top: hex.y + "px",
                    height: hex.height + "px",
                    width: hex.width + "px",
                    zIndex: 0
                }
            })
            const currentHex = game.lastElementChild
            currentHex.addEventListener("click", function () {
                console.log("Clicked on hex: " + hex.x + ", " + hex.y)
            })
        }

    }

    for (const hex of result.body.map) {
        if (hex.type === "impassable") {
            continue
        } else {
            if (hex.unit_image !== null) {
                ez.dom.create(game, {
                    tag: "img",
                    src: "https://tinkr.tech" + hex.unit_image,
                    pointerEvents: "none",
                    style: {
                        position: "absolute",
                        left: (hex.x + hex.width / 2) + "px",
                        top: (hex.y + hex.height / 5) + "px",
                        transform: "translate(-50%, -50%)",
                        objectFit: "contain",
                        zIndex: 2
                    },

                })

            }
            if (hex.building_image !== null) {
                ez.dom.create(game, {
                    tag: "img",
                    src: "https://tinkr.tech" + hex.building_image,
                    style: {
                        position: "absolute",
                        left: (hex.x + hex.width / 2) + "px",
                        top: (hex.y + hex.height / 5) + "px",
                        transform: "translate(-50%, -50%)",
                        objectFit: "contain",
                        zIndex: 2,
                        pointEvents: "none"
                    }

                })
            }
        }
    }
}


function lobbyUiLoad() {
    ez.dom.create(bottomUiElem, {tag: "button", id: "gameStart", text: "Start Game", style: {fieldSizing: "content"}})
    gameStartButton = ez.dom.select("#gameStart").at(0)
    gameStartButton.addEventListener("click", startGame)
}
async function startGame() {
    let startResponse = await ez.request.post(url, {action: "start"})
    if (startResponse.body.ok === true) {
        console.log("Game started successfully")
        ez.dom.remove(gameStartButton)
    }else{
        console.log("Failed to start game")
        gameStartButton.value = "Failed to start game"
    }
}
async function joinGame() {
   let joinResponse = await ez.request.post(url, {action: "join", username: userNameInput.value})
    if (joinResponse.status === 200) {
        console.log("Joined game successfully")
        userNameInput.value = "Joined as: " + userNameInput.value
        ez.dom.remove(joinButton)
        ez.store.local.set(userData, {username: userNameInput.value, player_key: joinResponse.body.player_key})
        userNameInput.style.color = "green"
        userNameInput.disabled = true
        lobbyUiLoad()
    }else if(joinResponse.body.error === "username_taken") {
        console.log("Username is already taken")
        userNameInput.value = ""
        userNameInput.placeholder = "Username is already taken"


    }else{
        console.log("Failed to join game")
        userNameInput.value = ""
        userNameInput.placeholder = "Failed to join game"


    }
}

setInterval(fetchData, 1000)
//fetchData()
joinButton.addEventListener("click", joinGame)


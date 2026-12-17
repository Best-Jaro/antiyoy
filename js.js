
let url = "https://tinkr.tech/sdb/Antiyoyjaro/jaroyoy";
let result;
let userNameInput = ez.dom.select("#userName").at(0)
let joinButton = ez.dom.select("#join").at(0)
let bottomUiElem = ez.dom.select("#bottomUi").at(0)
let userData = ""
let gameStartButton;
let currentSelection = null

async function fetchData() {
    result = await ez.request.get(url);
    // console.log(result);
    const game = ez.dom.select("#game").at(0)1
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
            currentHex.addEventListener("click", function hexSelection() {
                console.log("Clicked on hex: " + hex.x + ", " + hex.y)
                unitMove(hex.col, hex.row, hex.unit_image)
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
                    style: {
                        position: "absolute",
                        left: (hex.x + hex.width / 2) + "px",
                        top: (hex.y + hex.height / 5) + "px",
                        transform: "translate(-50%, -50%)",
                        objectFit: "contain",
                        zIndex: 2,
                        pointerEvents: "none"
                    },

                })

            }else if (hex.building_image !== null) {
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
                        pointerEvents: "none"
                    }

                })
            }
        }
    }
}


async function unitMove(x, y, unit) {
    if (currentSelection === null && unit !== null) {
        currentSelection = {
            col: x,
            row: y
        }
    }else if(currentSelection !== null){
        let moveResponse = await ez.request.post(url, {
            action: "move",
            player_key: ez.store.local.get(userData).player_key,
            from: currentSelection,
            to: { "col": x, "row": y } })
        if (moveResponse.status === 200) {
            console.log("Move successful")
            currentSelection = null
        } else {
            console.log(moveResponse.body.error)
            currentSelection = null
        }


    }
}


function lobbyUiLoad() {
        ez.dom.create(bottomUiElem, {
            tag: "button",
            id: "gameStart",
            text: "Start Game",
            style: {fieldSizing: "content"}
        })
        gameStartButton = ez.dom.select("#gameStart").at(0)
        gameStartButton.addEventListener("click", startGame)
    }

    async function startGame() {
        let startResponse = await ez.request.post(url, {action: "start"})
        if (startResponse.body.ok === true) {
            console.log("Game started successfully")
            ez.dom.remove(gameStartButton)
        } else {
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
        } else if (joinResponse.body.error === "username_taken") {
            console.log("Username is already taken")
            userNameInput.value = ""
            userNameInput.placeholder = "Username is already taken"


        } else {
            console.log("Failed to join game")
            userNameInput.value = ""
            userNameInput.placeholder = "Failed to join game"


        }
    }

setInterval(fetchData, 5000)
//fetchData()
joinButton.addEventListener("click", joinGame)


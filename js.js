
let url = "https://tinkr.tech/sdb/Antiyoyjaro/jaroyoy";
let result = ""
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
                    width: hex.width + "px"
                }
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
                    style: {position: "absolute", left: hex.x + "px", top: hex.y + "px",objectFit: "contain", zIndex: 2}

                })

            }
            if (hex.building_image !== null) {
                ez.dom.create(game, {
                    tag: "img",
                    src: "https://tinkr.tech" + hex.building_image,
                    style: {position: "absolute", left: hex.x -5 + "px", top: hex.y -45 + "px",objectFit: "contain", zIndex:1}

                })
            }
        }
    }
}
let userNameInput = ez.dom.select("#userName").at(0)
let joinButton = ez.dom.select("#join").at(0)


async function joinGame() {
   let joinResponse = await ez.request.post(url, {action: "join", username: userNameInput.value})
    console.log(joinResponse)
}

setInterval(fetchData, 1000)
joinButton.addEventListener("click", joinGame)
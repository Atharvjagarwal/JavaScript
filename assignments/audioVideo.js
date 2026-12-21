function createMediaPlayer(type) {
    let player = document.createElement(type)
    player.controls = true

    if (type === "video") {
        player.width = 320
    }
    document.body.appendChild(player)
    let br = document.createElement("br")
    document.body.appendChild(br)
}

createMediaPlayer("video")
createMediaPlayer("video")

createMediaPlayer("audio")
createMediaPlayer("audio")
createMediaPlayer("audio")
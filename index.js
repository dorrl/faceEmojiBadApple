const videoPath = './badapple.mp4'
// 4: 3 ratio
const contentWidth = 36
const contentHeight = 27
const fontSize = 25
/**
 * recommend
 * 60, 45, 14
 * 40, 30, 21
 * 36, 27 25
 */
const pixels = ['🧔🏿', '🧔🏾', '🧑🏽', '🧑🏼', '👱🏻']

/** @type {HTMLCanvasElement} */
const videoEl = document.querySelector('video.video')
/** @type {HTMLVideoElement} */
const canvas = document.querySelector('canvas.canvas')
/** @type {CanvasRenderingContext2D} */
const ctx = canvas.getContext('2d')
/** @type {HTMLButtonElement} */
const playbtn = document.querySelector('button.play')
/** @type {HTMLDivElement} */
const contentDiv = document.querySelector('div.content')
/** @type {HTMLDivElement} */
const outDiv = document.querySelector('div.outer')
/** @type {HTMLDivElement} */
const pad = document.querySelector('div.pad')
videoEl.src = videoPath
videoEl.addEventListener('play', update)
contentDiv.style.fontSize = `${fontSize}px`

const pixelDiv = []
const pixelCount = []
for (let i = 0; i < pixels.length; i++) {
    const div = document.createElement('div')
    div.style.fontSize = `${fontSize}px`
    div.textContent = `${pixels[i]} 0`
    pad.appendChild(div)
    pixelDiv.push(div)
    pixelCount.push(0)
}
let spgstdiv = document.createElement('div')
spgstdiv.textContent = 'Special Guests'
spgstdiv.style.fontSize = `${fontSize}px`
spgstdiv.style.fontWeight = `500`
pad.appendChild(spgstdiv)

const prevLine = new Array(contentWidth).fill(0)
const prevPiece = new Array(contentHeight).fill(prevLine)
function play() {
    playbtn.style.display = 'none'
    outDiv.style.display = 'flex'
    videoEl.play()
}

function update() {
    // change canvas state
    ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height)

    // get each pixels
    let text = ''
    for (let y = 0; y < contentHeight; y++) {
        for (let x = 0; x < contentWidth; x++) {
            const bright = getBright(x, y)
            const index = Math.floor(bright * (pixels.length / 256))
            text += pixels[index]
            if (videoEl.currentTime > 0 && !videoEl.ended) pixelCount[index] += 1
            // if (prevPiece[y][x] != index) {
            //     pixelCount[index] += 1
            //     prevPiece[y][x] = index
            // }
        }
        text += '<br>'
    }
    contentDiv.innerHTML = text
    
    // counter
    for (let i = 0; i < pixels.length; i++) pixelDiv[i].textContent = `${pixels[i]} ${pixelCount[i]}`
    requestAnimationFrame(update)
}

function getBright(x, y) {
    const startX = x * (canvas.width / contentWidth)
    const startY = y * (canvas.height / contentHeight)
    let brightSum = 0
    const imgData = ctx.getImageData(startX, startY, (canvas.width / contentWidth), (canvas.height / contentHeight)).data
    for (let i = 0; i < imgData.length; i += 4) {
        brightSum += imgData[i]
        brightSum += imgData[i + 1]
        brightSum += imgData[i + 2]
    }
    brightSum = Math.round(brightSum / (imgData.length * 3 / 4))
    return brightSum
}

/** @type {HTMLDivElement} */
const warn = document.querySelector('div.warn')
/** @type {HTMLDivElement} */
const wrapper = document.querySelector('div.wrapper')
// wrapper.style.display = 'none'

setTimeout(() => {
    warn.style.transition = 'opacity 1s'
    warn.style.opacity = 1
}, 0)
setTimeout(() => {
    warn.style.opacity = 0
}, 3000)
setTimeout(() => {
    wrapper.style.opacity = 0
}, 4000)
setTimeout(() => {
    wrapper.style.display = 'none'
}, 5000)
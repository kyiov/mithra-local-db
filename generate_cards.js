import { createCanvas } from 'canvas'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const OUT_DIR = path.join(__dirname, 'uno')

if (!fs.existsSync(OUT_DIR)) {
    fs.mkdirSync(OUT_DIR, { recursive: true })
}

const getCardColor = (c) => {
    if (c === 'red') return '#ff3333'
    if (c === 'green') return '#22cc22'
    if (c === 'blue') return '#3333ff'
    if (c === 'yellow') return '#ffcc00'
    return '#111111' // Wild/Black
}

function drawRoundedRect(ctx, x, y, width, height, radius) {
    ctx.beginPath()
    ctx.moveTo(x + radius, y)
    ctx.lineTo(x + width - radius, y)
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius)
    ctx.lineTo(x + width, y + height - radius)
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
    ctx.lineTo(x + radius, y + height)
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius)
    ctx.lineTo(x, y + radius)
    ctx.quadraticCurveTo(x, y, x + radius, y)
    ctx.closePath()
}

async function generateCard(color, value, type) {
    const w = 120
    const h = 180
    const canvas = createCanvas(w, h)
    const ctx = canvas.getContext('2d')
    const radius = 12
    const bgColor = getCardColor(color)

    // 1. Draw outer white border
    ctx.fillStyle = '#ffffff'
    drawRoundedRect(ctx, 0, 0, w, h, radius)
    ctx.fill()

    // 2. Draw inner colored card background
    ctx.fillStyle = bgColor
    const border = 6
    drawRoundedRect(ctx, border, border, w - (border * 2), h - (border * 2), radius - 4)
    ctx.fill()

    // 3. Draw center white oval
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.ellipse(w / 2, h / 2, w / 2 - 12, h / 4.5, Math.PI / 6, 0, 2 * Math.PI)
    ctx.fill()

    // 4. Draw center value text
    ctx.fillStyle = bgColor
    let centerText = value
    if (type === 'wild') centerText = 'WILD'
    if (type === 'wild4') centerText = '+4'
    if (type === 'skip') centerText = 'SKIP'
    if (type === 'reverse') centerText = 'REV'

    let fontSize = 38
    if (centerText.length > 3) fontSize = 24
    if (centerText.length > 4) fontSize = 20
    ctx.font = `bold ${fontSize}px sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(centerText, w / 2, h / 2)

    // 5. Draw corner symbols
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 16px sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'

    let cornerText = value
    if (type === 'wild') cornerText = 'W'
    if (type === 'wild4') cornerText = '+4'
    if (type === 'skip') cornerText = 'S'
    if (type === 'reverse') cornerText = 'R'

    ctx.fillText(cornerText, 20, 25)
    ctx.fillText(cornerText, w - 20, h - 25)

    // 6. Draw rainbow border for Wild cards
    if (color === 'wild') {
        ctx.save()
        const grad = ctx.createLinearGradient(0, 0, w, h)
        grad.addColorStop(0, '#ff3333')
        grad.addColorStop(0.25, '#ffff33')
        grad.addColorStop(0.5, '#33ff33')
        grad.addColorStop(0.75, '#3333ff')
        grad.addColorStop(1, '#ff33ff')
        
        ctx.strokeStyle = grad
        ctx.lineWidth = 4
        drawRoundedRect(ctx, border, border, w - (border * 2), h - (border * 2), radius - 4)
        ctx.stroke()
        ctx.restore()
    }

    const buffer = canvas.toBuffer('image/png')
    const fileName = `${color}_${type === 'number' ? value : type}.png`
    fs.writeFileSync(path.join(OUT_DIR, fileName), buffer)
}

async function main() {
    const colors = ['red', 'green', 'blue', 'yellow']
    
    for (const color of colors) {
        for (let i = 0; i <= 9; i++) {
            await generateCard(color, String(i), 'number')
        }
        await generateCard(color, 'S', 'skip')
        await generateCard(color, 'R', 'reverse')
        await generateCard(color, '+2', 'draw2')
    }

    await generateCard('wild', 'W', 'wild')
    await generateCard('wild', '+4', 'wild4')
    
    console.log('Successfully generated all UNO cards!')
}

main().catch(console.error)

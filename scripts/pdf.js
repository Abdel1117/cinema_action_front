// Mise en page des PDF du kit du candidat (src/assets/Data/kit.js), avec pdfkit.
// Une page A4 imprimable en noir et blanc : le titre en Anton comme sur le site, le texte en Archivo,
// des filets d'un point, des cases et des lignes à remplir à la main.

import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import PDFDocument from 'pdfkit'

// pdfkit n'intègre pas les polices WOFF2 : on prend les WOFF des mêmes paquets Fontsource.
const font = (pkg, file) => fs.readFileSync(fileURLToPath(new URL(`../node_modules/@fontsource/${pkg}/files/${file}`, import.meta.url)))
const FONTS = {
    display: font('anton', 'anton-latin-400-normal.woff'),
    text: font('archivo', 'archivo-latin-400-normal.woff'),
    strong: font('archivo', 'archivo-latin-600-normal.woff'),
}

const INK = '#0a0a0a'
const GRAPHITE = '#525252'
const CONTROL = '#6b6b6b'
const RULE = '#d4d4d4'

const PAGE = { top: 56, bottom: 72, left: 56, right: 56 }

export function renderPdf(document, { festival, provisional }) {
    const doc = new PDFDocument({
        size: 'A4',
        margins: PAGE,
        bufferPages: true,
        lang: 'fr-FR',
        displayTitle: true,
        info: { Title: document.title, Subject: document.subtitle, Author: festival, Creator: festival },
    })
    doc.registerFont('display', FONTS.display)
    doc.registerFont('text', FONTS.text)
    doc.registerFont('strong', FONTS.strong)

    const chunks = []
    doc.on('data', (chunk) => chunks.push(chunk))
    const done = new Promise((resolve, reject) => {
        doc.on('end', () => resolve(Buffer.concat(chunks)))
        doc.on('error', reject)
    })

    const x = PAGE.left
    const width = doc.page.width - PAGE.left - PAGE.right
    const bottom = () => doc.page.height - PAGE.bottom

    // Passe à la page suivante si le bloc ne tient pas.
    const ensure = (height) => {
        if (doc.y + height > bottom()) {
            doc.addPage()
            doc.y = PAGE.top
        }
    }
    const space = (pt) => {
        doc.y += pt
    }
    const text = (str, options = {}) => {
        const { face = 'text', size = 10, color = INK, at = x, w = width, ...rest } = options
        doc.font(face).fontSize(size).fillColor(color).text(str, at, doc.y, { width: w, lineGap: 2.5, ...rest })
    }
    const height = (str, { face = 'text', size = 10, w = width } = {}) =>
        doc.font(face).fontSize(size).heightOfString(str, { width: w, lineGap: 2.5 })
    const hline = (y, color = RULE, weight = 0.5, from = x, to = x + width) => {
        doc.moveTo(from, y).lineTo(to, y).lineWidth(weight).strokeColor(color).stroke()
    }
    const box = (bx, by, size) => {
        doc.rect(bx, by, size, size).lineWidth(0.75).strokeColor(INK).stroke()
    }
    // Un libellé suivi d'une ligne à remplir jusqu'à « to ».
    const fieldLine = (label, y, from, to) => {
        doc.font('text').fontSize(9.5)
        const labelW = doc.widthOfString(label)
        doc.y = y
        text(label, { size: 9.5, color: GRAPHITE, at: from, w: labelW + 2, lineBreak: false })
        hline(y + 11, CONTROL, 0.5, from + labelW + 6, to)
    }

    // En-tête
    doc.y = PAGE.top
    text(festival.toUpperCase(), { face: 'display', size: 10, characterSpacing: 0.5 })
    space(22)
    // Anton : les capitales accentuées montent haut, l'interligne doit leur laisser la place.
    text(document.title.toUpperCase(), { face: 'display', size: 30, lineGap: 8 })
    space(2)
    text(document.subtitle, { size: 11, color: GRAPHITE })
    space(14)
    hline(doc.y, INK, 1)
    space(18)

    for (const block of document.blocks) {
        if (block.note) {
            const h = height(block.note, { size: 9, w: width - 20 })
            ensure(h + 24)
            const top = doc.y
            doc.rect(x, top, width, h + 16).lineWidth(0.75).strokeColor(CONTROL).stroke()
            doc.y = top + 8
            text(block.note, { size: 9, color: GRAPHITE, at: x + 10, w: width - 20 })
            doc.y = top + h + 16
            space(14)
        } else if (block.h) {
            // Un intertitre ne reste jamais seul en bas de page.
            ensure(70)
            space(10)
            text(block.h, { face: 'strong', size: 12 })
            space(6)
        } else if (block.p) {
            ensure(Math.min(height(block.p), 40))
            text(block.p)
            space(8)
        } else if (block.list) {
            for (const item of block.list) {
                ensure(height(item, { w: width - 16 }))
                const top = doc.y
                text('–', { w: 12 })
                doc.y = top
                text(item, { at: x + 16, w: width - 16 })
                space(4)
            }
            space(6)
        } else if (block.rows) {
            const termW = 150
            if (block.title) {
                ensure(60)
                text(block.title, { face: 'strong', size: 10 })
                space(4)
            }
            hline(doc.y, INK, 0.75)
            for (const [term, value] of block.rows) {
                const h = Math.max(height(term, { size: 9.5, w: termW - 12 }), height(value, { w: width - termW }))
                ensure(h + 12)
                const top = doc.y + 6
                doc.y = top
                text(term, { size: 9.5, color: GRAPHITE, w: termW - 12 })
                doc.y = top
                text(value, { at: x + termW, w: width - termW })
                doc.y = top + h + 6
                hline(doc.y)
            }
            space(12)
        } else if (block.checks) {
            if (block.title) {
                ensure(60)
                space(6)
                text(block.title, { face: 'strong', size: 11 })
                space(6)
            }
            for (const item of block.checks) {
                const h = height(item, { w: width - 22 })
                ensure(h + 8)
                const top = doc.y
                box(x, top + 1.5, 9)
                text(item, { at: x + 20, w: width - 20 })
                doc.y = Math.max(doc.y, top + 12)
                space(6)
            }
            space(4)
        } else if (block.fields) {
            for (const field of block.fields) {
                const lines = field.lines || 1
                ensure(26 * lines + 6)
                const top = doc.y
                fieldLine(field.label, top + 8, x, x + width)
                for (let l = 1; l < lines; l += 1) hline(top + 19 + 26 * l, CONTROL, 0.5)
                doc.y = top + 26 * lines
            }
            space(10)
        } else if (block.choice) {
            const { label, options } = block.choice
            ensure(30)
            const top = doc.y + 4
            doc.font('text').fontSize(9.5)
            doc.y = top
            text(label, { size: 9.5, color: GRAPHITE, w: width, lineBreak: false })
            let cx = x + doc.font('text').fontSize(9.5).widthOfString(label) + 16
            for (const option of options) {
                box(cx, top + 0.5, 9)
                doc.y = top
                text(option, { at: cx + 15, w: 200, lineBreak: false })
                cx += 15 + doc.font('text').fontSize(10).widthOfString(option) + 22
            }
            doc.y = top + 22
            space(6)
        } else if (block.signature) {
            // « Fait à … », « Le … » à gauche, le cadre de signature à droite.
            ensure(124)
            space(10)
            const top = doc.y
            const colW = (width - 32) / 2
            const sigX = x + colW + 32
            fieldLine('Fait à', top + 22, x, x + colW)
            fieldLine('Le', top + 52, x, x + colW)
            doc.y = top
            text(block.signature, { size: 9.5, color: GRAPHITE, at: sigX, w: colW })
            const boxTop = doc.y + 6
            doc.rect(sigX, boxTop, colW, 84).lineWidth(0.75).strokeColor(CONTROL).stroke()
            doc.y = boxTop + 84 + 10
        }
    }

    // Pied de page : document, mention provisoire et numéro de page.
    const range = doc.bufferedPageRange()
    for (let i = 0; i < range.count; i += 1) {
        doc.switchToPage(range.start + i)
        // Écrire dans la marge du bas sans que pdfkit ouvre une nouvelle page.
        doc.page.margins.bottom = 0
        const y = doc.page.height - 44
        hline(y - 8, RULE, 0.5)
        const left = `${festival} · ${document.title}${provisional ? ' · document provisoire' : ''}`
        doc.font('text').fontSize(8).fillColor(GRAPHITE)
        doc.text(left, x, y, { width: width - 60, lineBreak: false })
        doc.text(`${i + 1} / ${range.count}`, x + width - 60, y, { width: 60, align: 'right', lineBreak: false })
        doc.page.margins.bottom = PAGE.bottom
    }

    doc.end()
    return done
}

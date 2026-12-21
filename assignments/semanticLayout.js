let header = document.createElement("header")
let title = document.createElement("h1")
title.textContent = "My Website"
header.appendChild(title)

let nav = document.createElement("nav")
let homeLink = document.createElement("a")
homeLink.href = "#home"
homeLink.textContent = "Home"

let aboutLink = document.createElement("a")
aboutLink.href = "#about"
aboutLink.textContent = "About"

nav.appendChild(homeLink)
nav.appendChild(document.createTextNode(" | "))
nav.appendChild(aboutLink)
header.appendChild(nav)
document.body.appendChild(header)

let main = document.createElement("main")

let section = document.createElement("section")
section.id = "home"
let sectionTitle = document.createElement("h2")
sectionTitle.textContent = "Welcome"
section.appendChild(sectionTitle)

let article = document.createElement("article")
let articleTitle = document.createElement("h3")
articleTitle.textContent = "About This Page"
let articleText = document.createElement("p")
articleText.textContent = "This page demonstrates a semantic HTML layout."
article.appendChild(articleTitle)
article.appendChild(articleText)
section.appendChild(article)
main.appendChild(section)

let about = document.createElement("section")
about.id = "about"
let aboutTitle = document.createElement("h2")
aboutTitle.textContent = "About"
let aboutText = document.createElement("p")
aboutText.textContent = "Semantic elements describe the purpose of each part of a page."
about.appendChild(aboutTitle)
about.appendChild(aboutText)
main.appendChild(about)

let aside = document.createElement("aside")
let asideTitle = document.createElement("h2")
asideTitle.textContent = "Related Information"
let asideText = document.createElement("p")
asideText.textContent = "Use elements such as header, nav, main, section, article, aside, and footer."
aside.appendChild(asideTitle)
aside.appendChild(asideText)
main.appendChild(aside)

document.body.appendChild(main)

let footer = document.createElement("footer")
let footerText = document.createElement("p")
footerText.textContent = "Copyright 2026 My Website"
footer.appendChild(footerText)
document.body.appendChild(footer)
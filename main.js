let ulWebsite = document.getElementById("website-ul")
let uls = document.getElementById("uls")


let title = document.getElementById("title")
let pTitle = document.getElementById("pTitle")

let mainImg = document.getElementById("main-img")
let purpleIcon = document.getElementById("purple-icon")
let blueIcon = document.getElementById("blue-icon")
let categories = document.getElementById("categories")
let card1 = document.getElementById("card1")

let mainImg2 = document.getElementById("main-img-2")
let title2 = document.getElementById("title2")
let pTitle2 = document.getElementById("pTitle2")
let blueIcon2 = document.getElementById("blue-icon-2")
let purpleIcon2 = document.getElementById("purple-icon-2")
let card2 = document.getElementById("card2")
let categories2 = document.getElementById("categories2")

let mainImg3 = document.getElementById("main-img-3")
let title3 = document.getElementById("title3")
let pTitle3 = document.getElementById("pTitle3")
let blueIcon3 = document.getElementById("blue-icon-3")
let purpleIcon3 = document.getElementById("purple-icon-3")
let card3 = document.getElementById("card3")
let categories3 = document.getElementById("categories3")

let mainImg4 = document.getElementById("main-img-4")
let title4 = document.getElementById("title4")
let pTitle4 = document.getElementById("pTitle4")
let blueIcon4 = document.getElementById("blue-icon-4")
let purpleIcon4 = document.getElementById("purple-icon-4")
let card4 = document.getElementById("card4")
let categories4 = document.getElementById("categories4")

let mainImg5 = document.getElementById("main-img5")
let blueIcon5 = document.getElementById("images-card5")
let categories5 = document.getElementById("categories5")
let card5 = document.getElementById("card5")
let chart5 = document.getElementById("chart5")
let purpleIcon5 = document.getElementById("purple-icon5")
let title5 = document.getElementById("title5")
let pTitle5 = document.getElementById("pTitle5")

let btnX = document.getElementById("btn-x")
let paragraph = document.getElementById("paragraph")

let nameGit = document.getElementById("name-git")


let nextStep = document.getElementById("next-step1")
let rightContent = document.getElementById("right-content")
let businesDetails = document.getElementById("Busines-details")

let inputbusines = document.getElementById("input-busines")
let spanType1 = document.getElementById("span-type1")
let backBusines1 = document.getElementById("back-busines1")
let type1 = document.getElementById("type1")
let details = document.getElementById("details")
let nextStep2 = document.getElementById("next-step2")

let businesOwner = document.getElementById("busines-owner")
let spanType2 = document.getElementById("span-type2")
let owner = document.getElementById("owner")
let backBusines2 = document.getElementById("back-busines2")
let submit = document.getElementById("submit")

let businesFinish = document.getElementById("busines-finish")
let finish = document.getElementById("finish")
let spanType3 = document.getElementById("span-type3")

let card = document.getElementById("card")
let card_1 = document.getElementById("card_1")
let card_2 = document.getElementById("card_2")
let card_3 = document.getElementById("card_3")
let card_4 = document.getElementById("card_4")
let card_5 = document.getElementById("card_5")



onscroll = function () {
    if (scrollY >= 640) {
        ulWebsite.style.width = "100%"
        ulWebsite.style.height = "13vh"
        ulWebsite.style.position = "fixed"
        ulWebsite.style.top = "10px"
        ulWebsite.style.background = "red"

    } else if (scrollY <= 639) {
        ulWebsite.style.position = "relative"
        ulWebsite.style.bottom = "0"
    }

    /////////////////////////////////////////////////////////////////////

    if (scrollY >= 550) {

        mainImg.style.opacity = "1"
        mainImg.style.marginTop = "-250px"
        mainImg.style.marginLeft = "-50px"
        mainImg.style.transition = "1s"

        purpleIcon.style.marginTop = "-420px"
        purpleIcon.style.transitionDelay = "1s"
        purpleIcon.style.opacity = "1"

    } else {
        mainImg.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
        purpleIcon.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
    }

    if (scrollY >= 550) {
        title.style.opacity = 1
        title.style.transition = "1s"
        title.style.marginTop = "10px"

        pTitle.style.opacity = 1
        pTitle.style.transition = "2.5s"
        pTitle.style.marginTop = "20px"

        categories.style.opacity = 1
        categories.style.transition = "1s"
        categories.style.marginRight = "-150px"

        card1.style.opacity = 1
        card1.style.transition = "1s"
        card1.style.marginRight = "-120px"
    } else {
        title.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
        pTitle.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
        categories.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
        card1.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
    }

    if (scrollY >= 550) {
        blueIcon.style.opacity = 1
        blueIcon.style.transition = "1.5s"
        blueIcon.style.marginTop = "-50px"
        blueIcon.style.marginLeft = "85px"
    } else {
        blueIcon.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
    }

    if (scrollY >= 960) {
        mainImg2.style.transition = "1.5s"
        mainImg2.style.marginTop = "100px"
        mainImg2.style.marginLeft = "30px"
        mainImg2.style.opacity = "1"

        title2.style.transition = "1.5s"
        title2.style.marginTop = "70px"
        title2.style.opacity = "1"

        pTitle2.style.transition = "2.5s"
        pTitle2.style.marginTop = "30px"
        pTitle2.style.opacity = "1"

        blueIcon2.style.transition = "1.5s"
        blueIcon2.style.marginTop = "-70px"
        blueIcon2.style.marginLeft = "50px"
        blueIcon2.style.opacity = "1"

        purpleIcon2.style.transition = "1.5s"
        purpleIcon2.style.marginTop = "70px"
        purpleIcon2.style.opacity = "1"

        card2.style.transition = "2s"
        card2.style.marginRight = "70px"
        card2.style.opacity = "1"

        categories2.style.transition = ".5s"
        categories2.style.marginTop = "70px"
        categories2.style.opacity = "1"

    } else {
        mainImg2.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
        title2.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
        pTitle2.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
        blueIcon2.style.cssText = `
        opacity: 0;
        transition: .7s;
        `

        purpleIcon2.style.cssText = `
        opacity: 0;
        transition: .7s;
        `

        card2.style.cssText = `
        opacity: 0;
        transition: .7s;
        `

        categories2.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
    }


    if (scrollY >= 1710) {
        title3.style.transition = "1.5s"
        title3.style.marginTop = "-70px"
        title3.style.opacity = "1"

        pTitle3.style.transition = "1.5s"
        pTitle3.style.marginTop = "30px"
        pTitle3.style.opacity = "1"

        mainImg3.style.transition = "1.5s"
        // mainImg3.style.marginTop = "-150px"
        mainImg3.style.marginLeft = "-50px"
        mainImg3.style.opacity = "1"

        categories3.style.transition = "1.5s"
        categories3.style.marginTop = "120px"
        categories3.style.marginRight = "-70px"
        categories3.style.opacity = "1"

        purpleIcon3.style.transition = "1.5s"
        purpleIcon3.style.marginTop = "-290px"
        purpleIcon3.style.marginRight = "-70px"
        purpleIcon3.style.opacity = "1"

        blueIcon3.style.transition = "1.5s"
        blueIcon3.style.marginTop = "-30px"
        blueIcon3.style.opacity = "1"
    } else {
        title3.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
        pTitle3.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
        mainImg3.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
        categories3.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
        purpleIcon3.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
        blueIcon3.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
    }

    if (scrollY >= 2170) {
        mainImg4.style.transition = "1s"
        mainImg4.style.marginLeft = "30px"
        mainImg4.style.opacity = "1"

        purpleIcon4.style.transition = "1.5s"
        purpleIcon4.style.marginTop = "350px"
        purpleIcon4.style.opacity = "1"

        card4.style.transition = "1.5s"
        card4.style.marginTop = "-150px"
        card4.style.opacity = "1"

        blueIcon4.style.transition = "1.5s"
        blueIcon4.style.marginRight = "50px"
        blueIcon4.style.opacity = "1"

        title4.style.transition = "1s"
        title4.style.marginTop = "270px"
        title4.style.opacity = "1"

        pTitle4.style.transition = "1s"
        pTitle4.style.opacity = "1"
    } else {
        blueIcon4.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
        mainImg4.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
        card4.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
        purpleIcon4.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
        title4.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
        pTitle4.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
    }

    if (scrollY >= 2783) {
        mainImg5.style.marginLeft = "-50px"
        mainImg5.style.transition = "1s"
        mainImg5.style.opacity = "1"

        blueIcon5.style.transition = "1s"
        blueIcon5.style.opacity = "1"
        // blueIcon5.style.marginLeft = "-20px"

        categories5.style.transition = "1.3s"
        categories5.style.opacity = "1"
        categories5.style.marginLeft = "-20px"

        card5.style.transition = "1.6s"
        card5.style.opacity = "1"
        card5.style.left = "-5px"

        chart5.style.transition = "1s"
        chart5.style.opacity = "1"
        chart5.style.right = "270px"

        purpleIcon5.style.transition = "1s"
        purpleIcon5.style.opacity = "1"
        purpleIcon5.style.bottom = "-20px"

        title5.style.opacity = 1
        title5.style.transition = "1s"
        title5.style.marginTop = "-70px"

        pTitle5.style.opacity = 1
        pTitle5.style.transition = "1s"
        pTitle5.style.marginTop = "40px"

    } else {
        blueIcon5.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
        mainImg5.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
        card5.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
        purpleIcon5.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
        title5.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
        pTitle5.style.cssText = `
        opacity: 0;
        transition: .7s;
        `

        categories5.style.cssText = `
        opacity: 0;
        transition: .7s;
        `
    }

}

// btnX.onclick = function () {
//     paragraph.style.display = "block"
//     paragraph.style.transitionDelay = "1s"
//     paragraph.style.height = "auto"
//     paragraph.style.opacity = "1"
// }

// btnX()

nextStep.onclick = function () {
    businesDetails.style.display = "block"
    rightContent.style.display = "none"
    spanType1.style.background = "#ff1dbd"
    type1.style.background = "#ff1dbd"
    details.style.borderColor = "#ff1dbd"
}

backBusines1.onclick = function () {
    businesDetails.style.display = "none"
    rightContent.style.display = "block"
    spanType1.style.background = "#4845997c"
    type1.style.background = "var(--color-primary)"
    details.style.borderColor = "#4845997c"
    details.style.background = "var(--color-primary)"
}

nextStep2.onclick = function () {
    businesDetails.style.display = "none"
    businesOwner.style.display = "block"
    spanType2.style.background = "#ff1dbd"
    details.style.background = "#ff1dbd"
    owner.style.borderColor = "#ff1dbd"
}

backBusines2.onclick = function () {
    businesDetails.style.display = "block"
    businesOwner.style.display = "none"
    spanType2.style.background = "#4845997c"
    owner.style.background = "inherit"
    owner.style.borderColor = "#4845997c"
}

submit.onclick = function () {
    businesOwner.style.display = "none"
    owner.style.background = "#ff1dbd"
    businesFinish.style.display = "block"
    finish.style.background = "#ff1dbd"
    spanType3.style.background = "#ff1dbd"
}





card.onclick = function () {
    card.style.borderColor = "#2e83ff"
    card_1.style.borderColor = "#2e82ff44"
    card_2.style.borderColor = "#2e82ff44"
    card_3.style.borderColor = "#2e82ff44"
    card_4.style.borderColor = "#2e82ff44"
    card_5.style.borderColor = "#2e82ff44"
}

card_1.onclick = function () {
    card_1.style.borderColor = "#2e83ff"
    card.style.borderColor = "#2e82ff44"
    card_2.style.borderColor = "#2e82ff44"
    card_3.style.borderColor = "#2e82ff44"
    card_4.style.borderColor = "#2e82ff44"
    card_5.style.borderColor = "#2e82ff44"
}

card_2.onclick = function () {
    card_2.style.borderColor = "#2e83ff"
    card.style.borderColor = "#2e82ff44"
    card_1.style.borderColor = "#2e82ff44"
    card_3.style.borderColor = "#2e82ff44"
    card_4.style.borderColor = "#2e82ff44"
    card_5.style.borderColor = "#2e82ff44"
}

card_3.onclick = function () {
    card_3.style.borderColor = "#2e83ff"
    card.style.borderColor = "#2e82ff44"
    card_1.style.borderColor = "#2e82ff44"
    card_2.style.borderColor = "#2e82ff44"
    card_4.style.borderColor = "#2e82ff44"
    card_5.style.borderColor = "#2e82ff44"
}

card_4.onclick = function () {
    card_4.style.borderColor = "#2e83ff"
    card.style.borderColor = "#2e82ff44"
    card_1.style.borderColor = "#2e82ff44"
    card_2.style.borderColor = "#2e82ff44"
    card_3.style.borderColor = "#2e82ff44"
    card_5.style.borderColor = "#2e82ff44"
}

card_5.onclick = function () {
    card_5.style.borderColor = "#2e83ff"
    card.style.borderColor = "#2e82ff44"
    card_1.style.borderColor = "#2e82ff44"
    card_2.style.borderColor = "#2e82ff44"
    card_4.style.borderColor = "#2e82ff44"
    card_3.style.borderColor = "#2e82ff44"
}
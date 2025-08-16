window.addEventListener("DOMContentLoaded", () =>{
    //TABS
    const tabs = document.querySelectorAll('.tabheader__item'),
        tabContents = document.querySelectorAll('.tab_content'),
        tabParents = document.querySelector('.tabheader__items')

    function hideTabContents() {
        tabContents.forEach(tabContent => {
            tabContent.classList.add('hide')
            tabContent.classList.remove('show')
        })

        tabs.forEach(tab => {
            tab.classList.remove('tabheader__item_active')
        })
    }

    function showContent(index = 0) {
        tabContents[index].classList.add('show', 'fade')
        tabContents[index].classList.remove('hide')
        tabs[index].classList.add('tabheader__item_active')
    }

    hideTabContents()
    showContent()

    tabParents.addEventListener('click', event => {
        const target = event.target

        if(target && target.classList.contains("tabheader__item")) {
            tabs.forEach((tab, index) => {
                if(target === tab) {
                    hideTabContents()
                    showContent(index)
                }
            })
        }
    })



    //LOADER

    const loaderWrapper = document.querySelector('.loader-wrapper')

    setTimeout(() =>{
        loaderWrapper.style.display = 'none'
    }, 1000)

    //Timer

    const deadLine = '2025-31-12'

    function getTimeRemaining(endtime) {
        let days, hours, minutes, seconds
        const time = Date.parse(endtime) - Date.parse(new Date())
            
        if(time <= 0){
            days = 0
            hours = 0
            minutes = 0 
            seconds = 0
        }else{
            days = Math.floor(time / (1000 * 60 * 60 * 24)),
            hours = Math.floor((time / (1000 * 60 *60)) % 24),
            minutes = Math.floor((time / (1000 * 60))%60),
            seconds = Math.floor((time / 1000) % 60)
        }
            
        return{
            totalTime: time,
            days,
            hours,
            minutes,
            seconds
        }
    }

    function formatNumber(number){
        if(number >= 0 && number < 10) {
            return `0${number}`
        }else{
            return number
        }
    }


    function setClock(selector, endtime) {
        const timer = document.querySelector(selector),
            days = timer.querySelector('#days'),
            hours = timer.querySelector('#hours'),
            minutes = timer.querySelector('#minutes'),
            seconds = timer.querySelector('#seconds'),
            timeInterval = setInterval(updateClock, 1000)

        updateClock()
        
        function updateClock() {
            const time = getTimeRemaining(endtime)

            days.textContent = formatNumber(time.days)
            hours.textContent = formatNumber(time.hours)
            minutes.textContent = formatNumber(time.minutes)
            seconds.textContent = formatNumber(time.seconds)

            if (time.totalTime <= 0) {
                clearInterval(timeInterval)
            }
        }
    }


    setClock(".timer", deadLine)

// Modal

const modalOpenBtns = document.querySelectorAll('[data-modal]'),
    modal = document.querySelector('.modal'),
    modalClose = document.querySelector('[data-modal-close]')

    function openModal(){
        modal.classList.add('show', 'fade')
        modal.classList.remove('hide')
        document.body.style.overflow = 'hidden'
        clearInterval(modalTimerId)
    }

    function closeModal() {
        modal.classList.add('hide')
        modal.classList.remove('show')
        document.body.style.overflow = ''
    }

    modalOpenBtns.forEach(btn => {
        btn.addEventListener('click', openModal)
    })

    modalClose.addEventListener('click', closeModal)

    modal.addEventListener('click', (even) => {
        if(even.target === modal) {
            closeModal()
        }
    })

    document.addEventListener('keydown', (even) => {
        if(even.code === "Escape" && modal.classList.contains('show')){
            closeModal()
        }
    })


const modalTimerId = setTimeout(openModal, 4000)

//  Class

class OfferMenu {
    constructor(src, alt, title, descr, discout, sale, parentSelector) {
        this.src = src
        this.alt = alt
        this.title = title
        this.descr = descr
        this.discout = discout
        this.sale = sale
        this.parent = document.querySelector(parentSelector)
        this.formatToUSD()
    }

    formatToUSD() {
        this.discout = this.discout.toLocaleString("en-US", {style:"currency", currency:"USD"})
        this.sale = this.sale.toLocaleString("en-US", {style:"currency", currency:"USD"})
    }

    render(){
        const element = document.createElement('div')
        element.innerHTML = `
            <img src="${this.src}" alt="${this.alt}">
            <div>
              <h3>${this.title}</h3>
              <p>${this.descr}</p>
              <p><del>${this.discout}</del> <span class="primary-text">${this.sale}</span></p>
            </div>
        `

        this.parent.append(element)
    }
}

const offers = [
    {
        src:"./img/offer1.png",
        alt:"Quattro Pasta",
        title:"Quattro Pasta",
        descr:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nam, quibusdam.",
        discout:55,
        sale:20,
    },
    {
        src:"./img/offer2.png",
        alt:"Vegertarian Pasta",
        title:"Vegertarian Pasta",
        descr:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nam, quibusdam.",
        discout:30,
        sale:15,
    },
    {
        src:"./img/offer3.png",
        alt:"Gluten-Free Pasta",
        title:"Gluten-Free Pasta",
        descr:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nam, quibusdam.",
        discout:50,
        sale:25,
    }
]
    

offers.forEach(offer => {
    new OfferMenu (
        offer.src,
        offer.alt,
        offer.title,
        offer.descr,
        offer.discout,
        offer.sale,
        ".offers-items"
).render()
})

//  FORM

const form = document.querySelector('form'),
    telegramBotToken = '8419118994:AAHvLlm05xS8WoUC9w3E28-PphvNSh5IRdw'

const message = {
    loading: 'Loading...', 
    success: 'Thanks for contacting with uc',
    failure: 'something went wrong'
}

form.addEventListener('submit', e => {
    e.preventDefault()

    const statusMessage = document.createElement('div')
    statusMessage.textContent = message.loading

    form.append(statusMessage)

    const formData = new FormData(form)

    const object = {}
    formData.forEach((value, key) => {
        object[key] = value
    })

    const json = JSON.stringify(object)

    fetch(`https://api.telegram.org/bot${telegramBotToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json'},
        body: JSON.stringify({
            text: `Name: ${object.name}. Phone: ${object.phone}`
        })
    })
    .then(() => (statusMessage.textContent = message.success))
    .catch(() =>(statusMessage.textContent = message.failure))
    .finally(() => {
        setTimeout(() => {}, 2000)
    })
})









})










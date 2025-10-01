const watch = document.getElementById("watch")

setInterval (() => {
    const date = new Date()
    let time = date.toLocaleTimeString()
    watch.textContent = time
    },1000 )
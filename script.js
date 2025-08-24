const btn = document.getElementsByClassName('btn')
function music(name){
    switch(name){
        case 'w':
            let sound1 = new Audio('./sound/crash.mp3')
            sound1.play()
            break
        case 'a':
            let sound2 = new Audio('./sound/kick-bass.mp3')
            sound2.play()
            break
        case 's':
            let sound3 = new Audio('./sound/snare.mp3')
            sound3.play()
            break
        case 'd':
            let sound4 = new Audio('./sound/tom-1.mp3')
            sound4.play()
            break
        case 'j':
            let sound5 = new Audio('./sound/tom-2.mp3')
            sound5.play()
            break
        case 'k':
            let sound6 = new Audio('./sound/tom-3.mp3')
            sound6.play()
            break
        case 'l':
            let sound7 = new Audio('./sound/tom-4.mp3')
            sound7.play()
            break
    }
}

for (let i = 0; i < btn.length; i++){
    btn[i].addEventListener('click', function(){
        music(btn[i].innerHTML)
    })
  
}
document.addEventListener('keypress', function(event){
    music(event.key)
    console.log(event);
})


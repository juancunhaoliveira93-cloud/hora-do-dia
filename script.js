function carregar(){
    var msg = document.getElementById(`msg`)
    var img = document.getElementById(`imagem`)
    var data = new Date()
    var hora = data.getHours()
    msg.innerHTML = `Agora são ${hora} horas`
    if (hora >= 0 && hora <12){
        //bom dia
        img.src = `img/manha.jpeg`
        document.body.style.background = `#efe49d`
    } else if (hora >= 12 && hora < 18){
        // boa tarde
        img.src = `img/tarde.jpeg`
        document.body.style.background = `#e9bd6d`
    }else{
        //boa noite
        img.src = `img/noite.jpeg`
        document.body.style.background = `#022849`
    }
}
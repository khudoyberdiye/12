function add() {
    //bu consoleda chiqadi
    let inp = document.querySelector(".form-control")
    console.log(inp.value);
    //bu ikkala joydaham chiqadi\
    if (inp.value) {
        let list = document.querySelector(".list")
        let li = document.createElement("li")
        li.innerHTML = inp.value
        list.append(li)
        inp.value = ""
    }else{
        alert("nimadir yoz tiiiit")
    }
}

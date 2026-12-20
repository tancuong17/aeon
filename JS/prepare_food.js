let bentogateriyaki = localStorage.getItem("bentogateriyaki");
let mixaoomusoba = localStorage.getItem("mixaoomusoba");
let xoibatbuu = localStorage.getItem("xoibatbuu");
let okonomihaisan = localStorage.getItem("okonomihaisan");
if (bentogateriyaki != null) {
    $("#a").val(bentogateriyaki);
    $("#a1").html((bentogateriyaki * 1).toFixed(2) + " cái");
    $("#a2").html((bentogateriyaki * 1).toFixed(2) + " cái");
}
else
    $("#a").val(0);
if (mixaoomusoba != null)  {
    $("#b").val(mixaoomusoba);
    $("#b1").html((mixaoomusoba * 60).toFixed(2) + " gram");
    $("#b2").html((mixaoomusoba * 10).toFixed(2) + " gram");
    $("#b3").html((mixaoomusoba * 24).toFixed(2) + " gram");
}
else
    $("#b").val(0);
if (xoibatbuu != null)  {
    $("#c").val(xoibatbuu);
    $("#c1").html((xoibatbuu * 8.7).toFixed(2) + " gram");
    $("#c2").html((xoibatbuu * 2).toFixed(2) + " gram");
    $("#c3").html((xoibatbuu * 20).toFixed(2) + " gram");
    $("#c4").html((xoibatbuu * 2).toFixed(2) + " gram");
}
else
    $("#c").val(0);
if (okonomihaisan != null){
    $("#d").val(okonomihaisan);
    $("#d1").html((okonomihaisan * 125).toFixed(2) + " gram");
    $("#d2").html((okonomihaisan * 4.2).toFixed(2) + " gram");
    $("#d3").html((okonomihaisan * 4).toFixed(2) + " gram");
    $("#d4").html((okonomihaisan * 12).toFixed(2) + " gram");
    $("#d5").html((okonomihaisan * 0.5).toFixed(2) + " gram");
}
else
    $("#d").val(0);
function changeQuantity(element, value) {
    if (element == "a") {
        localStorage.setItem("bentogateriyaki", value.target.value);
        $("#" + element + "1").html((value.target.value).toFixed(2) + " cái");
        $("#" + element + "2").html((value.target.value).toFixed(2) + " cái");
    }
    else if (element == "b"){
        localStorage.setItem("mixaoomusoba", value.target.value);
        $("#" + element + "1").html((value.target.value * 60).toFixed(2) + " gram");
        $("#" + element + "2").html((value.target.value * 10).toFixed(2) + " gram");
        $("#" + element + "3").html((value.target.value * 24).toFixed(2) + " gram");
    }
    else if (element == "c"){
        localStorage.setItem("xoibatbuu", value.target.value);
        $("#" + element + "1").html((value.target.value * 8.7).toFixed(2) + " gram");
        $("#" + element + "2").html((value.target.value * 2).toFixed(2) + " gram");
        $("#" + element + "3").html((value.target.value * 20).toFixed(2) + " gram");
        $("#" + element + "4").html((value.target.value * 2).toFixed(2) + " gram");
    }
    else{
        localStorage.setItem("okonomihaisan", value.target.value);
        $("#" + element + "1").html((value.target.value * 125).toFixed(2) + " gram");
        $("#" + element + "2").html((value.target.value * 4.2).toFixed(2) + " gram");
        $("#" + element + "3").html((value.target.value * 4).toFixed(2) + " gram");
        $("#" + element + "4").html((value.target.value * 12).toFixed(2) + " gram");
        $("#" + element + "5").html((value.target.value * 0.5).toFixed(2) + " gram");
    }
}
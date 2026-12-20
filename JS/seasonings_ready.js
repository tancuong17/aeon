let bentogateriyaki = localStorage.getItem("bentogateriyaki");
let mixaoomusoba = localStorage.getItem("mixaoomusoba");
let xoibatbuu = localStorage.getItem("xoibatbuu");
let okonomihaisan = localStorage.getItem("okonomihaisan");
if (bentogateriyaki != null) {
    $("#e").val(bentogateriyaki);
    $("#e1").html((bentogateriyaki * 13).toFixed(2) + " gram");
}
else
    $("#e").val(0);
if (mixaoomusoba != null)  {
    $("#f").val(mixaoomusoba);
    $("#f1").html((mixaoomusoba * 60).toFixed(2) + " gram");
    $("#f2").html((mixaoomusoba * 10).toFixed(2) + " quả");
}
else
    $("#f").val(0);
if (xoibatbuu != null)  {
    $("#g").val(xoibatbuu);
    $("#g1").html((xoibatbuu * 2).toFixed(2) + " gram");
    $("#g2").html((xoibatbuu * 2).toFixed(2) + " gram");
    $("#g3").html((xoibatbuu * 1).toFixed(2) + " gram");
    $("#g4").html((xoibatbuu * 0.3).toFixed(2) + " gram");
    $("#g5").html((xoibatbuu * 6.7).toFixed(2) + " gram");
    $("#g6").html((xoibatbuu * 1.3).toFixed(2) + " gram");
    $("#g7").html((xoibatbuu * 1.3).toFixed(2) + " gram");
    $("#g8").html((xoibatbuu * 1).toFixed(2) + " gram");
}
else
    $("#g").val(0);
if (okonomihaisan != null){
    $("#d").val(okonomihaisan);
    $("#d1").html((okonomihaisan * 33.3).toFixed(2) + " gram");
    $("#d2").html((okonomihaisan * 33.3).toFixed(2) + " gram");
    $("#d3").html((okonomihaisan * 1).toFixed(2) + " quả");
}
else
    $("#d").val(0);
function changeQuantity(element, value) {
    if (element == "a") {
        localStorage.setItem("comchientoitrung", value.target.value);
        $("#" + element + "1").html((value.target.value * 0.23).toFixed(2) + " gram");
        $("#" + element + "2").html((value.target.value * 0.72).toFixed(2) + " gram");
        $("#" + element + "3").html((value.target.value * 1.1).toFixed(2) + " gram");
        $("#" + element + "4").html((value.target.value * 2.86).toFixed(2) + " gram");
        $("#" + element + "5").html((value.target.value * 0.43).toFixed(2) + " gram");
        $("#" + element + "6").html((value.target.value * 2.86).toFixed(2) + " gram");
    }
    else if (element == "b"){
        localStorage.setItem("gaxoimo", value.target.value);
        $("#" + element + "1").html((value.target.value * 8).toFixed(2) + " gram");
        $("#" + element + "2").html((value.target.value * 12).toFixed(2) + " gram");
        $("#" + element + "3").html((value.target.value * 2).toFixed(2) + " gram");
        $("#" + element + "4").html((value.target.value * 10).toFixed(2) + " gram");
        $("#" + element + "5").html((value.target.value * 6).toFixed(2) + " gram");
        $("#" + element + "6").html((value.target.value * 2).toFixed(2) + " gram");
    }
    else if (element == "c"){
        localStorage.setItem("bentochahan", value.target.value);
        $("#" + element + "1").html((value.target.value * 1.67).toFixed(2) + " gram");
        $("#" + element + "2").html((value.target.value * 0.67).toFixed(2) + " gram");
        $("#" + element + "3").html((value.target.value * 6.56).toFixed(2) + " gram");
        $("#" + element + "4").html((value.target.value * 0.28).toFixed(2) + " quả");
        $("#" + element + "5").html((value.target.value * 1.67).toFixed(2) + " gram");
    }
    else if (element == "d"){
        localStorage.setItem("okonomihaisan", value.target.value);
        $("#" + element + "1").html((value.target.value * 33.3).toFixed(2) + " gram");
        $("#" + element + "2").html((value.target.value * 33.3).toFixed(2) + " gram");
        $("#" + element + "3").html((value.target.value * 1).toFixed(2) + " quả");
    }
    else if (element == "e"){
        localStorage.setItem("bentogateriyaki", value.target.value);
        $("#" + element + "1").html((value.target.value * 13).toFixed(2) + " gram");
    }
    else if (element == "f"){
        localStorage.setItem("mixaoomusoba", value.target.value);
        $("#" + element + "1").html((value.target.value * 60).toFixed(2) + " gram");
        $("#" + element + "2").html((value.target.value * 10).toFixed(2) + " quả");
    }
    else if (element == "g"){
        localStorage.setItem("xoibatbuu", value.target.value);
        $("#" + element + "1").html((value.target.value * 2).toFixed(2) + " gram");
        $("#" + element + "2").html((value.target.value * 2).toFixed(2) + " gram");
        $("#" + element + "3").html((value.target.value * 1).toFixed(2) + " gram");
        $("#" + element + "4").html((value.target.value * 0.3).toFixed(2) + " gram");
        $("#" + element + "5").html((value.target.value * 6.7).toFixed(2) + " gram");
        $("#" + element + "6").html((value.target.value * 1.3).toFixed(2) + " gram");
        $("#" + element + "7").html((value.target.value * 1.3).toFixed(2) + " gram");
        $("#" + element + "8").html((value.target.value * 1).toFixed(2) + " gram");
    }
    else{
        localStorage.setItem("xoitrang", value.target.value);
        $("#" + element + "1").html((value.target.value * 0.5).toFixed(2) + " gram");
        $("#" + element + "2").html((value.target.value * 8).toFixed(2) + " gram");
    }
}
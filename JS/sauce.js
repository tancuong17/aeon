function changeQuantity(element, value) {
    if (element == "a") {
        $("#" + element + "1").html(((value.target.value / 26) * 140).toFixed(2) + " gram");
        $("#" + element + "2").html(((value.target.value / 26) * 3).toFixed(2) + " gram");
        $("#" + element + "3").html(((value.target.value / 26) * 5).toFixed(2) + " gram");
        $("#" + element + "4").html(((value.target.value / 26) * 60).toFixed(2) + " gram");
        $("#" + element + "5").html(((value.target.value / 26) * 1000).toFixed(2) + " gram");
        $("#" + element + "6").html(((value.target.value / 26) * 90).toFixed(2) + " gram");
        $("#" + element + "7").html(((value.target.value / 26) * 30).toFixed(2) + " gram");
    }
    else if (element == "b"){
        $("#" + element + "1").html((((value.target.value / 2) / 50) * 1312).toFixed(2) + " gram");
        $("#" + element + "2").html((((value.target.value / 2) / 50) * 292).toFixed(2) + " gram");
        $("#" + element + "3").html((((value.target.value / 2) / 50) * 44).toFixed(2) + " gram");
        $("#" + element + "4").html((((value.target.value / 2) / 50) * 145).toFixed(2) + " gram");
        $("#" + element + "5").html((((value.target.value / 2) / 50) * 11.7).toFixed(2) + " gram");
        $("#" + element + "6").html((((value.target.value / 2) / 50) * 12.5).toFixed(2) + " gram");
    }
}
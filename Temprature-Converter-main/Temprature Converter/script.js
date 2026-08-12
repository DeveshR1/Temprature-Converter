const calculatetemp = ()=>
{
    const input = document.getElementById("temp").value;
    const select = document.getElementById("tempdiff");
    const option = select.options[select.selectedIndex].value;

    if(option === "")
    {
        alert("Please select the temprature");
    }else if(option === "cel")
    {
        showResult(celtofah(input), "Fahrenheit");
    }else{
        showResult(fahtocel(input), "Celcius");
    }
}

const calculatetemp = ()=>
{
    const tempInput = document.getElementById("temp");
    const select = document.getElementById("tempdiff");
    const show = document.getElementById("show");

    if(!tempInput || !select || !show)
    {
        console.error("Temperature converter: required element(s) missing from the page");
        alert("Something went wrong loading the converter. Please refresh the page.");
        return;
    }

    const showError = (message)=>
    {
        show.textContent = ` ${message} `;
        alert(message);
    }

    const option = select.value;
    const input = parseFloat(tempInput.value);

    const celtofah = (cel)=>
    {
        let fah = Math.round((cel * 9/5) + 32);
        return fah;
    }

    const fahtocel = (fah)=>
    {
        let cel = Math.round((fah - 32) * 5/9);
        return cel;
    }

    if(option === "")
    {
        showError("Please select the temprature");
        return;
    }

    if(tempInput.value.trim() === "" || Number.isNaN(input))
    {
        showError("Please enter a valid number");
        return;
    }

    let result;

    if(option === "cel")
    {
        result = celtofah(input);
        show.innerHTML = ` ${result} °Fahrenheit `;
    }else{
        result = fahtocel(input);
        show.innerHTML = ` ${result} °Celcius `;
    }
}

// const calculate2 = ()=>
// {
//     const input = document.getElementById("temp").value;
//     const select = document.getElementById("tempdiff");
//     const option = tempdiff.options[select.selectedIndex].value;
    
//     const celtofah = (cel)=>
//     {
//         let fah = Math.round((cel * 9/5) + 32);
//         return fah;
//     }

//     const fahtocel = (fah)=>
//     {
//         let cel = Math.round((fah - 32) * 5/9);
//         return cel;
//     }

//     let result;

//     if(option === "")
//     {
//         alert("Please select the temprature");
//     }else if(option === "cel")
//     {
//         result = celtofah(input);
//         document.getElementById("show").innerHTML = ` ${result} °Fahrenheit `;
//     }else{
//         result = fahtocel(input);
//         document.getElementById("show").innerHTML = ` ${result} °Celcius `;
//     }
// }
 
// const calculate3 = ()=>
// {
//     const input = document.getElementById("temp").value;
//     const select = document.getElementById("tempdiff");
//     const option = tempdiff.options[select.selectedIndex].value;
    
//     const celtofah = (cel)=>
//     {
//         let fah = Math.round((cel * 9/5) + 32);
//         return fah;
//     }

//     const fahtocel = (fah)=>
//     {
//         let cel = Math.round((fah - 32) * 5/9);
//         return cel;
//     }

//     let result;

//     if(option === "")
//     {
//         alert("Please select the temprature");
//     }else if(option === "cel")
//     {
//         result = celtofah(input);
//         document.getElementById("show").innerHTML = ` ${result} °Fahrenheit `;
//     }else{
//         result = fahtocel(input);
//         document.getElementById("show").innerHTML = ` ${result} °Celcius `;
//     }
// }
 
 
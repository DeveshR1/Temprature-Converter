const celtofah = (cel) => Math.round((cel * 9/5) + 32);

const fahtocel = (fah) => Math.round((fah - 32) * 5/9);

const showResult = (value, unit) =>
{
    document.getElementById("show").innerHTML = ` ${value} °${unit} `;
}

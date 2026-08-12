/**
 * @jest-environment jsdom
 */

const { celtofah, fahtocel, calculatetemp } = require("../Temprature-Converter-main/Temprature Converter/script.js");

describe("celtofah", () => {
    test("converts 0°C to 32°F", () => {
        expect(celtofah(0)).toBe(32);
    });

    test("converts 100°C to 212°F", () => {
        expect(celtofah(100)).toBe(212);
    });

    test("converts negative temperatures", () => {
        expect(celtofah(-40)).toBe(-40);
    });

    test("rounds fractional results to the nearest integer", () => {
        expect(celtofah(37)).toBe(99); // 98.6 rounds to 99
    });

    test("handles numeric strings (DOM input values)", () => {
        expect(celtofah("25")).toBe(77);
    });
});

describe("fahtocel", () => {
    test("converts 32°F to 0°C", () => {
        expect(fahtocel(32)).toBe(0);
    });

    test("converts 212°F to 100°C", () => {
        expect(fahtocel(212)).toBe(100);
    });

    test("converts negative temperatures", () => {
        expect(fahtocel(-40)).toBe(-40);
    });

    test("rounds fractional results to the nearest integer", () => {
        expect(fahtocel(100)).toBe(38); // 37.78 rounds to 38
    });

    test("handles numeric strings (DOM input values)", () => {
        expect(fahtocel("50")).toBe(10);
    });
});

describe("celtofah and fahtocel round trip", () => {
    test("converting back and forth returns the original value for exact conversions", () => {
        expect(fahtocel(celtofah(20))).toBe(20);
        expect(celtofah(fahtocel(50))).toBe(50);
    });
});

describe("calculatetemp", () => {
    const setUpDom = (inputValue, selectedValue) => {
        document.body.innerHTML = `
            <form class="container" id="tempcalc">
                <input type="number" id="temp">
                <select name="tempdiff" id="tempdiff">
                    <option value="">Select temprature to convert</option>
                    <option value="cel">°Celcius</option>
                    <option value="fah">°Fahrenheit</option>
                </select>
                <span id="show"> </span>
            </form>
        `;
        document.getElementById("temp").value = inputValue;
        document.getElementById("tempdiff").value = selectedValue;
    };

    beforeEach(() => {
        jest.spyOn(window, "alert").mockImplementation(() => {});
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    test("converts Celsius input to Fahrenheit and displays the result", () => {
        setUpDom("100", "cel");
        calculatetemp();
        expect(document.getElementById("show").innerHTML).toBe(" 212 °Fahrenheit ");
        expect(window.alert).not.toHaveBeenCalled();
    });

    test("converts Fahrenheit input to Celsius and displays the result", () => {
        setUpDom("32", "fah");
        calculatetemp();
        expect(document.getElementById("show").innerHTML).toBe(" 0 °Celcius ");
        expect(window.alert).not.toHaveBeenCalled();
    });

    test("alerts when no conversion option is selected", () => {
        setUpDom("25", "");
        calculatetemp();
        expect(window.alert).toHaveBeenCalledWith("Please select the temprature");
        expect(document.getElementById("show").innerHTML).toBe(" ");
    });

    test("handles negative input values", () => {
        setUpDom("-40", "cel");
        calculatetemp();
        expect(document.getElementById("show").innerHTML).toBe(" -40 °Fahrenheit ");
    });
});

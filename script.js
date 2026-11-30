const container = document.getElementById("array-container");
const speedInput = document.getElementById("speed");
let array = [];

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function getDelay() {
    return 310 - parseInt(speedInput.value);
}

function toggleButtons(state) {
    document.querySelectorAll("button").forEach(btn => btn.disabled = state);
}

function generateArray(size = 30) {
    container.innerHTML = "";
    array = [];
    for (let i = 0; i < size; i++) {
        let val = Math.floor(Math.random() * 250) + 20;
        array.push(val);
        const bar = document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = `${val}px`;
        container.appendChild(bar);
    }
}

async function bubbleSort() {
    toggleButtons(true);
    const bars = document.getElementsByClassName("bar");
    for (let i = 0; i < array.length; i++) {
        for (let j = 0; j < array.length - i - 1; j++) {
            bars[j].style.background = "#f43f5e";
            bars[j + 1].style.background = "#f43f5e";
            await sleep(getDelay());

            if (array[j] > array[j + 1]) {
                [array[j], array[j + 1]] = [array[j + 1], array[j]];
                bars[j].style.height = `${array[j]}px`;
                bars[j + 1].style.height = `${array[j + 1]}px`;
            }
            bars[j].style.background = "#38bdf8";
            bars[j + 1].style.background = "#38bdf8";
        }
        bars[array.length - i - 1].style.background = "#22c55e";
    }
    toggleButtons(false);
}

async function selectionSort() {
    toggleButtons(true);
    const bars = document.getElementsByClassName("bar");
    for (let i = 0; i < array.length; i++) {
        let minIdx = i;
        bars[minIdx].style.background = "#eab308";
        for (let j = i + 1; j < array.length; j++) {
            bars[j].style.background = "#f43f5e";
            await sleep(getDelay());
            if (array[j] < array[minIdx]) {
                bars[minIdx].style.background = "#38bdf8";
                minIdx = j;
                bars[minIdx].style.background = "#eab308";
            } else {
                bars[j].style.background = "#38bdf8";
            }
        }
        [array[i], array[minIdx]] = [array[minIdx], array[i]];
        bars[i].style.height = `${array[i]}px`;
        bars[minIdx].style.height = `${array[minIdx]}px`;
        bars[minIdx].style.background = "#38bdf8";
        bars[i].style.background = "#22c55e";
    }
    toggleButtons(false);
}

async function insertionSort() {
    toggleButtons(true);
    const bars = document.getElementsByClassName("bar");
    bars[0].style.background = "#22c55e";
    for (let i = 1; i < array.length; i++) {
        let key = array[i];
        let j = i - 1;
        bars[i].style.background = "#eab308";
        await sleep(getDelay());
        while (j >= 0 && array[j] > key) {
            bars[j].style.background = "#f43f5e";
            array[j + 1] = array[j];
            bars[j + 1].style.height = `${array[j + 1]}px`;
            j--;
            await sleep(getDelay());
            for (let k = 0; k <= i; k++) bars[k].style.background = "#22c55e";
        }
        array[j + 1] = key;
        bars[j + 1].style.height = `${key}px`;
        bars[i].style.background = "#22c55e";
    }
    toggleButtons(false);
}

generateArray();

const container = document.getElementById("array-container");
const stage = document.getElementById("stage");
const speedInput = document.getElementById("speed");
const viewBtn = document.getElementById("view-toggle");
let array = [];
let is3D = true;

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function getDelay() {
    return 310 - parseInt(speedInput.value);
}

function toggleButtons(state) {
    document.querySelectorAll("button").forEach(btn => btn.disabled = state);
}

function toggle3DView() {
    is3D = !is3D;
    stage.classList.toggle("stage-3d", is3D);
    container.classList.toggle("bars-3d", is3D);
    viewBtn.textContent = is3D ? "3D View: ON" : "3D View: OFF";
}

function generateArray(size = 28) {
    container.innerHTML = "";
    array = [];
    for (let i = 0; i < size; i++) {
        let val = Math.floor(Math.random() * 240) + 25;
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
            bars[j].style.background = "";
            bars[j + 1].style.background = "";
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
                bars[minIdx].style.background = "";
                minIdx = j;
                bars[minIdx].style.background = "#eab308";
            } else {
                bars[j].style.background = "";
            }
        }
        [array[i], array[minIdx]] = [array[minIdx], array[i]];
        bars[i].style.height = `${array[i]}px`;
        bars[minIdx].style.height = `${array[minIdx]}px`;
        bars[minIdx].style.background = "";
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

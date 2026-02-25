const sliders = document.querySelectorAll('input[type="range"]');
const color = document.querySelectorAll('input[type="color"]');
const copyContent = document.getElementById('copy-content');
// const btnCopy = document.getElementById('btn-copy');

sliders.forEach(slider => {
    slider.addEventListener('input', generateBoxShadow);
});

color.forEach(colors => {
    colors.addEventListener('input', generateBoxShadow);
});

function btnCopy() {
    copyContent.select();
    document.execCommand('copy');
    alert('Code copié');
}

function generateBoxShadow() {
    let X = sliders[0].value;
    let Y = sliders[1].value;
    let blurShadow = sliders[2].value;
    let spreadShadow = sliders[3].value;

    let colorShadow = color[0].value;

    copyContent.value = `box-shadow: ${X}px ${Y}px ${blurShadow}px ${spreadShadow}px ${colorShadow};`;

    document.getElementById('box').style.cssText = copyContent.value;

}

generateBoxShadow();
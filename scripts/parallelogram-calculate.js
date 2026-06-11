function calculateParallelogramArea(){
    const paralleleogramInput = document.getElementById('parallelogram-base');
    const paralleleogramText = paralleleogramInput.value;
    const base = parseFloat(paralleleogramText);
    console.log(base)


    const paralleleogramInputHeight = document.getElementById('parallelogram-height');
    const paralleleogramTextHeight = paralleleogramInputHeight.value;
    const height = parseFloat(paralleleogramTextHeight);
    console.log(height);

    const calculareAreOfParallelogram = base * height;


    const area = document.getElementById('para-area');
    area.innerText = calculareAreOfParallelogram;
}
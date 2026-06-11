function calculateRectangleArea(){
    // get length of the rectangle
    const lenghtInput = document.getElementById('rectangle-length');
    const lengthText = lenghtInput.value;
    const length  = parseFloat(lengthText);
    console.log(length);

    // get width of the rectangle
    const widthInput = document.getElementById('rectangle-width')
    const widthText  = widthInput.value;
    const width = parseFloat(widthText)
    console.log(width);

    // Calculate Rectangle Area
    const area = length * width;
    console.log('Area of the Rectangle is:', area);

    // display rectangle area
    const rectangleSpan = document.getElementById('rectangle-area')
    rectangleSpan.innerHTML = area
}
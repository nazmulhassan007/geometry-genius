function rhombusCalculareArea(){
    const rhombusInput = document.getElementById('rhombus-base');
    const rhombusText  = rhombusInput.value;
    const dCal = parseInt(rhombusText);


    const rhombusInputd = document.getElementById('rhombus-height');
    const rhombusTextd  = rhombusInputd.value;
    const dCald = parseInt(rhombusTextd);

    const area = 0.5 * dCal * dCald /2;

    const calcu = document.getElementById('rhombus-area');
    calcu.innerText = area;
}
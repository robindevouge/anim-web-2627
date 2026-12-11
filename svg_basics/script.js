const line = document.querySelector('.line');
const lineLength = line.getTotalLength();

console.log(lineLength);

line.style.strokeDasharray = lineLength;
line.style.strokeDashoffset = lineLength;

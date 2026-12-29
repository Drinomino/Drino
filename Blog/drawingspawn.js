var sound = document.getElementById("myAudio");

const nextButton = document.getElementById("nextButton");
nextButton.addEventListener("click", displayRandomImage);
// nextButton.addEventListener("mouseenter", spriteChange);

function getRandomImage() {
  const images = ['postits-03.png','postits-04.png', 'postits-05.png', 'postits-06.png', 'postits-07.png', 'postits-08.png', 'postits-09.png', 'postits-10.png', 'postits-11.png'];
  const image = images[Math.floor(Math.random() * images.length)];

  return image;
}


function displayRandomImage() {
  const htmlImage = document.getElementById("randomImage");
  htmlImage.src = getRandomImage();
  playAudio();

}

// function spriteChange(){

// }

function playAudio() { 
  sound.play(); 
} 

displayRandomImage();
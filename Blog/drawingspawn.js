var sound = document.getElementById("myAudio");

const nextButton = document.getElementById("nextButton");
nextButton.addEventListener("click", displayRandomImage);

function getRandomImage() {
  const images = ['ant.png', 'toast.png', 'Butt_home_orange.png'];
  const image = images[Math.floor(Math.random() * images.length)];

  return image;
}


function displayRandomImage() {
  const htmlImage = document.getElementById("randomImage");
  htmlImage.src = getRandomImage();
  playAudio();

}

function playAudio() { 
  sound.play(); 
} 

displayRandomImage();
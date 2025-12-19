const message = `I don’t even know if you’ll ever read this.\nBut if you do… I just want you to know, I really feel sad see u mad with me :<\n\nAku ngerasa bersalah banget sama yang aku lakuin ampe bikin kamu bete, kamu ngomong ga bete tapi keliatan sayangg\n\nAku bener-bener bersalah banget, semoga kamu baca surat ini yaa\n\nSemoga dengan surat ini kamu mau maafin aku ya :)’So maafin aku ya cantikkk :<’ I really miss u :(`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}
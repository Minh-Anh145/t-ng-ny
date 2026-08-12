let noButtonClickCount = 0;
let noButtonState = 0;

document.getElementById("gifContainer").style.display = "block";

document.getElementById("siBtn").addEventListener("click", function () {
  document.getElementById("sadGifContainer").style.display = "none";
  document.getElementById("sadGifContainer1").style.display = "none";
  document.getElementById("sadGifContainer2").style.display = "none";
  document.getElementById("gifContainer").style.display = "none";
  document.getElementById("happyGifContainer").style.display = "block";

  document.getElementById("question").style.display = "none";
  document.getElementById("siBtn").style.display = "none";
  document.body.classList.add("bg-green");
  document.getElementById("noBtn").style.display = "none";

  document.getElementById("messageContainer").style.display = "block";
  document.getElementById("messageContainer").innerHTML =
    "Anh biết là em sẽ đồng ý làm người yêu anh mà<33";

  setTimeout(function () {
    document.getElementById("happyGifContainer").style.display = "none";
    document.getElementById("happyGifContainer2").style.display = "block";
  }, 1000);

  setTimeout(function () {
    document.getElementById("happyGifContainer2").style.display = "none";
    document.getElementById("happyGifContainer3").style.display = "block";
  }, 2000);
  setTimeout(function () {
    document.getElementById("happyGifContainer3").style.display = "none";
    document.getElementById("happyGifContainer4").style.display = "block";
  }, 3000);

  // Chuẩn bị sẵn bộ khuếch đại âm lượng NGAY khi bấm (trong cử chỉ người dùng,
  // để trình duyệt không chặn và video tự phát có tiếng được)
  if (location.protocol !== "file:") {
    try {
      var ctx = new (window.AudioContext || window.webkitAudioContext)();
      var source = ctx.createMediaElementSource(
        document.getElementById("trollVideo")
      );
      var gain = ctx.createGain();
      gain.gain.value = 1.0;
      source.connect(gain);
      gain.connect(ctx.destination);
      if (ctx.state === "suspended") {
        ctx.resume().catch(function () {});
      }
      audioBoost = { ctx: ctx, gain: gain };
    } catch (e) {
      audioBoost = null;
    }
  }

  // Chọn ngẫu nhiên 1 trong 2 video troll
  var trollVideos = ["troll_2.mp4", "troll2.2.mp4"];
  var randomVideo = trollVideos[Math.floor(Math.random() * trollVideos.length)];

  // Sau một lúc, lộ nguyên hình =))) bật video troll to gần như toàn màn hình
  setTimeout(function () {
    startTroll(randomVideo);
  }, 5000);
});

let audioBoost = null; // bộ khuếch đại âm lượng Web Audio

function startTroll(videoFile) {
  var container = document.getElementById("videoContainer");
  var video = document.getElementById("trollVideo");

  video.src = "./" + videoFile;
  video.volume = 1.0;

  // Bật khuếch đại vượt mức tối đa (đã chuẩn bị sẵn từ lúc bấm nút)
  if (audioBoost && audioBoost.gain) {
    audioBoost.gain.gain.value = 2.0; // âm lượng gấp đôi
    if (audioBoost.ctx.state === "suspended") {
      audioBoost.ctx.resume().catch(function () {});
    }
  }

  // Che toàn màn hình rồi phát video
  container.style.display = "flex";
  video.play().catch(function () {});
}


document.getElementById("noBtn").addEventListener("click", function () {
  switch (noButtonState) {
    case 0:
      document.getElementById("happyGifContainer").style.display = "none";
      document.getElementById("gifContainer").style.display = "none";
      document.getElementById("sadGifContainer").style.display = "block";

      document.getElementById("noBtn").innerHTML = "Không!";
      document.getElementById("noBtn").style.backgroundColor = "#F1330A";

      document.getElementById("siBtn").style.fontSize = "40px";
      document.getElementById("siBtn").style.padding = "20px 40px";

      noButtonClickCount++;
      noButtonState++;
      break;

    case 1:
      document.getElementById("noBtn").innerHTML = "Không!!";
      document.getElementById("noBtn").style.backgroundColor = "#F1330A";
      document.getElementById("sadGifContainer").style.display = "none";
      document.getElementById("sadGifContainer2").style.display = "block";

      document.getElementById("siBtn").style.fontSize = "50px";
      document.getElementById("siBtn").style.padding = "30px 50px";

      noButtonState++;
      break;

    case 2:
      document.getElementById("noBtn").innerHTML = "Em không đồng ý";
      document.getElementById("noBtn").style.backgroundColor = "#F1330A";
      document.getElementById("sadGifContainer").style.display = "none";
      document.getElementById("sadGifContainer2").style.display = "none";
      document.getElementById("sadGifContainer1").style.display = "block";

      document.getElementById("siBtn").style.fontSize = "60px";
      document.getElementById("siBtn").style.padding = "40px 60px";

      noButtonState++;
      break;

    case 3:
      document.getElementById("noBtn").innerHTML = "Khônggggggg";
      document.getElementById("noBtn").style.backgroundColor = "#F1330A";

      document.getElementById("siBtn").style.fontSize = "70px";
      document.getElementById("siBtn").style.padding = "50px 70px";

      noButtonState++;
      break;
    case 4:
      document.getElementById("noBtn").innerHTML = "không mà";
      document.getElementById("noBtn").style.backgroundColor = "#F1330A";

      document.getElementById("siBtn").style.fontSize = "80px";
      document.getElementById("siBtn").style.padding = "60px 80px";

      noButtonState++;
      break;
    case 5:
      document.getElementById("noBtn").innerHTML = "Em không chịu đâu";
      document.getElementById("noBtn").style.backgroundColor = "#F1330A";

      document.getElementById("siBtn").style.fontSize = "90px";
      document.getElementById("siBtn").style.padding = "70px 90px";

      noButtonState++;
      break;
    case 6:
      document.getElementById("noBtn").innerHTML = "KHÔNG";
      document.getElementById("noBtn").style.backgroundColor = "#F1330A";

      document.getElementById("siBtn").style.fontSize = "100px";
      document.getElementById("siBtn").style.padding = "80px 100px";

      noButtonState++;
      break;
    case 7:
      document.getElementById("noBtn").innerHTML = "Em xin thua!";
      document.getElementById("noBtn").style.backgroundColor = "#F1330A";

      document.getElementById("siBtn").style.fontSize = "120px";
      document.getElementById("siBtn").style.padding = "120px 130px";

      noButtonState++;
      document.getElementById("noBtn").onclick = function() {  
        if (confirm("EM THẬT SỰ KHÔNG YÊU ANH SAO?")) {  
            window.location.href = "./troll.mp4";  
        }  
    };  
      break;

    default:
      break;
  }
});

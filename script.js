const video = document.getElementById("camera");
const shootButton = document.getElementById("shoot");
const photosDiv = document.getElementById("photos");

// カメラ起動
navigator.mediaDevices.getUserMedia({ video: true })
  .then(stream => {
    video.srcObject = stream;
  })
  .catch(error => {
    alert("カメラを起動できません");
    console.error(error);
  });

// 撮影用キャンバス
const canvas = document.createElement("canvas");

shootButton.addEventListener("click", () => {
  if (video.videoWidth === 0) return;

  // 映像をキャンバスに描画
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(video, 0, 0);

  // 写真
  const img = document.createElement("img");
  img.src = canvas.toDataURL("image/png");

  // タイマー表示
  const timer = document.createElement("p");

  // ✔ 確認済みボタン
  const doneButton = document.createElement("button");
  doneButton.textContent = "✔ 確認済み";

  // 写真1枚分の箱
  const box = document.createElement("div");
  box.className = "photo-box";
  box.appendChild(img);
  box.appendChild(timer);
  box.appendChild(doneButton);

  photosDiv.prepend(box);

  // 10分カウントダウン
  let remaining = 10 * 60;

  const interval = setInterval(() => {
    const min = Math.floor(remaining / 60);
    const sec = remaining % 60;

    timer.textContent =
      `自動削除まで ${min}:${sec.toString().padStart(2, "0")}`;

    if (remaining <= 0) {
      clearInterval(interval);
      box.remove();
    }

    remaining--;
  }, 1000);

  // 確認済み → 即削除
  doneButton.addEventListener("click", () => {
    clearInterval(interval); // タイマー停止
    box.remove();            // 写真削除
  });
});

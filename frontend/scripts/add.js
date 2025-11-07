const BASE_URL = "http://localhost/Solitaire/";

async function addScore() {
  try {
    const url = BASE_URL + "backend/add_score.php";
    const response = await axios.post(url, {
      username: document.getElementById("username").value,
    });
    window.location.href = "leaderboards.html";
    console.log(response);
  } catch {
    console.log("Error!");
  }
}

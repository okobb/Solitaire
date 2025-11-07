const BASE_URL = "http://localhost/Solitaire/";
getData()
async function getData() {
  try {
    const url = BASE_URL + "backend/get_top_five.php";
    const response = await axios.get(url);
    const success = response.data.success;
    const data = response.data.data;
    console.log(success)
    if(success)
    {
      showTopFive(data);
    }
  }
  catch {
        console.log("error");
  }
}
  

function showTopFive(scores) {
  let res = "";

  res += "<tr> <th>Name</th> <th>Score</th> <th>Duration</th> ";

  scores.sort(function (score1, score2) {
    const score_check = score1 - score2;

    if (score_check !== 0) {
      return score_check;
    } else {
      return score1 - score2;
    }
  });

  scores.forEach(score => {
    res += `<tr><td> ${score.username}  </td>`; 
    const dur = `${Math.floor(score.duration/60)}:${String(score.duration%60).padStart(2,'0')}`
    res += `<td> ${score.score}  </td>`; 
    res += `<td> ${dur}  </td></tr>`; 

  });

  document.getElementById('scores-index').innerHTML = res;
}



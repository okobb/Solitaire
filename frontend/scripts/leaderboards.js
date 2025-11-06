const BASE_URL = "http://localhost/Solitaire/";

getData()
async function getData() {
  try {
    const url = BASE_URL + "backend/get_scores.php";
    const response = await axios.get(url);
    const success = response.data.success;
    const data = response.data.data;
    console.log(success)
    if(success)
    {
      showData(data);
    }
  }
  catch {
        console.log("error");
  }
}


function showData(scores) {
  let res = "";

  res += "<tr> <th>name</th> <th>score</th> <th>duration</th> ";

  scores.forEach(score => {
    res += `<tr><td> ${score.name}  </td>`; 
    const dur = `${Math.floor(score.duration/60)}:${String(score.duration%60).padStart(2,'0')}`
    res += `<td> ${score.score}  </td>`; 
    res += `<td> ${dur}  </td></tr>`; 

  });

  document.getElementById('scores-leaderboards').innerHTML = res;

}

function showTopFive(scores) {
  let res = "";

  res += "<tr> <th>name</th> <th>score</th> <th>duration</th> ";

  scores.forEach(score => {
    res += `<tr><td> ${score.name}  </td>`; 
    const dur = `${Math.floor(score.duration/60)}:${score.duration%60}`
    res += `<td> ${score.score}  </td>`; 
    res += `<td> ${dur}  </td></tr>`; 

  });

  document.getElementById('scores-index').innerHTML = res;

}


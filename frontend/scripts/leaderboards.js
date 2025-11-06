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
    res += `<td> ${score.score}  </td>`; 
    res += `<td> ${score.duration}  </td></tr>`; 

  });

  document.getElementById('scores-leaderboards').innerHTML = res;

}



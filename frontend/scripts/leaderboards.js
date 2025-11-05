
document.addEventListener("DOMContentLoaded", () => {
  let scores = [];
  axios
    .get("http://localhost/Solitaire/backend/get_scores.php")
    .then(function (response) {
      scores = response.data;
      showData(scores);

    })
    .catch(function (error) {
      console.log(error);
    })
    .finally(function () {
      console.log("hi");
    });
});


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
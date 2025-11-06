
document.addEventListener("DOMContentLoaded", () => {
  let scores_leaderboards = [];
  axios
    .get("http://localhost/Solitaire/backend/get_scores.php")
    .then(function (response) {
      scores_leaderboards = response.data;
      showData(scores_leaderboards);

    })
    .catch(function (error) {
      console.log(error);
    })
    .finally(function () {
      console.log("hi");
    });

    let scores_index = [];
  axios
    .get("http://localhost/Solitaire/backend/get_scores.php")
    .then(function (response) {
      scores_index = response.data;
      showTopFive(scores_index);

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


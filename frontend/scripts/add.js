const BASE_URL = "http://localhost/Solitaire/";


async function addScore(){
    try{
        const url = BASE_URL + "backend/add_score.php";
        const response = await axios.post(url, {
            name: document.getElementById('username').value
        });

        console.log(response);
    } catch {
        console.log("Error!");
    }
}
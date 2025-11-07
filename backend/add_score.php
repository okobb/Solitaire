<?php 

include("connection/connection.php");

$data = json_decode(file_get_contents("php://input"), true);

if(isset($data["username"]) && $data["username"] != ""){
    $name = $data["username"];
}else{
    $response = [];
    $response["success"] = false;
    $response["error"] = "Name field is missing";
    echo json_encode($response);
    return;
}

$score  = rand(500,2000);
$duration = rand(300,900);

$query = $mysql->prepare("INSERT INTO scores(username, score, duration) VALUES (?,?,?)");
$query->bind_param("sii", $name,$score,$duration);
$query->execute();

$response = [];
$response["success"] = true;
echo json_encode($response);

?>
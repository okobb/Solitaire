<?php 
 
include("connection/connection.php");

$sql = "SELECT * FROM scores ORDER BY score DESC LIMIT 100";
$query = $mysql->prepare($sql);
$query->execute();

$array = $query->get_result();
$response["success"] = true;
$response["data"] = [];
while($article = $array->fetch_assoc()){
    $response["data"][] = $article;
}

echo json_encode($response);    

?>
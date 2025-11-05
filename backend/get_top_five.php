<?php 
header('Access-Control-Allow-Origin: *');
include("connection.php");

$sql = "SELECT * FROM scores ORDER BY score DESC LIMIT 5;";
$query = $mysql->prepare($sql);
$query->execute();

$array = $query->get_result();
$response = [];
while($article = $array->fetch_assoc()){
    $response[] = $article;
}

echo json_encode($response);

?>
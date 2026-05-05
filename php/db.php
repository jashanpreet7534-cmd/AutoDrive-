<?php

$host = "localhost";
$user = "root";
$password = "";
$database = "autodrive";

$conn = mysqli_connect($host, $user, $password, $database);

if (!$conn) {
    http_response_code(500);
    echo json_encode(array(
        "success" => false,
        "message" => "Database connection failed: " . mysqli_connect_error()
    ));
    exit;
}

?>
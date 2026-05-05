<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);
<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

include "db.php";

$action = $_GET["action"] ?? "";

/* ================= CARS ================= */
if ($action == "cars") {
    $res = mysqli_query($conn, "SELECT * FROM cars");
    $data = [];

    while ($row = mysqli_fetch_assoc($res)) {
        $data[] = $row;
    }

    echo json_encode($data);
    exit;
}

/* ================= LOGIN ================= */
if ($action == "login") {
    $email = $_POST["email"] ?? "";
    $password = $_POST["password"] ?? "";

    $stmt = mysqli_prepare($conn, "SELECT * FROM users WHERE email = ?");
    mysqli_stmt_bind_param($stmt, "s", $email);
    mysqli_stmt_execute($stmt);

    $result = mysqli_stmt_get_result($stmt);
    $user = mysqli_fetch_assoc($result);

    if ($user && password_verify($password, $user["password"])) {
        echo json_encode([
            "success" => true,
            "message" => "Login successful",
            "user" => [
                "id" => $user["id"],
                "name" => $user["name"],
                "email" => $user["email"],
                "phone" => $user["phone"]
            ]
        ]);
    } else {
        echo json_encode([
            "success" => false,
            "message" => "Wrong email or password"
        ]);
    }
    exit;
}

/* ================= REGISTER ================= */
if ($action == "register") {
    $name = $_POST["name"] ?? "";
    $email = $_POST["email"] ?? "";
    $phone = $_POST["phone"] ?? "";
    $password = $_POST["password"] ?? "";

    if ($name == "" || $email == "" || $password == "") {
        echo json_encode([
            "success" => false,
            "message" => "All fields required"
        ]);
        exit;
    }

    $hash = password_hash($password, PASSWORD_DEFAULT);

    $stmt = mysqli_prepare($conn, "INSERT INTO users (name, email, phone, password) VALUES (?, ?, ?, ?)");
    mysqli_stmt_bind_param($stmt, "ssss", $name, $email, $phone, $hash);

    if (mysqli_stmt_execute($stmt)) {
        echo json_encode([
            "success" => true,
            "message" => "Registered successfully"
        ]);
    } else {
        echo json_encode([
            "success" => false,
            "message" => "Email already exists"
        ]);
    }
    exit;
}

/* ================= BOOKING ================= */
if ($action == "booking") {
    $first_name = $_POST["first_name"] ?? "";
    $last_name = $_POST["last_name"] ?? "";
    $phone = $_POST["phone"] ?? "";
    $email = $_POST["email"] ?? "";
    $city = $_POST["city"] ?? "";
    $state = $_POST["state"] ?? "";
    $car = $_POST["car"] ?? "";
    $booking_date = $_POST["booking_date"] ?? "";
    $booking_time = $_POST["booking_time"] ?? "";

    $stmt = mysqli_prepare($conn, "INSERT INTO bookings 
        (first_name, last_name, phone, email, city, state, car, booking_date, booking_time)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");

    mysqli_stmt_bind_param(
        $stmt,
        "sssssssss",
        $first_name,
        $last_name,
        $phone,
        $email,
        $city,
        $state,
        $car,
        $booking_date,
        $booking_time
    );

    if (mysqli_stmt_execute($stmt)) {
        echo json_encode([
            "success" => true,
            "message" => "Booking successful"
        ]);
    } else {
        echo json_encode([
            "success" => false,
            "message" => "Booking failed"
        ]);
    }
    exit;
}

/* ================= SELL ================= */
if ($action == "sell") {
    $owner_name = $_POST["owner_name"] ?? "";
    $phone = $_POST["phone"] ?? "";
    $email = $_POST["email"] ?? "";
    $car_name = $_POST["car_name"] ?? "";
    $year = $_POST["year"] ?? "";
    $km_driven = $_POST["km_driven"] ?? "";
    $expected_price = $_POST["expected_price"] ?? "";
    $description = $_POST["description"] ?? "";

    $stmt = mysqli_prepare($conn, "INSERT INTO sell_requests
        (owner_name, phone, email, car_name, year, km_driven, expected_price, description)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)");

    mysqli_stmt_bind_param(
        $stmt,
        "ssssiiis",
        $owner_name,
        $phone,
        $email,
        $car_name,
        $year,
        $km_driven,
        $expected_price,
        $description
    );

    if (mysqli_stmt_execute($stmt)) {
        echo json_encode([
            "success" => true,
            "message" => "Sell request submitted"
        ]);
    } else {
        echo json_encode([
            "success" => false,
            "message" => "Sell request failed"
        ]);
    }
    exit;
}

echo json_encode([
    "success" => false,
    "message" => "Invalid action"
]);
?>
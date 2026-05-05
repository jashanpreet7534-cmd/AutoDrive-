<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$conn = mysqli_connect("localhost", "root", "", "autodrive");

if (!$conn) {
    echo json_encode(["success" => false, "message" => "Database connection failed"]);
    exit;
}

$action = $_GET["action"] ?? "";

/* CARS */
if ($action == "cars") {
    $sql = "SELECT * FROM cars ORDER BY id DESC";
    $result = mysqli_query($conn, $sql);

    $cars = [];

    while ($row = mysqli_fetch_assoc($result)) {
        $cars[] = $row;
    }

    echo json_encode($cars);
    exit;
}

/* REGISTER */
if ($action == "register") {
    $name = $_POST["name"] ?? "";
    $email = $_POST["email"] ?? "";
    $phone = $_POST["phone"] ?? "";
    $password = $_POST["password"] ?? "";

    if ($name == "" || $email == "" || $phone == "" || $password == "") {
        echo json_encode(["success" => false, "message" => "All fields required"]);
        exit;
    }

    $password = password_hash($password, PASSWORD_DEFAULT);

    $sql = "INSERT INTO users (name, email, phone, password)
            VALUES ('$name', '$email', '$phone', '$password')";

    if (mysqli_query($conn, $sql)) {
        echo json_encode(["success" => true]);
    } else {
        echo json_encode(["success" => false, "message" => "Email already exists"]);
    }
    exit;
}

/* LOGIN */
if ($action == "login") {
    $email = $_POST["email"] ?? "";
    $password = $_POST["password"] ?? "";

    $sql = "SELECT * FROM users WHERE email='$email'";
    $result = mysqli_query($conn, $sql);

    if (mysqli_num_rows($result) == 1) {
        $user = mysqli_fetch_assoc($result);

        if (password_verify($password, $user["password"])) {
            echo json_encode([
                "success" => true,
                "user" => [
                    "id" => $user["id"],
                    "name" => $user["name"],
                    "email" => $user["email"],
                    "phone" => $user["phone"]
                ]
            ]);
        } else {
            echo json_encode(["success" => false, "message" => "Wrong password"]);
        }
    } else {
        echo json_encode(["success" => false, "message" => "User not found"]);
    }
    exit;
}

/* BOOKING */
if ($action == "booking") {
    $name = $_POST["first_name"] ?? "";
    $last = $_POST["last_name"] ?? "";
    $phone = $_POST["phone"] ?? "";
    $email = $_POST["email"] ?? "";
    $city = $_POST["city"] ?? "";
    $state = $_POST["state"] ?? "";
    $car = $_POST["car"] ?? $_POST["carName"] ?? "";
    $booking_date = $_POST["booking_date"] ?? "";
    $booking_time = $_POST["booking_time"] ?? "";

    $sql = "INSERT INTO bookings
    (first_name, last_name, phone, email, city, state, car, booking_date, booking_time)
    VALUES
    ('$name', '$last', '$phone', '$email', '$city', '$state', '$car', '$booking_date', '$booking_time')";

    if (mysqli_query($conn, $sql)) {
        echo json_encode(["success" => true]);
    } else {
        echo json_encode(["success" => false, "message" => mysqli_error($conn)]);
    }
    exit;
}

/* SELL REQUEST */
if ($action == "sell") {
    $owner_name = $_POST["owner_name"] ?? "";
    $phone = $_POST["phone"] ?? "";
    $email = $_POST["email"] ?? "";
    $car_name = $_POST["car_name"] ?? "";
    $year = $_POST["year"] ?? "";
    $km_driven = $_POST["km_driven"] ?? "";
    $expected_price = $_POST["expected_price"] ?? "";
    $description = $_POST["description"] ?? "";

    $sql = "INSERT INTO sell_requests
    (owner_name, phone, email, car_name, year, km_driven, expected_price, description)
    VALUES
    ('$owner_name', '$phone', '$email', '$car_name', '$year', '$km_driven', '$expected_price', '$description')";

    if (mysqli_query($conn, $sql)) {
        echo json_encode(["success" => true]);
    } else {
        echo json_encode(["success" => false, "message" => mysqli_error($conn)]);
    }
    exit;
}
/* ADMIN - GET BOOKINGS */
if ($action == "admin_bookings") {
    $sql = "SELECT * FROM bookings ORDER BY id DESC";
    $result = mysqli_query($conn, $sql);

    $bookings = [];

    while ($row = mysqli_fetch_assoc($result)) {
        $bookings[] = $row;
    }

    echo json_encode($bookings);
    exit;
}

/* ADMIN - GET SELL REQUESTS */
if ($action == "admin_sell") {
    $sql = "SELECT * FROM sell_requests ORDER BY id DESC";
    $result = mysqli_query($conn, $sql);

    $requests = [];

    while ($row = mysqli_fetch_assoc($result)) {
        $requests[] = $row;
    }

    echo json_encode($requests);
    exit;
}

/* ADMIN - UPDATE BOOKING STATUS */
if ($action == "booking_status") {
    $id = $_GET["id"] ?? "";
    $status = $_GET["status"] ?? "pending";

    $sql = "UPDATE bookings SET status='$status' WHERE id='$id'";

    if (mysqli_query($conn, $sql)) {
        echo json_encode(["success" => true]);
    } else {
        echo json_encode(["success" => false, "message" => mysqli_error($conn)]);
    }
    exit;
}

/* ADMIN - UPDATE SELL STATUS */
if ($action == "sell_status") {
    $id = $_GET["id"] ?? "";
    $status = $_GET["status"] ?? "new";

    $sql = "UPDATE sell_requests SET status='$status' WHERE id='$id'";

    if (mysqli_query($conn, $sql)) {
        echo json_encode(["success" => true]);
    } else {
        echo json_encode(["success" => false, "message" => mysqli_error($conn)]);
    }
    exit;
}
if ($action == "admin_users") {
    $result = mysqli_query($conn, "SELECT name,email,phone FROM users ORDER BY id DESC");

    $users = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $users[] = $row;
    }

    echo json_encode($users);
    exit;
}
echo json_encode(["success" => false, "message" => "Invalid action"]);
?>
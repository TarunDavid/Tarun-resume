<?php
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: index.html'); exit; }
date_default_timezone_set('Asia/Kolkata');

function field($key) {
    return isset($_POST[$key]) && is_string($_POST[$key]) ? trim($_POST[$key]) : '';
}
function clean($value) { return htmlspecialchars($value, ENT_QUOTES, 'UTF-8'); }

$courses = ['B.E. Computer Science and Engineering', 'B.E. Information Science and Engineering', 'B.E. Electronics and Communication', 'B.E. Mechanical Engineering', 'B.E. Civil Engineering'];
$name = field('name'); $email = field('email'); $mobile = field('mobile');
$gender = field('gender'); $dob = field('dob'); $course = field('course'); $address = field('address');

$errors = [];
if (!preg_match('/^[A-Za-z][A-Za-z .]{2,49}$/', $name)) $errors[] = 'Enter a valid name.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Enter a valid email ID.';
if (!preg_match('/^[6-9][0-9]{9}$/', $mobile)) $errors[] = 'Enter a valid 10-digit mobile number.';
if (!in_array($gender, ['Male', 'Female', 'Other'], true)) $errors[] = 'Select a gender.';
$date = DateTime::createFromFormat('!Y-m-d', $dob);
if (!$date || $date->format('Y-m-d') !== $dob || $date > new DateTime('today')) $errors[] = 'Enter a valid date of birth.';
if (!in_array($course, $courses, true)) $errors[] = 'Select a course.';
if (strlen($address) < 10 || strlen($address) > 250) $errors[] = 'Address must be 10 to 250 characters.';
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Registration Result</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
<div class="box">
<?php if ($errors): ?>
  <h1>Please correct the following</h1>
  <ul class="errors"><?php foreach ($errors as $e) echo '<li>' . clean($e) . '</li>'; ?></ul>
  <a class="btn" href="index.html">Back to form</a>
<?php else: ?>
  <h1>Registration Successful</h1>
  <p class="success">Thank you, <?= clean($name) ?>! Your details were submitted successfully.</p>
  <p class="note">Registration No: <b>REG<?= date('Ymd') . '-' . random_int(1000, 9999) ?></b> &middot; <?= date('d M Y, h:i A') ?></p>
  <table>
  <?php
  $rows = ['Student Name' => $name, 'Email ID' => $email, 'Mobile Number' => '+91 ' . $mobile, 'Gender' => $gender,
    'Date of Birth' => $date->format('d F Y') . ' (' . $date->diff(new DateTime('today'))->y . ' years)',
    'Course' => $course, 'Address' => $address];
  foreach ($rows as $label => $value) echo '<tr><th>' . $label . '</th><td>' . nl2br(clean($value)) . '</td></tr>';
  ?>
  </table>
  <div class="actions"><a class="btn" href="index.html">New Registration</a> <button class="btn alt" onclick="window.print()">Print</button></div>
<?php endif; ?>
</div>
</body>
</html>

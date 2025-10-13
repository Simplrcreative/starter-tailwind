<?php
// WordPress-like routing
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$file = '.' . $path;

// If the file exists, serve it directly
if (is_file($file)) {
    return false; // Let the PHP server handle it
}

// If it's a directory, look for index.php
if (is_dir($file) && file_exists($file . '/index.php')) {
    include $file . '/index.php';
    return true;
}

// Otherwise load the index.php
include 'index.php';
?>
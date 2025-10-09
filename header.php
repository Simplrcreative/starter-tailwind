<!DOCTYPE html>
<html lang="en">

<head>
    
    <title>Starter</title>
    <meta charset="UTF-8">
    <meta http-equiv="Cache-Control" content="no-store" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Hepta+Slab:wght@1..900&family=Nunito+Sans:ital,opsz,wght@0,6..12,200..1000;1,6..12,200..1000&display=swap" rel="stylesheet">

    <link rel="preload" href="<?php bloginfo('template_directory'); ?>/css/fonts.css" as="style">
    <link rel="stylesheet" href="<?php bloginfo('template_directory'); ?>/css/fonts.css">
    <link rel="stylesheet" href="<?php bloginfo('template_directory'); ?>/css/main.css?">

    <!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=XXX"></script>
    <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());

        gtag('config', 'XXX');
    </script>

    <?php wp_head(); ?>
</head>

<body class="nav-closed">

    <div class="wrapper" data-barba="wrapper">

        <main data-barba="container" data-barba-namespace="home">

            <!-- TRANSITION LAYER -->
            <div class="transition-layer"></div>
            <!-- END TRANSITION LAYER -->
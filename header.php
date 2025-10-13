<!DOCTYPE html>
<html lang="en">

<head>
    <?php 
    $template_dir = '';
    if (function_exists('bloginfo')) { 
        $template_dir = bloginfo('template_directory').'/';
    }
    $timestamp = time();
    ?>

    <title>Starter</title>
    <meta charset="UTF-8">
    <meta http-equiv="Cache-Control" content="no-store" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Hepta+Slab:wght@1..900&family=Nunito+Sans:ital,opsz,wght@0,6..12,200..1000;1,6..12,200..1000&display=swap" rel="stylesheet">

    <!--<link rel="preload" href="<?php echo $template_dir ?>css/fonts.css" as="style">
    <link rel="stylesheet" href="<?php echo $template_dir ?>css/fonts.css">-->
    <link rel="stylesheet" href="<?php echo $template_dir ?>css/style.css?ver=<?php echo $timestamp?>">

    <!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=XXX"></script>
    <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());

        gtag('config', 'XXX');
    </script>

    <?php if (function_exists('wp_head')) { wp_head(); } ?>
    
</head>

<body class="nav-closed">

    <nav class="fixed z-50 w-full bg-purple-600">
        <div class="container mx-auto px-4 md:px-10">
            <div class="flex items-center justify-between h-[60px]">
                <!-- Logo or Site Name -->
                <a href="#" class="text-white text-xl font-bold">Logo</a>

                <!-- Mobile menu button -->
                <button id="mobile-menu-button" class="md:hidden text-white hover:text-purple-200 focus:outline-none">
                    <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path class="mobile-menu-icon" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                        <path class="mobile-menu-close hidden" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <!-- Desktop Navigation -->
                <ul class="hidden md:flex items-center space-x-8">
                    <li>
                        <a href="/starter-tailwind/" class="text-white hover:text-purple-200 transition-colors duration-200">Home</a>
                    </li>
                    <li>
                        <a href="/starter-tailwind/page-example.php" class="text-white hover:text-purple-200 transition-colors duration-200">Page Example</a>
                    </li>
                    <li class="relative group">
                        <a href="#" class="text-white hover:text-purple-200 transition-colors duration-200 flex items-center">
                            Page with sub-menu
                            <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </a>
                        <ul class="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 hidden group-hover:block">
                            <li>
                                <a href="/starter-tailwind/page-example.php" class="block px-4 py-2 text-gray-800 hover:bg-purple-50 hover:text-purple-600">Sub-menu item one</a>
                            </li>
                            <li>
                                <a href="/starter-tailwind/page-example.php" class="block px-4 py-2 text-gray-800 hover:bg-purple-50 hover:text-purple-600">Sub-menu item two</a>
                            </li>
                            <li>
                                <a href="/starter-tailwind/page-example.php" class="block px-4 py-2 text-gray-800 hover:bg-purple-50 hover:text-purple-600">Sub-menu item three</a>
                            </li>
                        </ul>
                    </li>
                    <li>
                        <a href="/starter-tailwind/contact.php" class="text-white hover:text-purple-200 transition-colors duration-200">Contact</a>
                    </li>
                </ul>
            </div>

            <!-- Mobile Navigation -->
            <div id="mobile-menu" class="hidden md:hidden mt-4">
                <ul class="flex flex-col space-y-2">
                    <li>
                        <a href="starter-tailwind/" class="block text-white hover:text-purple-200 transition-colors duration-200 py-2">Home</a>
                    </li>
                    <li>
                        <a href="starter-tailwind/page-example.php" class="block text-white hover:text-purple-200 transition-colors duration-200 py-2">Page Example</a>
                    </li>
                    <li class="relative">
                        <button class="mobile-submenu-button w-full text-left text-white hover:text-purple-200 transition-colors duration-200 py-2 flex items-center justify-between">
                            Page with sub-menu
                            <svg class="w-4 h-4 transform transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>
                        <ul class="mobile-submenu hidden bg-purple-700 mt-1 py-2 px-4">
                            <li>
                                <a href="/starter-tailwind/page-example.php" class="block text-white hover:text-purple-200 py-2">Sub-menu item one</a>
                            </li>
                            <li>
                                <a href="/starter-tailwind/page-example.php" class="block text-white hover:text-purple-200 py-2">Sub-menu item two</a>
                            </li>
                            <li>
                                <a href="/starter-tailwind/page-example.php" class="block text-white hover:text-purple-200 py-2">Sub-menu item three</a>
                            </li>
                        </ul>
                    </li>
                    <li>
                        <a href="/starter-tailwind/contact.php" class="block text-white hover:text-purple-200 transition-colors duration-200 py-2">Contact</a>
                    </li>
                </ul>
            </div>
        </div>
    </nav>

    <div class="wrapper" data-barba="wrapper">

        <main data-barba="container" data-barba-namespace="home">

            <div class="spacer h-[60px]"></div>

            <!-- TRANSITION LAYER -->
            <div class="transition-layer"></div>
            <!-- END TRANSITION LAYER -->
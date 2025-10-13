<?php 
    //HEADER
    include 'header.php';
    
    //CONTENT
    if (function_exists('the_flexible_field') ) {
        if(the_flexible_field("modules")) {
            while(the_flexible_field("modules")) {
                get_template_part('inc/modules');
            }
        }
    }

    //FOOTER
    include 'footer.php';
?>
<?php 
    //HEADER
    get_header();

    //CONTENT
    while(the_flexible_field("modules")):
        get_template_part('inc/modules');
    endwhile;

    //FOOTER
    get_footer();
?>
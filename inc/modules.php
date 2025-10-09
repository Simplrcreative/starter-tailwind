<?php
    while(the_flexible_field("module")) {
        $layout = get_row_layout(); 
        get_template_part('acf-templates/'.$layout);
    }
?>
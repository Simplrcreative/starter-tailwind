<?php

/*
 * Hero Layout Render Template.
 *
 * @array   $layout      Layout settings (without values)
 * @array   $field       Flexible content field settings
 * @bool    $is_preview  True in Administration
 */

?>
 <?php $layout_title = get_row_layout(); ?>

 <style>
    .custom-preview {
        box-sizing: border-box;
        display: flex;
        width: 100%;
        align-items: center;
        justify-content: center;
        align-items: center;
        background-color: #333;
        padding:60px 4vw;
    }
    .custom-preview img {
        width: 605px;
        max-width: 100%;
        height: auto;
        border-radius: 10px;
        box-shadow: 5px 5px 120px rgba(0,0,0,0.8);
    }
 </style>
 <div class="custom-preview">
     <img src="<?php bloginfo('template_directory'); ?>/acf-preview/<?php echo $layout_title; ?>.jpg" alt="">
 </div>
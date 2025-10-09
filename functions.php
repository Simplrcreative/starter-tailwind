<?php
// ENQUEUE CUSTOM SCRIPTS
$timestamp = the_time();
function simplr_enqueue_scripts() {
    wp_enqueue_script( 'all-js', get_template_directory_uri().'/includes/js/all.js', array( 'jquery' ), $timestamp, false );
	wp_enqueue_script( 'main-js', get_template_directory_uri().'/includes/js/main.js', array( 'jquery' ), $timestamp, false );
}
add_action( 'wp_enqueue_scripts', 'simplr_enqueue_script' );

//ENQUEUE CUSTOM ADMIN CSS
function simplr_enqueue_admin_styles() {
    wp_enqueue_style(
        'burquip-admin-css', get_template_directory_uri() . '/css/admin.css', [], $timestamp
    );
}
add_action('admin_enqueue_scripts', 'simplr_enqueue_admin_styles');

// IMAGES
add_theme_support( 'post-thumbnails' );
add_image_size( 'size50', 50, 9999, FALSE );
add_image_size( 'size300', 300, 9999, FALSE );
add_image_size( 'size600', 600, 9999, FALSE );
add_image_size( 'size800', 800, 9999, FALSE );
add_image_size( 'size1200', 1200, 9999, FALSE );
add_image_size( 'size1600', 1600, 9999, FALSE );
add_image_size( 'size2000', 2000, 9999, FALSE );

// REMOVE COMMENTS
add_action( 'admin_init', 'my_remove_admin_menus' );
function my_remove_admin_menus() {
    remove_menu_page( 'edit-comments.php' );
}

// REMOVE BLOCK LIBRARY CSS
function wpassist_remove_block_library_css(){
    wp_dequeue_style( 'wp-block-library' );
} 
add_action( 'wp_enqueue_scripts', 'wpassist_remove_block_library_css' );

// DEREG SCRIPTS
function my_deregister_scripts(){
    wp_deregister_script( 'wp-embed' );
}
add_action( 'wp_footer', 'my_deregister_scripts' );

// RESPONSIVE VIDEOS
add_filter( 'embed_oembed_html', 'wrap_embed_with_div', 10, 3 );
function wrap_embed_with_div( $html ) {
    return '<div class="ratio ratio-16x9" style="--bs-aspect-ratio-mobile:62%">' . $html . '</div>';
}

// CF7
add_filter( 'wpcf7_autop_or_not', '__return_false' );
add_action( 'wp_print_styles', 'wps_deregister_styles', 100 );
function wps_deregister_styles() {
    wp_deregister_style( 'contact-form-7' );
}

// WORD LIMITS FOR EXCERPTS / ACF FIELD
function burquip_short_excerpt($field, $limit) {
    $excerpt = explode(' ', $field, $limit);
    if ( count($excerpt) >= $limit ) {
		array_pop($excerpt);
    	$excerpt = implode(' ',$excerpt).'...';
    } else {
   		$excerpt = implode(' ',$excerpt);
    }	
    $excerpt = preg_replace('`\[[^\]]*\]`','',$excerpt);
    return $excerpt;
}

// WORD LIMITS FOR TITLE
function burquip_short_title($limit) {
    $title= explode(' ', get_the_title(), $limit);
    if (count($title)>=$limit) {
		array_pop($title);
		$title= implode(" ",$title).'...';
    } else {
    	$title= implode(" ",$title);
    }	  
    $title= apply_filters('the_title', $title);
    $title= str_replace(']]>', ']]&gt;', $title);
    return $title;
}

// WORD LIMITS FOR STRING
function wordlimit($string, $limit) {
  $limited_string = explode(' ', $string, $limit);
  if (count($limited_string)>=$limit) {
    array_pop($limited_string);
    $limited_string = implode(" ",  $limited_string).'...';
  } else {
    $limited_string = implode(" ", $limited_string);
  }	  
  $limited_string = str_replace(']]>', ']]&gt;', $limited_string);
  return $limited_string;
}
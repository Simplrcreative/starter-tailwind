// Load Gulp...of course
const { src, dest, task, watch, series, parallel } = require('gulp');

// CSS related plugins
var postCSS = require('gulp-postcss');

// JS related plugins
var terser       = require( 'gulp-terser' );
var babelify     = require( 'babelify' );
var browserify   = require( 'browserify' );
var source       = require( 'vinyl-source-stream' );
var buffer       = require( 'vinyl-buffer' );

// Utility plugins
var rename       = require( 'gulp-rename' );
var sourcemaps   = require( 'gulp-sourcemaps' );
var notify       = require( 'gulp-notify' );
var plumber      = require( 'gulp-plumber' );
var options      = require( 'gulp-options' );
var gulpif       = require( 'gulp-if' );
var concat       = require( 'gulp-concat' );

// Browers related plugins
var browserSync  = require( 'browser-sync' ).create();

// Project related variables
var mainDir		 = '/';

var styleSRC     = 'css/main.css';
var styleURL     = 'css';
var mapURL       = '';

var jsSRC        = './js/_js/_plugins/*.js';
var jsFront      = 'all.js';

var jsFiles      = [ jsFront ];
var jsURL        = 'js/';

var jsWatch      = 'js/_js/**/*.js';
var jsWatch2     = 'js/main.js';
var jsWatch3     = 'js/modules/**/*.js';

// Tasks
function browser_sync() {
	browserSync.init({
		injectChanges: true,
		ghostMode: false,
		server: {
			baseDir: './'
		}
	});
}

function reload(done) {
	browserSync.reload();
	done();
}

function style(done) {
	src( [ styleSRC ] )
		.pipe( sourcemaps.init() )
		.pipe( postCSS() )
		.pipe( sourcemaps.write( mapURL ) )
		.pipe( dest( styleURL ) )
		.pipe( browserSync.stream() );
	done();
}

function script(done) {
    return src([ jsSRC ])
    	.pipe( sourcemaps.init() )
	    .pipe( terser() )
		.pipe( concat(jsFront) )
		.pipe( sourcemaps.write( mapURL ) )
		.pipe( dest(jsURL) );
	done();
}

function triggerPlumber( src_file, dest_file ) {
	return src( src_file )
		.pipe( plumber() )
		.pipe( dest( dest_file ) );
}

function watch_files() {
	watch(styleSRC, series(style));
	watch(jsWatch, series(script, reload));
	watch(jsWatch2, series(script, reload));
	watch(jsWatch3, series(script, reload));
}

task("style", style);
task("script", script);
task("default", parallel(style, script));
task("watch", parallel(browser_sync, watch_files));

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

var styleSRC     = 'css/tailwind.css'; // Source file
var styleURL     = 'css'; // Output directory
var styleOUT     = 'style.css'; // Output filename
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
        proxy: "localhost:8888/starter-tailwind",
        port: 3000,
        open: true,
        notify: false,
        injectChanges: true,
        reloadDelay: 0,
        reloadDebounce: 100,
        files: [
            './**/*.php',
            './css/*.css',
            './js/**/*.js'
        ],
        ghostMode: false,
        codeSync: true,
        snippetOptions: {
            ignorePaths: "*.php"
        },
        middleware: function(req, res, next) {
            res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
            res.setHeader('Pragma', 'no-cache');
            res.setHeader('Expires', '0');
            next();
        }
    });
}

function reload(done) {
	browserSync.reload();
	done();
}

function style(done) {
    return new Promise(resolve => {
        console.log('Running style task...');
        src( [ styleSRC ] )
            .pipe( plumber({
                errorHandler: function(err) {
                    console.log('PostCSS Error:', err);
                    this.emit('end');
                }
            }))
            .pipe( sourcemaps.init() )
            .pipe( postCSS() )
            .pipe( rename(function(path) {
                // Add timestamp as version
                path.basename = styleOUT.replace('.css', '');
                path.extname = '.css';
            }))
            .pipe( sourcemaps.write( mapURL ) )
            .pipe( dest( styleURL ) )
            .on('end', function() {
                console.log('Style compilation complete');
                browserSync.reload('*.css');
                resolve();
            });
    });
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
    // Watch Tailwind CSS source file
    watch(styleSRC, function(cb) {
        console.log('Tailwind file changed');
        style();
        cb();
    });
    
    // Watch PHP/HTML files
    watch('./**/*.{php,html}', function(cb) {
        console.log('PHP/HTML file changed');
        style();
        cb();
    });

    // Watch JS files
    watch(jsWatch, series(script, reload));
    watch(jsWatch2, series(script, reload));
    watch(jsWatch3, series(script, reload));
}

task("style", style);
task("script", script);
task("default", parallel(style, script));
task("watch", parallel(browser_sync, watch_files));
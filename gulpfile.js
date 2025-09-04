const { src, series, watch, dest } = require('gulp');

// Compilar CSS
const sass = require('gulp-sass')(require('sass'));

// Compilar JS
const terser = require('gulp-terser');

// Imagenes
const imagemin = require('gulp-imagemin');
const imageminMozjpeg = require('imagemin-mozjpeg').default;
const imageminPngquant = require('imagemin-pngquant').default;
const imageminSvgo = require('imagemin-svgo').default;
const sharp = require('gulp-sharp-responsive');
const avif = require('gulp-avif');
const webp = require('gulp-webp').default;

const paths = {
    scss: 'src/scss/**/*.scss',
    js: 'src/js/**/*.js',
    img: 'src/img/**/*.{jpg,jpeg,png}',
    allImg: 'src/img/**/*',

};

function css() {
    return src(paths.scss)
        .pipe(sass())
        .pipe(dest('build/css'))
}

function js() {
    return src(paths.js)
        .pipe(terser())
        .pipe(dest('build/js'))
}

function imagenes() {
    return src(paths.allImg)
        .pipe(imagemin([
            imageminMozjpeg({ quality: 75, progressive: true }),
            imageminPngquant({ quality: [0.6, 0.8] }),
            imageminSvgo({
                plugins: [
                    {
                        name: 'preset-default',
                        params: {
                            overrides: {
                                removeViewBox: false
                                
                            },
                        },
                    },                    
                ]
            })
        ]))
        .pipe(dest('build/img'))
}

function convertirAvif() {
    return src(paths.img)
        .pipe(avif(
            {quality: 70}
        ))
        .pipe(dest('build/img'))
}

function convertirWebp() {
    return src(paths.img)
        .pipe(webp(
            {quality: 70}
        ))
        .pipe(dest('build/img'))
}


function thumbs() {
    return src(paths.img)
        .pipe(sharp({
            formats: [
                { width: 300, format: 'jpeg', rename: { suffix: '-thumb' } },
                { width: 300, format: 'avif', rename: { suffix: '-thumb' } },
                { width: 300, format: 'webp', rename: { suffix: '-thumb' } }
            ]
        }))
        .pipe(dest('build/thumbs'));
}

function dev() {
    watch(paths.scss, css);
    watch(paths.js, js)
}

exports.css = css;
exports.js = js;
exports.dev = dev;
exports.imagenes = imagenes;
exports.convertirAvif = convertirAvif;
exports.convertirWebp = convertirWebp;
//exports.thumbs = thumbs;

exports.default = series(imagenes, convertirAvif, convertirWebp, css, js, dev);
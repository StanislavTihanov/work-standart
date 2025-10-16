const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const webp = require('gulp-webp');
const browserSync = require('browser-sync').create();
const fs = require('fs');
const { deleteAsync } = require('del');
const concat = require('gulp-concat');
const terser = require('gulp-terser');
const header = require('gulp-header');
const strip = require('gulp-strip-comments');

// Очистка папки dist
async function clean() {
    await deleteAsync(['dist/**', '!dist']);
}

// Проверка существования
function checkExists(path) {
    return fs.existsSync(path);
}

// SCSS → CSS
function styles() {
    return gulp.src('src/scss/**/*.scss')
        .pipe(sass().on('error', sass.logError))
        .pipe(gulp.dest('dist/css'))
        .pipe(browserSync.stream());
}

// Изображения
function imagesContent() {
    if (!checkExists('src/images/content')) return deleteAsync(['dist/images/content/**']);
    return gulp.src('src/images/content/**/*.{jpg,jpeg,png}')
        .pipe(webp())
        .pipe(gulp.dest('dist/images/content'))
        .pipe(browserSync.stream());
}

function imagesIcons() {
    if (!checkExists('src/images/icons')) return deleteAsync(['dist/images/icons/**']);
    return gulp.src('src/images/icons/**/*.{svg,png,ico}')
        .pipe(gulp.dest('dist/images/icons'))
        .pipe(browserSync.stream());
}

// Шрифты
function fonts() {
    if (!checkExists('src/fonts')) return deleteAsync(['dist/fonts/**']);
    return gulp.src('src/fonts/**/*')
        .pipe(gulp.dest('dist/fonts'))
        .pipe(browserSync.stream());
}

// Файлы robots / send
function files() {
    const tasks = [];
    if (checkExists('src/robots.txt')) {
        tasks.push(gulp.src('src/robots.txt').pipe(gulp.dest('dist')).pipe(browserSync.stream()));
    } else tasks.push(deleteAsync(['dist/robots.txt']));

    if (checkExists('src/send.php')) {
        tasks.push(gulp.src('src/send.php').pipe(gulp.dest('dist')).pipe(browserSync.stream()));
    } else tasks.push(deleteAsync(['dist/send.php']));

    return Promise.all(tasks);
}

// Прочие ресурсы
function download() {
    if (!checkExists('src/download')) return deleteAsync(['dist/download/**']);
    return gulp.src('src/download/**/*')
        .pipe(gulp.dest('dist/download'))
        .pipe(browserSync.stream());
}

function translations() {
    if (!checkExists('src/translations')) return deleteAsync(['dist/translations/**']);
    return gulp.src('src/translations/**/*')
        .pipe(gulp.dest('dist/translations'))
        .pipe(browserSync.stream());
}

function translations() {
    if (!checkExists('src/phpmailer')) return deleteAsync(['dist/phpmailer/**']);
    return gulp.src('src/phpmailer/**/*')
        .pipe(gulp.dest('dist/phpmailer'))
        .pipe(browserSync.stream());
}

function video() {
    if (!checkExists('src/video')) return deleteAsync(['dist/video/**']);
    return gulp.src('src/video/**/*')
        .pipe(gulp.dest('dist/video'))
        .pipe(browserSync.stream());
}

// HTML
function html() {
    return gulp.src('src/*.html')
        .pipe(gulp.dest('dist'))
        .pipe(browserSync.stream());
}

// JS
function scripts() {
    return gulp.src('src/js/components/**/*.js')
        .pipe(concat('main.js'))
        .pipe(strip())
        .pipe(header('"use strict";\n\n'))
        // .pipe(terser()) // включить для продакшна
        .pipe(gulp.dest('dist/js'))
        .pipe(browserSync.stream());
}

// BrowserSync сервер
function serve(done) {
    browserSync.init({
        server: { baseDir: 'dist' },
        notify: false,
        open: true,
        port: 3000
    });
    done();
}

// Универсальный хендлер
function handleNewFiles() {
    return Promise.all([
        imagesContent(),
        imagesIcons(),
        fonts(),
        files(),
        download(),
        translations(),
        video(),
        phpmailer()
    ]);
}

// WATCH — обновлённая версия
function watch() {
    const watcher = gulp.watch('src/**/*', { events: ['add', 'change', 'unlink'] });

    watcher.on('all', (event, path) => {
        console.log(`📁 [${event}] → ${path}`);

        if (path.endsWith('.html')) return html();
        if (path.endsWith('.scss')) return styles();
        if (path.endsWith('.js')) return scripts();

        if (path.includes('/images/')) {
            if (path.includes('/content/')) return imagesContent();
            if (path.includes('/icons/')) return imagesIcons();
        }

        if (path.includes('/fonts/')) return fonts();
        if (path.includes('/translations/')) return translations();
        if (path.includes('/video/')) return video();
        if (path.includes('/download/') || path.endsWith('send.php') || path.endsWith('robots.txt')) return files();

        return handleNewFiles().then(() => browserSync.reload());
    });
}

// DEV задача
const dev = gulp.series(
    clean,
    gulp.parallel(
        styles,
        html,
        scripts,
        imagesContent,
        imagesIcons,
        fonts,
        files,
        download,
        translations,
        video,
    ),
    serve,
    watch
);

// PROD сборка
const build = gulp.series(
    clean,
    gulp.parallel(
        styles,
        html,
        function scriptsProd() {
            return gulp.src('src/js/components/**/*.js')
                .pipe(concat('main.js'))
                .pipe(strip())
                .pipe(header('"use strict";\n\n'))
                .pipe(terser())
                .pipe(gulp.dest('dist/js'));
        },
        imagesContent,
        imagesIcons,
        fonts,
        files,
        download,
        translations,
        video
    )
);

exports.clean = clean;
exports.build = build;
exports.dev = dev;
exports.default = dev;

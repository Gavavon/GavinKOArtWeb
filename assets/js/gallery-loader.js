/**
 * gallery-loader.js
 * Builds painting thumbnail grids from artDatabase (assets/js/art-database.js)
 * instead of hand-written HTML:
 *  - #fullGallery on gallery.html: the entire database, newest first
 *  - #recentWorks on index.html: the 6 most recently added paintings
 *  - #portfolioList on portfolio.html: paintings marked `portfolio: true`
 *  - #availableList on availablepieces.html: paintings marked `forSale: true`
 */
$(document).ready(function() {

    function renderThumbnail(fileName) {
        var art = artDatabase[fileName];
        if (!art) {
            return null;
        }

        var $item = $('<div class="col-xs-12 col-sm-6 col-md-4 col-lg-4"></div>');

        // data-filename lets modal-handler.js look the painting up in artDatabase
        // directly, so it can load the full-resolution original rather than
        // whatever (possibly downscaled) image src the thumbnail itself used.
        var $thumbnail = $('<a class="thumbnail" data-toggle="modal" data-target="#lightboxModal"></a>').attr('data-filename', fileName);
        var $img = $('<img>').attr('src', art.thumb || art.image).attr('alt', '').attr('loading', 'lazy').attr('decoding', 'async');
        $thumbnail.append($('<span class="img"></span>').append($img));
        $thumbnail.append($('<span class="title"></span>').text(art.title));
        $thumbnail.append('<h4></h4>');

        $item.append($thumbnail);
        $item.append('<h4></h4>');
        $item.append('<p></p>');

        return $item;
    }

    function renderGrid($container, fileNames) {
        fileNames.forEach(function(fileName) {
            var $item = renderThumbnail(fileName);
            if ($item) {
                $container.append($item);
            }
        });
    }

    // Full gallery: the entire database, newest first
    var $fullGallery = $('#fullGallery');
    if ($fullGallery.length) {
        var allFileNames = Object.keys(artDatabase).reverse();
        renderGrid($fullGallery, allFileNames);
        setupMasonry($fullGallery);
    }

    // Recent works: the last 6 entries in artDatabase (most recently added), newest first
    var $recentWorks = $('#recentWorks');
    if ($recentWorks.length) {
        var recentFileNames = Object.keys(artDatabase).slice(-3).reverse();
        renderGrid($recentWorks, recentFileNames);
    }

    // Detail list used by portfolio.html and availablepieces.html: every painting
    // matching `include`, newest first. Each row is the image on the left (click
    // to open the lightbox) and its details (title, size, date, award, purchase
    // info) on the right. Shows `emptyMessage` if nothing matches.
    function renderDetailList($container, include, emptyMessage) {
        var fileNames = Object.keys(artDatabase).filter(function(fileName) {
            return include(artDatabase[fileName]);
        }).reverse();

        if (!fileNames.length) {
            $container.append($('<p class="text-center"></p>').text(emptyMessage));
            return;
        }

        fileNames.forEach(function(fileName) {
            var art = artDatabase[fileName];
            var $row = $('<div class="row portfolio-item"></div>');

            var $link = $('<a class="portfolio-image" href="#" data-toggle="modal" data-target="#lightboxModal"></a>').attr('data-filename', fileName);
            $link.append($('<img>').attr('src', art.thumb || art.image).attr('alt', art.title).attr('loading', 'lazy').attr('decoding', 'async'));
            $link.append($('<span class="title sr-only"></span>').text(art.title));
            $row.append($('<div class="col-sm-5"></div>').append($link));

            var $details = $('<div class="col-sm-7 portfolio-details"></div>');
            $details.append($('<h3></h3>').text(art.title));
            var $info = $('<ul class="list-unstyled"></ul>');
            if (art.size) {
                $info.append($('<li></li>').append('<strong>Dimensions:</strong> ').append(document.createTextNode(art.size)));
            }
            if (art.date) {
                $info.append($('<li></li>').append('<strong>Date painted:</strong> ').append(document.createTextNode(art.date)));
            }
            if (art.award && art.award !== "No current information") {
                $info.append($('<li></li>').append('<strong>Awards &amp; shows:</strong> ').append(document.createTextNode(art.award)));
            }
            if (art.forSale) {
                var $sale = $('<li></li>').append('<strong>Available for purchase</strong>');
                if (/^https?:\/\//.test(art.buyAt)) {
                    $sale.append(' &ndash; ').append($('<a target="_blank" rel="noopener">Buy here</a>').attr('href', art.buyAt));
                } else if (art.buyAt) {
                    $sale.append(' at ').append(document.createTextNode(art.buyAt));
                }
                $info.append($sale);
            }
            $details.append($info);
            $row.append($details);

            $container.append($row);
        });
    }

    // Portfolio: paintings with `portfolio: true`
    var $portfolioList = $('#portfolioList');
    if ($portfolioList.length) {
        renderDetailList($portfolioList, function(art) {
            return art.portfolio === true;
        }, "No pieces in the portfolio yet.");
    }

    // Available pieces: paintings with `forSale: true`
    var $availableList = $('#availableList');
    if ($availableList.length) {
        renderDetailList($availableList, function(art) {
            return art.forSale === true;
        }, "No pieces are currently available. Check back soon!");
    }

    // Masonry packing for #fullGallery only: sizes each item's CSS grid row-span
    // to its actual rendered height, so shorter neighbors pull up into the gap
    // a taller image would otherwise leave. Scoped to #fullGallery so it can't
    // affect #recentWorks or any other page.
    function layoutMasonry($container) {
        var grid = $container.get(0);
        var style = window.getComputedStyle(grid);
        var rowHeight = parseInt(style.getPropertyValue('grid-auto-rows'), 10) || 1;
        var rowGap = parseInt(style.getPropertyValue('row-gap'), 10) || parseInt(style.getPropertyValue('grid-row-gap'), 10) || 0;

        $container.children().each(function() {
            var content = this.querySelector('.thumbnail');
            if (!content) {
                return;
            }
            var rowSpan = Math.ceil((content.getBoundingClientRect().height + rowGap) / (rowHeight + rowGap));
            this.style.gridRowEnd = 'span ' + rowSpan;
        });
    }

    function setupMasonry($container) {
        var relayout = function() { layoutMasonry($container); };

        $container.find('img').each(function() {
            if (this.complete) {
                relayout();
            } else {
                $(this).on('load', relayout);
            }
        });

        // Web fonts (Google Fonts) can finish loading after the initial layout
        // and change how the title text wraps/how tall it is; relayout once
        // they're ready so the row-span isn't sized off the fallback font.
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(relayout);
        }

        $(window).on('load', relayout);
        $(window).on('resize', relayout);
        relayout();
    }
});

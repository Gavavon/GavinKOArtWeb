/**
 * art-database.js
 * Single source of truth for painting metadata: title, image, date,
 * size, and award/ownership info. Used by modal-handler.js (award text),
 * gallery.html (full gallery), index.html (recent works), and
 * portfolio.html (pieces with `portfolio: true`).
 *
 * `portfolio` controls whether a painting is listed on portfolio.html.
 * Set it to true to show the piece there, false to leave it off.
 *
 * `forSale` marks a painting as available to buy (true/false).
 * `buyAt` is where to buy it: either a link (starting with http) that
 * becomes a "Buy" link, or the name of the gallery it's currently in.
 * Pieces with forSale: true are listed on availablepieces.html, and the
 * purchase info also shows on portfolio.html and in the lightbox.
 *
 * `image` is the full-resolution original, used by the modal/lightbox.
 * `thumb` is a small, compressed copy (assets/Art/thumbs/) used only for
 * the gallery grid thumbnails, so the grid doesn't download full-res files
 * just to show a few-hundred-pixel-wide box.
 *
 * Ordered oldest -> newest. Add new paintings to the bottom of this list;
 * "Recent Works" on index.html pulls the last 6 entries.
 */
var artDatabase = {
    "NotInMySubway.png": {
        title: "Not in my Subway",
        image: "assets/Art/NotInMySubway.png",
        thumb: "assets/Art/thumbs/NotInMySubway.jpg",
        date: "October 18, 2025",
        size: "20\"x16\"",
        award: 
        "Shown in Curatone 'Colors 2026' Exhibition. " + 
        "This painting is now privately owned",
        portfolio: true,
        forSale: false,
        buyAt: ""
    },
    "GalaxyInGloss.png": {
        title: "A Galaxy in Gloss",
        image: "assets/Art/GalaxyInGloss.png",
        thumb: "assets/Art/thumbs/GalaxyInGloss.jpg",
        date: "October 27, 2025",
        size: "20\"x16\"",
        award: "This painting sold for $50 USD and is now privately owned",
        portfolio: false,
        forSale: false,
        buyAt: ""
    },
    "AGrassyBlend.png": {
        title: "A Grassy Blend",
        image: "assets/Art/AGrassyBlend.png",
        thumb: "assets/Art/thumbs/AGrassyBlend.jpg",
        date: "October 27, 2025",
        size: "14\"x11\"",
        award: "This painting sold for $100 USD and is now privately owned",
        portfolio: false,
        forSale: false,
        buyAt: ""
    },
    "Violence.png": {
        title: "Violence",
        image: "assets/Art/Violence.png",
        thumb: "assets/Art/thumbs/Violence.jpg",
        date: "October 28, 2025",
        size: "14\"x11\"",
        award: "No current information",
        portfolio: false,
        forSale: false,
        buyAt: ""
    },
    "Poison.png": {
        title: "Poison",
        image: "assets/Art/Poison.png",
        thumb: "assets/Art/thumbs/Poison.jpg",
        date: "October 28, 2025",
        size: "14\"x11\"",
        award: "No current information",
        portfolio: false,
        forSale: false,
        buyAt: ""
    },
    "Blood.png": {
        title: "Blood",
        image: "assets/Art/Blood.png",
        thumb: "assets/Art/thumbs/Blood.jpg",
        date: "October 28, 2025",
        size: "14\"x11\"",
        award: "No current information",
        portfolio: false,
        forSale: false,
        buyAt: ""
    },
    "Depression.png": {
        title: "Depression",
        image: "assets/Art/Depression.png",
        thumb: "assets/Art/thumbs/Depression.jpg",
        date: "October 28, 2025",
        size: "14\"x11\"",
        award: "No current information",
        portfolio: false,
        forSale: false,
        buyAt: ""
    },
    "ConfettiConnections.png": {
        title: "Confetti Connections",
        image: "assets/Art/ConfettiConnections.png",
        thumb: "assets/Art/thumbs/ConfettiConnections.jpg",
        date: "November 1, 2025",
        size: "30\"x40\"",
        award: "This painting sold for $75 USD and is now privately owned",
        portfolio: false,
        forSale: false,
        buyAt: ""
    },
    "HollowSoul.png": {
        title: "Hollowed Soul",
        image: "assets/Art/HollowSoul.png",
        thumb: "assets/Art/thumbs/HollowSoul.jpg",
        date: "November 19, 2025",
        size: "36\"x26\"",
        award: "Privately owned",
        portfolio: false,
        forSale: false,
        buyAt: ""
    },
    "ChildsPlay.png": {
        title: "Child's Play",
        image: "assets/Art/ChildsPlay.png",
        thumb: "assets/Art/thumbs/ChildsPlay.jpg",
        date: "January 14, 2026",
        size: "20\"x20\"",
        award: 
        "Shown in Colors of Humanity Art Gallery 'Wet Paint' Exhibition. " +
        "Finalist award in 'Teravarna 17th Abstract' 2026 Exhibition. " + 
        "Merit award in Grey Cube Gallery 'Abstract Art' Exhibition. " +
        "Finalist Award in 'Ten Moir Gallery’s All Abstract' Exhibition. ",
        portfolio: true,
        forSale: true,
        buyAt: ""
    },
    "MutedShine.png": {
        title: "Muted Shine",
        image: "assets/Art/MutedShine.png",
        thumb: "assets/Art/thumbs/MutedShine.jpg",
        date: "January 18, 2026",
        size: "20\"x16\"",
        award: "No current information",
        portfolio: false,
        forSale: false,
        buyAt: ""
    },
    "SpillGloss.png": {
        title: "Spill a Little in the Gloss",
        image: "assets/Art/SpillGloss.png",
        thumb: "assets/Art/thumbs/SpillGlass.jpg",
        date: "August 6, 2026",
        size: "14\"x18\"",
        award: "Shown in Colors of Humanity Art Gallery 'Wet Paint' Exhibition.",
        portfolio: true,
        forSale: true,
        buyAt: ""
    },
    "Conflict.png": {
        title: "Conflict",
        image: "assets/Art/Conflict.png",
        thumb: "assets/Art/thumbs/Conflict.jpg",
        date: "August 6, 2026",
        size: "16\"x20\"",
        award: "No current information",
        portfolio: false,
        forSale: false,
        buyAt: ""
    },
    "MutedGlass.png": {
        title: "Muted Glass",
        image: "assets/Art/MutedGlass.png",
        thumb: "assets/Art/thumbs/MutedGlass.jpg",
        date: "August 6, 2026",
        size: "20\"x16\"",
        award: "No current information",
        portfolio: false,
        forSale: false,
        buyAt: ""
    },
    "BrokenSpires.png": {
        title: "Broken Spires",
        image: "assets/Art/BrokenSpires.png",
        thumb: "assets/Art/thumbs/Spires.jpg",
        date: "August 6, 2026",
        size: "20\"x16\"",
        award: "No current information",
        portfolio: false,
        forSale: true,
        buyAt: ""
    },
    "BridgesUnbroken.png": {
        title: "Bridges Unbroken",
        image: "assets/Art/BridgesUnbroken.png",
        thumb: "assets/Art/thumbs/BridgesUnbroken.jpg",
        date: "August 6, 2026",
        size: "20\"x16\"",
        award: "No current information",
        portfolio: false,
        forSale: false,
        buyAt: ""
    },
    "AMatch.png": {
        title: "A Match",
        image: "assets/Art/AMatch.png",
        thumb: "assets/Art/thumbs/AMatch.jpg",
        date: "August 6, 2026",
        size: "20\"x16\"",
        award: "No current information",
        portfolio: false,
        forSale: true,
        buyAt: ""
    },
    "DarkDistricts.png": {
        title: "Dark Districts",
        image: "assets/Art/DarkDistricts.png",
        thumb: "assets/Art/thumbs/DarkDistricts.jpg",
        date: "August 6, 2026",
        size: "16\"x20\"",
        award: "Honorable Mention award in Teravarna 15th Open 2026 Exhibition.",
        portfolio: true,
        forSale: false,
        buyAt: ""
    },
    "Comics.png": {
        title: "Comics",
        image: "assets/Art/Comics.png",
        thumb: "assets/Art/thumbs/Comics.jpg",
        date: "August 13, 2026",
        size: "20\"x16\"",
        award: "Finalist award in Teravarna 17th Abstract 2026 Exhibition.",
        portfolio: true,
        forSale: true,
        buyAt: ""
    },
    "OilSpill.png": {
        title: "Oil Spill",
        image: "assets/Art/OilSpill.png",
        thumb: "assets/Art/thumbs/OilSpill.jpg",
        date: "August 13, 2026",
        size: "16\"x20\"",
        award: "No current information",
        portfolio: false,
        forSale: true,
        buyAt: ""
    },
    "MixedFeelings.png": {
        title: "Mixed Feelings",
        image: "assets/Art/MixedFeelings.png",
        thumb: "assets/Art/thumbs/MixedFeelings.jpg",
        date: "August 13, 2026",
        size: "7\"x5\"",
        award: "Currently showing at Gallery North Setauket, NY",
        portfolio: true,
        forSale: false,
        buyAt: ""
    },
    "WrongImpressions.png": {
        title: "Wrong Impressions",
        image: "assets/Art/WrongImpressions.png",
        thumb: "assets/Art/thumbs/WrongImpressions.jpg",
        date: "August 13, 2026",
        size: "20\"x16\"",
        award: "No current information",
        portfolio: false,
        forSale: true,
        buyAt: ""
    },
    "LinesLikeDots.png": {
        title: "Lines Like Dots",
        image: "assets/Art/LinesLikeDots.png",
        thumb: "assets/Art/thumbs/LinesLikeDots.jpg",
        date: "August 13, 2026",
        size: "16\"x20\"",
        award: "No current information",
        portfolio: false,
        forSale: true,
        buyAt: ""
    },
    "GalaxyInFlames.png": {
        title: "Galaxy In Flames",
        image: "assets/Art/GalaxyInFlames.png",
        thumb: "assets/Art/thumbs/GalaxyInFlames.jpg",
        date: "August 13, 2026",
        size: "20\"x16\"",
        award: "This painting sold for $300 USD and is now privately owned",
        portfolio: false,
        forSale: false,
        buyAt: ""
    },
    "Drip32.png": {
        title: "Drip 32",
        image: "assets/Art/Drip32.png",
        thumb: "assets/Art/thumbs/Drip32.jpg",
        date: "August 13, 2026",
        size: "16\"x12\"",
        award: "No current information",
        portfolio: false,
        forSale: true,
        buyAt: ""
    },
    "SurfingStars.png": {
        title: "Surfing Stars",
        image: "assets/Art/SurfingStars.png",
        thumb: "assets/Art/thumbs/SurfingStars.jpg",
        date: "September 25, 2026",
        size: "h\"xw\"",
        award: "No current information",
        portfolio: false,
        forSale: true,
        buyAt: ""
    },
    "LeadAway.png": {
        title: "Lead Away",
        image: "assets/Art/LeadAway.png",
        thumb: "assets/Art/thumbs/LeadAway.jpg",
        date: "September 25, 2026",
        size: "h\"xw\"",
        award: "No current information",
        portfolio: false,
        forSale: true,
        buyAt: ""
    },
    "Sandbar.png": {
        title: "Sandbar",
        image: "assets/Art/Sandbar.png",
        thumb: "assets/Art/thumbs/Sandbar.jpg",
        date: "November 19, 2026",
        size: "24\"x18\"",
        award: "No current information",
        portfolio: false,
        forSale: true,
        buyAt: ""
    },
    "DarkerWaters.png": {
        title: "Darker Waters",
        image: "assets/Art/DarkerWaters.png",
        thumb: "assets/Art/thumbs/DarkerWaters.jpg",
        date: "November 19, 2026",
        size: "h\"xw\"",
        award: "This painting is privately owned",
        portfolio: false,
        forSale: false,
        buyAt: ""
    },
    "StarLiner.png": {
        title: "StarLiner",
        image: "assets/Art/StarLiner.png",
        thumb: "assets/Art/thumbs/StarLiner.jpg",
        date: "November 19, 2026",
        size: "24\"x18\"",
        award: 
        "Shown in Art League of Long Island Members' Show. " + 
        "Merit award in Grey Cube Gallery 'Abstract Art Show' Exhibition",
        portfolio: true,
        forSale: true,
        buyAt: ""
    }
    
};

// onionring.js is made up of four files - onionring-widget.js, onionring-index.js, onionring-variables.js (this one!), and onionring.css
// it's licensed under the cooperative non-violent license (CNPL) v4+ (https://thufie.lain.haus/NPL.html)
// it was originally made by joey + mord of allium (蒜) house, last updated 2020-11-24

// === ONIONRING-VARIABLES ===
//this file contains the stuff you edit to set up your specific webring

//the full URLs of all the sites in the ring
var sites = [
  {
    name: "Web1.0同盟",
    url: "https://gebecy.github.io/web10unite/index.html",
    nsfw: false,
    img: "https://gebecy.github.io/web10unite/img/web10banner.webp",
  },
  {
    name: "Kyommkin",
    url: "https://higashibatown.web.fc2.com/",
    nsfw: false,
    img: "https://higashibatown.web.fc2.com/banner.png",
  },
  {
    name: "Future Grave",
    url: "https://mablespace.yakiuchi.com/",
    nsfw: false,
    img: "https://gebecy.github.io/web10unite/img/fg_banner.gif",
  },
  {
    name: "エのめくん",
    url: "http://enomeeee.blog.fc2.com/",
    nsfw: false,
    img: "https://gebecy.github.io/web10unite/img/enobnr.png",
  },
  {
    name: "無病息災",
    url: "https://goodlife19.netlify.app/",
    nsfw: false,
    img: "https://hstorage.io/dl/20241208231804_396a78514974.png",
  },
  {
    name: "ふわふわ",
    url: "https://con.jp/",
    nsfw: false,
    img: "https://gebecy.github.io/web10unite/img/banner_l.png",
  },
  {
    name: "大山崎すとりぃむ",
    url: "https://koitsu100dora.net/",
    nsfw: false,
    img: "https://koitsu100dora.net/images/banner/bnr015.png",
  },
  {
    name: "lycolia.info",
    url: "https://lycolia.info/",
    nsfw: false,
    img: "https://gebecy.github.io/web10unite/img/site-banner.png",
  },
  {
    name: "こうちゃん50da4のWebサイト",
    url: "https://kouchan50da4.f5.si/",
    nsfw: false,
    img: "https://kouchan50da4.f5.si/images/mini_banner2.png",
  },
  {
    name: "佐倉葉ウェブ文化研究室",
    url: "https://websitemap.sakura.ne.jp/",
    nsfw: false,
    img: "https://gebecy.github.io/web10unite/img/sakuraba_banner.gif",
  },
  {
    name: "NIITOU's ホームページ",
    url: "https://ss1.xrea.com/niitouakuta.s205.xrea.com/index.html",
    nsfw: false,
    img: "https://gebecy.github.io/web10unite/img/niitou_200x40.png",
  },
  {
    name: "I/O.mes",
    url: "https://cbl.rgr.jp/",
    nsfw: true,
    img: "https://cbl.rgr.jp/banner.png",
  },
  {
    name: "星屑べーかりー",
    url: "https://stardustbakery.jp/",
    nsfw: false,
    img: "https://gebecy.github.io/web10unite/img/banner-1-20040.png",
  },
  {
    name: "ジョンノート",
    url: "https://johnnote.skr.jp/",
    nsfw: false,
    img: "https://johnnote.skr.jp/img/banner001.png",
  },
  {
    name: "uga.dev",
    url: "https://uga.dev",
    nsfw: false,
    img: "https://gebecy.github.io/web10unite/img/nobanner.webp",
  },
  {
    name: "Umaneko Toon Lab",
    url: "https://drumanekotoonlab.monster/",
    nsfw: false,
    img: "https://gebecy.github.io/web10unite/img/banner3.png",
  },
  {
    name: "NOMORE",
    url: "https://nomore.web.fc2.com/",
    nsfw: false,
    img: "https://nomore.web.fc2.com/banner.png",
  },
  {
    name: "Neo's World",
    url: "https://neos21.net/",
    nsfw: false,
    img: "https://neos21.net/about/banner-200x40-01.png",
  },
  {
    name: "はらぺこまぁち【健全】",
    url: "https://hrpk.yukitoyath.jp/g/",
    nsfw: false,
    img: "https://gebecy.github.io/web10unite/img/banner_g.jpg",
  },
  {
    name: "黒糖丸部屋のほめぱげ",
    url: "https://sumo.bibanana.com/",
    nsfw: false,
    img: "https://sumo.bibanana.com/banner.png",
  },
  {
    name: "shoggi",
    url: "https://www.cybersoda.blog/u/shoggi/",
    nsfw: false,
    img: "https://gebecy.github.io/web10unite/img/nobanner.webp",
  },
  {
    name: "るるせなーれ",
    url: "https://rrsenale.com/",
    nsfw: false,
    img: "https://rrsenale.com/wp-content/uploads/2025/02/72ea58f3ccebb1dee0ebbe46790c9817.jpg",
  },
  {
    name: "ao",
    url: "https://aozzz.blogspot.com/",
    nsfw: false,
    img: "https://gebecy.github.io/web10unite/img/nobanner.webp",
  },
];

//the name of the ring
var ringName = "Web1.0ﾄﾞｳﾒｲ";

/* the unique ID of the widget. two things to note:
 1) make sure there are no spaces in it - use dashes or underscores if you must
 2) remember to change 'webringid' in the widget code you give out and all instances of '#webringid' in the css file to match this value!*/
var ringID = "web1_0";

//should the widget include a link to an index page?
var useIndex = true;
//the full URL of the index page. if you're not using one, you don't have to specify anything here
var indexPage = "https://gebecy.github.io/web10unite/members.html";

//should the widget include a random button?
var useRandom = true;

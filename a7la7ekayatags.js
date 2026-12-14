$(document).ready(function() {
    var stopWords = ['في', 'من', 'على', 'الى', 'إلى', 'عن', 'مع', 'هذا', 'هذه', 'تم', 'كان', 'كيف', 'ماذا', 'متى', 'أين', 'هل', 'لا', 'لم', 'لن', 'إن', 'أن', 'أو', 'ثم', 'الذي', 'التي', 'كل', 'بعض', 'غير', 'هو', 'هي', 'هم', 'نحن', 'أنا', 'أنت', 'يا', 'لقد', 'قد', 'بين', 'كما', 'ذلك', 'تلك', 'هنا', 'هناك', 'فقط', 'إلا', 'بها', 'به', 'عليه', 'إليه', 'فيه', 'منه', 'وما', 'بما', 'والذي', 'والتي', 'ليس', 'تكون', 'يكون', 'كانت', 'عليهم', 'إليكم', 'ولكن', 'أنه', 'الذين', 'وهو', 'وهي', 'وهم', 'وقال', 'قال', 'يقول', 'وتم', 'أنها', 'لأن', 'وفي', 'ومن', 'وإذا', 'أيضا', 'الكثير', 'العديد', 'بينما', 'بسبب', 'حيث', 'نحو', 'خلال', 'دون', 'كلها', 'كلهم', 'جميع', 'عند', 'عندما', 'بعد', 'قبل', 'حتى', 'جدا', 'مما', 'عنها', 'عنه', 'لها', 'له', 'تمت', 'اليوم', 'أمس', 'غدا', 'شكرا', 'لكم', 'جزاك', 'الله', 'خيرا', 'موضوع', 'طريقة', 'كيفية', 'السلام', 'عليكم', 'ورحمة', 'وبركاته', 'بسم', 'الرحمن', 'الرحيم', 'يمكن', 'يعتبر', 'تقوم', 'يقوم', 'يتم', 'بأن', 'إنها', 'فإن', 'أكثر', 'أقل', 'اللاتي', 'هؤلاء', 'أجل', 'سوف', 'صار', 'أصبح', 'مباشرة', 'جعل', 'عليك', 'دائما', 'أحيانا', 'فعلا', 'أبدا', 'وبعد', 'اللائي', 'اللواتي', 'التالي', 'التالية', 'السابق', 'السابقة', 'صور', 'صورة', 'تحميل', 'تنزيل', 'برنامج', 'تطبيق', 'حصريا', 'مجانا', 'برابط', 'مباشر', 'ميديا', 'فاير', 'رد', 'مشاهدة', 'مشاركة', 'أهلا', 'سهلا', 'مرحبا', 'شرح', 'مفصل', 'حصري', 'منتديات', 'المنتدى', 'منتدى', 'عضو', 'أعضاء', 'مدير', 'مشرف', 'تحديث', 'جديد', 'قديم', 'الآن', 'الان', 'جاري', 'افضل', 'أفضل', 'احسن', 'أحسن', 'اكبر', 'أكبر', 'اصغر', 'أصغر', 'اول', 'أول', 'اخر', 'آخر', 'ثاني', 'ثالث', 'رابع', 'خامس', 'سادس', 'سابع', 'ثامن', 'تاسع', 'عاشر', 'فإننا', 'بأننا', 'لأننا', 'وإنما', 'بيننا', 'علينا', 'إلينا', 'منكم', 'منهم', 'عنكم', 'عنهم', 'فيهم', 'فيكم', 'بكم', 'بهم', 'إياك', 'إياكم', 'إياه', 'إياهم', 'أي', 'أية', 'أيها', 'أيتها', 'بلى', 'نعم', 'كلا', 'ربما', 'عسى', 'ليت', 'لعل', 'كأن', 'كأنما', 'حسب', 'بئس', 'إذ', 'إذا', 'مهما', 'حيثما', 'كيفما', 'كلما', 'ريثما', 'طالما', 'بدل', 'عوض', 'أمام', 'خلف', 'وراء', 'فوق', 'تحت', 'يمين', 'يسار', 'شمال', 'جنوب', 'شرق', 'غرب', 'داخل', 'خارج', 'وسط', 'جانب', 'إزاء', 'حذاء', 'تجاه', 'تلقاء', 'شطر', 'لدى', 'لدي', 'لديه', 'لديها', 'لديهم', 'لدينا', 'إياي', 'إيانا', 'هاتي', 'هات', 'تعال', 'إلي', 'إليكما', 'إليكن', 'رويدك', 'دونك', 'بله', 'حي', 'هيا', 'هلم', 'صه', 'مه', 'أف', 'وي', 'واها', 'آه', 'آمين', 'آخ', 'إي', 'ألا', 'أما', 'إما', 'لولا', 'لوما', 'هلا', 'والله', 'تالله', 'بالله'];

    var firstPostTitle = $(".postdetails").first();
    var firstPostBody = $(".postbody").first();
    
    var titleText = firstPostTitle.text().replace("موضوع:", "");
    var bodyText = firstPostBody.text();

    function cleanWord(word) {
        if (word.length > 4 && (word.startsWith('وال') || word.startsWith('فال') || word.startsWith('بال') || word.startsWith('كال') || word.startsWith('لل'))) {
            return word.startsWith('لل') ? 'ال' + word.substring(2) : word.substring(1);
        }
        if (word.length > 3 && (word.startsWith('و') || word.startsWith('ف') || word.startsWith('ب') || word.startsWith('ك') || word.startsWith('ل'))) {
            return word.substring(1);
        }
        return word;
    }

    function getKeywords(text, baseWeight) {
        var wordCounts = {};
        var words = text.match(/[\u0621-\u064A]+/g);
        
        if (words) {
            words.forEach(function(rawWord) {
                var word = cleanWord(rawWord);
                
                if (word.length >= 3 && stopWords.indexOf(word) === -1) {
                    var score = baseWeight;
                    
                    if (word.startsWith('ال')) score += 3;
                    if (word.endsWith('ة') || word.endsWith('ات') || word.endsWith('ون') || word.endsWith('ين')) score += 2;
                    if (word.length > 7) score += 1;

                    wordCounts[word] = (wordCounts[word] || 0) + score;
                }
            });
        }
        return wordCounts;
    }

    var titleKeywords = getKeywords(titleText, 15);
    var bodyKeywords = getKeywords(bodyText, 1);
    var finalKeywords = {};

    for(var w in titleKeywords) finalKeywords[w] = titleKeywords[w];
    
    for(var w in bodyKeywords) {
        if(finalKeywords[w]) {
            finalKeywords[w] += bodyKeywords[w];
        } else if (bodyKeywords[w] > 2) {
            finalKeywords[w] = bodyKeywords[w];
        }
    }

    var sortedWords = Object.keys(finalKeywords).sort(function(a, b) {
        return finalKeywords[b] - finalKeywords[a];
    });

    var maxTags = 12;
    var minTags = 5;
    var selectedTags = sortedWords.slice(0, maxTags);

    if(selectedTags.length >= minTags) {
        var tagsHtml = '';
        var postHtml = firstPostBody.html();
        
        var tagsForLinking = selectedTags.slice().sort(function(a, b) {
            return b.length - a.length;
        });

        $.each(tagsForLinking, function(index, tag) {
            tagsHtml += '<a href="/search?mode=searchbox&search_keywords=' + encodeURIComponent(tag) + '" class="a7la-auto-tag-item" title="البحث عن: ' + tag + '">' + tag + '</a>';
            
            var regex = new RegExp("(?![^<]*>)(^|[^\\u0621-\\u064A])(" + tag + ")(?=[^\\u0621-\\u064A]|$)", "g");
            var replaced = false;
            postHtml = postHtml.replace(regex, function(match, p1, p2) {
                if (!replaced) {
                    replaced = true;
                    return p1 + '<a href="/search?mode=searchbox&search_keywords=' + encodeURIComponent(p2) + '" style="color: #3793ff; font-weight: bold; text-decoration: underline;" title="البحث في المنتدى عن: ' + p2 + '">' + p2 + '</a>';
                }
                return match;
            });
        });
        
        firstPostBody.html(postHtml);
        
        $("#a7la7ekaya-auto-tags").html(tagsHtml);
        $("#tags-a7la7ekaya-table").show();
    }
});





(function () {
    var A7LA7EKAYA_CACHE_KEY = 'a7la7ekaya_honor_board_v2';
    var A7LA7EKAYA_CACHE_TTL = 10 * 60 * 1000;

    var A7LA7EKAYA_ICONS = {
        sun: '<svg class="a7la7ekaya-svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0-5h-1v3h2V2h-1zm0 17h-1v3h2v-3h-1zM4.22 5.64l1.41-1.41L7.75 6.35 6.34 7.76 4.22 5.64zm12.02 12.02l1.41-1.41 2.12 2.12-1.41 1.41-2.12-2.12zM2 11v2h3v-2H2zm17 0v2h3v-2h-3zM6.34 16.24l1.41 1.41-2.12 2.12-1.41-1.41 2.12-2.12zm12.02-12.02l1.41 1.41-2.12 2.12-1.41-1.41 2.12-2.12z"/></svg>',
        medal: '<svg class="a7la7ekaya-svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-4 12.74V22l4-2 4 2v-7.26A7 7 0 0 0 12 2zm0 10a5 5 0 1 1 0-10 5 5 0 0 1 0 10z"/></svg>',
        star: '<svg class="a7la7ekaya-svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
        crown: '<svg class="a7la7ekaya-svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm0 2h14v2H5v-2z"/></svg>',
        flame: '<svg class="a7la7ekaya-svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 2c.2 3.1-1.7 5.2-3.4 7-1.6 1.7-3.1 3.3-3.1 6a5 5 0 0 0 10 0c0-3.3-2.1-5.6-3.5-8.5-.4-.8-.1-2.5 0-4.5z"/></svg>',
        chat: '<svg class="a7la7ekaya-svg" width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>',
        heart: '<svg class="a7la7ekaya-svg" width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
        point: '<svg class="a7la7ekaya-svg" width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
        topic: '<svg class="a7la7ekaya-svg" width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm-1 7V3.5L18.5 9H13z"/></svg>'
    };

    // ================= نظام التكيف التلقائي مع ألوان أي منتدى =================
    function a7la7ekayaParseColor(str) {
        if (!str || str === 'transparent' || str === 'none') return null;
        var m = str.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/i);
        if (m) {
            var a = (m[4] !== undefined) ? parseFloat(m[4]) : 1;
            if (a < 0.05) return null;
            return { r: parseInt(m[1], 10), g: parseInt(m[2], 10), b: parseInt(m[3], 10) };
        }
        var hex = str.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
        if (hex) {
            var h = hex[1];
            if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
            return {
                r: parseInt(h.substr(0, 2), 16),
                g: parseInt(h.substr(2, 2), 16),
                b: parseInt(h.substr(4, 2), 16)
            };
        }
        return null;
    }

    function a7la7ekayaExtractGradientColor(bgImg) {
        if (!bgImg || bgImg === 'none') return null;
        var m = bgImg.match(/rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+(?:\s*,\s*[\d.]+)?\s*\)|#[0-9a-fA-F]{3,6}/);
        return m ? a7la7ekayaParseColor(m[0]) : null;
    }

    function a7la7ekayaRgbStr(c) {
        return 'rgb(' + Math.round(c.r) + ', ' + Math.round(c.g) + ', ' + Math.round(c.b) + ')';
    }

    function a7la7ekayaRgbaStr(c, a) {
        return 'rgba(' + Math.round(c.r) + ', ' + Math.round(c.g) + ', ' + Math.round(c.b) + ', ' + a + ')';
    }

    function a7la7ekayaMixColor(c1, c2, weight) {
        var w = Math.max(0, Math.min(1, weight));
        return {
            r: c1.r * (1 - w) + c2.r * w,
            g: c1.g * (1 - w) + c2.g * w,
            b: c1.b * (1 - w) + c2.b * w
        };
    }

    function a7la7ekayaLuminance(c) {
        return (0.299 * c.r + 0.587 * c.g + 0.114 * c.b) / 255;
    }

    function a7la7ekayaIsNearWhite(c) {
        return c.r > 238 && c.g > 238 && c.b > 238;
    }

    function isInsideA7la7ekayaBoard(el) {
        return el && el.closest && el.closest('#a7la7ekaya-honor-board');
    }

    function a7la7ekayaFindBgColor(selectors, skipNearWhite) {
        for (var i = 0; i < selectors.length; i++) {
            var els = document.querySelectorAll(selectors[i]);
            for (var j = 0; j < els.length; j++) {
                if (isInsideA7la7ekayaBoard(els[j])) continue;
                var cs = window.getComputedStyle(els[j]);
                var c = a7la7ekayaParseColor(cs.backgroundColor) || a7la7ekayaExtractGradientColor(cs.backgroundImage);
                if (!c) continue;
                if (skipNearWhite && a7la7ekayaIsNearWhite(c)) continue;
                return c;
            }
        }
        return null;
    }

    function a7la7ekayaFindBorderColor(selectors, surfaceColor) {
        for (var i = 0; i < selectors.length; i++) {
            var els = document.querySelectorAll(selectors[i]);
            for (var j = 0; j < els.length; j++) {
                if (isInsideA7la7ekayaBoard(els[j])) continue;
                var cs = window.getComputedStyle(els[j]);
                var b = a7la7ekayaParseColor(cs.borderTopColor) || a7la7ekayaParseColor(cs.borderBottomColor) || a7la7ekayaParseColor(cs.borderLeftColor);
                if (!b) continue;
                if (surfaceColor && Math.abs(b.r - surfaceColor.r) < 10 && Math.abs(b.g - surfaceColor.g) < 10 && Math.abs(b.b - surfaceColor.b) < 10) {
                    continue;
                }
                return b;
            }
        }
        return null;
    }

    function applyA7la7ekayaAdaptiveTheme() {
        var board = document.getElementById('a7la7ekaya-honor-board');
        if (!board || !window.getComputedStyle) return;

        var primary = a7la7ekayaFindBgColor([
            '.a7la-stat-header',
            'th.thHead', 'th.thTop', 'table.forumline th',
            'td.catHead', 'td.cat', '.tcat', '.thead',
            '.forabg .header', '.forumbg .header', '.module .h3',
            '.btn-modern', '.button1', 'input.mainoption',
            '.navbar', '#main-menu'
        ], true);

        if (!primary) {
            var linkEls = document.querySelectorAll('#page-body a, .topictitle, .sp-title, a');
            for (var k = 0; k < linkEls.length; k++) {
                if (isInsideA7la7ekayaBoard(linkEls[k])) continue;
                var lc = a7la7ekayaParseColor(window.getComputedStyle(linkEls[k]).color);
                if (lc && !a7la7ekayaIsNearWhite(lc) && a7la7ekayaLuminance(lc) < 0.72) {
                    primary = lc;
                    break;
                }
            }
        }
        if (!primary) primary = { r: 122, g: 8, b: 8 };

        var surface = a7la7ekayaFindBgColor([
            '.a7la-stat-content',
            'table.forumline td.row1', '.tborder td.alt1',
            '.sp-right-card', '.panel', '.forabg .row',
            '#page-body', '#wrap', 'body'
        ], false);

        if (!surface) {
            surface = a7la7ekayaParseColor(window.getComputedStyle(document.body).backgroundColor) || { r: 255, g: 250, b: 245 };
        }

        var isDarkTheme = a7la7ekayaLuminance(surface) < 0.45;
        var white = { r: 255, g: 255, b: 255 };
        var black = { r: 0, g: 0, b: 0 };

        var primaryDark = a7la7ekayaMixColor(primary, black, 0.28);
        var primaryLight = a7la7ekayaMixColor(primary, white, 0.16);
        var onPrimary = a7la7ekayaLuminance(primary) > 0.58 ? '#111827' : '#ffffff';

        var bgSoft = isDarkTheme ? a7la7ekayaMixColor(surface, black, 0.22) : a7la7ekayaMixColor(surface, primary, 0.05);
        var cardBg = isDarkTheme ? a7la7ekayaMixColor(surface, white, 0.06) : (a7la7ekayaLuminance(surface) > 0.96 ? white : a7la7ekayaMixColor(surface, white, 0.65));
        var textColor = isDarkTheme ? '#f1f5f9' : '#1f2937';
        var mutedColor = isDarkTheme ? '#cbd5e1' : '#64748b';
        var linkPrimary = isDarkTheme && a7la7ekayaLuminance(primary) < 0.35 ? a7la7ekayaMixColor(primary, white, 0.55) : primary;

        var border = a7la7ekayaFindBorderColor([
            '.a7la-stat-box', 'table.forumline', '.tborder', '.sp-left-card', '.panel'
        ], surface);
        if (!border) {
            border = isDarkTheme ? a7la7ekayaMixColor(surface, white, 0.18) : a7la7ekayaMixColor(surface, primary, 0.22);
        }

        var accent = { r: 212, g: 175, b: 55 };
        var bodyFont = window.getComputedStyle(document.body).fontFamily;

        board.style.setProperty('--a7la7ekaya-primary', a7la7ekayaRgbStr(linkPrimary));
        board.style.setProperty('--a7la7ekaya-primary-dark', a7la7ekayaRgbStr(primaryDark));
        board.style.setProperty('--a7la7ekaya-primary-light', a7la7ekayaRgbStr(primaryLight));
        board.style.setProperty('--a7la7ekaya-on-primary', onPrimary);
        board.style.setProperty('--a7la7ekaya-accent', a7la7ekayaRgbStr(accent));
        board.style.setProperty('--a7la7ekaya-bg', a7la7ekayaRgbStr(surface));
        board.style.setProperty('--a7la7ekaya-bg-soft', a7la7ekayaRgbStr(bgSoft));
        board.style.setProperty('--a7la7ekaya-card-bg', a7la7ekayaRgbStr(cardBg));
        board.style.setProperty('--a7la7ekaya-text', textColor);
        board.style.setProperty('--a7la7ekaya-muted', mutedColor);
        board.style.setProperty('--a7la7ekaya-border', a7la7ekayaRgbStr(border));
        board.style.setProperty('--a7la7ekaya-chip-bg', a7la7ekayaRgbaStr(linkPrimary, isDarkTheme ? 0.22 : 0.09));
        board.style.setProperty('--a7la7ekaya-shadow', isDarkTheme ? 'rgba(0, 0, 0, 0.45)' : a7la7ekayaRgbaStr(primaryDark, 0.14));
        if (bodyFont) {
            board.style.setProperty('--a7la7ekaya-font', bodyFont);
        }
    }

    // ================= أدوات المعالجة وقراءة البيانات =================
    function a7la7ekayaEscapeHtml(str) {
        return String(str || '').replace(/[&<>"']/g, function (m) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
        });
    }

    function a7la7ekayaToEnglishDigits(str) {
        return String(str || '')
            .replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
            .replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); });
    }

    function a7la7ekayaNormalizeArabic(str) {
        return a7la7ekayaToEnglishDigits(str)
            .replace(/[\u064B-\u065F\u0670\u0640\u202F]/g, '')
            .replace(/[أإآ]/g, 'ا')
            .replace(/ة/g, 'ه')
            .replace(/[:：\s]+/g, ' ')
            .trim()
            .toLowerCase();
    }

    function a7la7ekayaNormalizeProfilePath(rawHref) {
        if (!rawHref) return '';
        try {
            var u = new URL(rawHref, window.location.origin);
            var path = u.pathname + u.search;
            if (/^\/u\d+(?:-[^/?#]+)?$/i.test(u.pathname) || /^\/profile\?.*u=\d+/i.test(path)) {
                return path;
            }
        } catch (e) {}
        return '';
    }

    function a7la7ekayaCleanLinkName(link) {
        if (!link) return '';
        var clone = link.cloneNode(true);
        var icons = clone.querySelectorAll('.group-icon, i.material-icons, i.fa, i.fas, i.far');
        for (var i = 0; i < icons.length; i++) {
            if (icons[i].parentNode) icons[i].parentNode.removeChild(icons[i]);
        }
        return (clone.textContent || '').replace(/\u202F/g, ' ').trim();
    }

    function a7la7ekayaGetCache() {
        try {
            var raw = localStorage.getItem(A7LA7EKAYA_CACHE_KEY);
            if (!raw) return null;
            var obj = JSON.parse(raw);
            if (Date.now() - obj.time > A7LA7EKAYA_CACHE_TTL) return null;
            return obj.data;
        } catch (e) {
            return null;
        }
    }

    function a7la7ekayaSetCache(data) {
        try {
            localStorage.setItem(A7LA7EKAYA_CACHE_KEY, JSON.stringify({ time: Date.now(), data: data }));
        } catch (e) {}
    }

    function a7la7ekayaValidAvatar(src) {
        if (!src) return false;
        var s = src.toLowerCase();
        if (s.indexOf('empty.gif') !== -1 || s.indexOf('blank.gif') !== -1 ||
            s.indexOf('spacer') !== -1 || s.indexOf('noavatar') !== -1) {
            return false;
        }
        return true;
    }

    function a7la7ekayaExtractAvatar(doc, memberName) {
        var spAvatarImg = doc.querySelector('.simple-profile-container .sp-avatar img, .sp-left-card .sp-avatar img, .sp-avatar img');
        if (spAvatarImg && a7la7ekayaValidAvatar(spAvatarImg.getAttribute('src'))) {
            return spAvatarImg.getAttribute('src');
        }
        var normName = (memberName || '').trim();
        if (normName) {
            var altImgs = doc.querySelectorAll('#profile-advanced-avatar img, #profile-advanced-right img, .forumline img');
            for (var i = 0; i < altImgs.length; i++) {
                var alt = (altImgs[i].getAttribute('alt') || '').trim();
                if (alt === normName && a7la7ekayaValidAvatar(altImgs[i].getAttribute('src'))) {
                    return altImgs[i].getAttribute('src');
                }
            }
        }
        return '';
    }

    function a7la7ekayaExtractInteractions(doc) {
        var stats = { totalPosts: '', reputation: '', points: '', topics: '', rank: '', online: false };

        var rankEl = doc.querySelector('.simple-profile-container .sp-rank, .sp-left-card .sp-rank');
        if (rankEl) {
            var rankText = rankEl.textContent.replace(/\s+/g, ' ').trim();
            if (rankText) stats.rank = rankText;
        }

        var leftCard = doc.querySelector('.simple-profile-container .sp-left-card, .sp-left-card');
        if (leftCard) {
            var leftDivs = leftCard.querySelectorAll('div');
            for (var d = 0; d < leftDivs.length; d++) {
                var txt = leftDivs[d].textContent.trim();
                if (txt === 'متصل' || txt === 'متصل الآن' || (txt.indexOf('متصل') !== -1 && txt.indexOf('غير متصل') === -1 && txt.length < 25)) {
                    stats.online = true;
                    break;
                }
            }
        }

        var postsField = doc.querySelector('#field_id-6 .field_uneditable');
        if (postsField) {
            var mP = a7la7ekayaToEnglishDigits(postsField.textContent).match(/[\d,]+/);
            if (mP) stats.totalPosts = mP[0];
        }

        var repField = doc.querySelector('#field_id-14 .field_uneditable');
        if (repField) {
            var mR = a7la7ekayaToEnglishDigits(repField.textContent).match(/[+-]?\d[\d,]*/);
            if (mR) stats.reputation = mR[0];
        }

        var spRows = doc.querySelectorAll('.simple-profile-container .sp-row, .sp-right-card .sp-row');
        for (var r = 0; r < spRows.length; r++) {
            var lblEl = spRows[r].querySelector('.sp-label');
            var valEl = spRows[r].querySelector('.sp-value .field_uneditable') || spRows[r].querySelector('.sp-value');
            if (!lblEl || !valEl) continue;

            var lbl = a7la7ekayaNormalizeArabic(lblEl.textContent);
            var valTxt = a7la7ekayaToEnglishDigits(valEl.textContent.trim());
            var mNum = valTxt.match(/([+-]?\d[\d,]*)/);
            if (!mNum) continue;
            var numVal = mNum[1];

            if (!stats.totalPosts && (lbl.indexOf('المساهمات') !== -1 || lbl.indexOf('المشاركات') !== -1)) {
                stats.totalPosts = numVal;
            } else if (!stats.reputation && (lbl.indexOf('السمعه') !== -1 || lbl.indexOf('التقييم') !== -1 || lbl.indexOf('الاعجاب') !== -1 || lbl.indexOf('تفاعل') !== -1)) {
                stats.reputation = numVal;
            } else if (!stats.points && (lbl.indexOf('النقاط') !== -1 || lbl.indexOf('نقاط') !== -1)) {
                stats.points = numVal;
            } else if (!stats.topics && lbl.indexOf('المواضيع') !== -1) {
                stats.topics = numVal;
            }
        }
        return stats;
    }

    function a7la7ekayaFetchProfile(member) {
        if (!member || !member.href) return Promise.resolve({ profileLoaded: false });
        return fetch(member.href, { credentials: 'same-origin' })
            .then(function (r) { return r.text(); })
            .then(function (html) {
                var doc = new DOMParser().parseFromString(html, 'text/html');
                return {
                    profileLoaded: true,
                    avatar: a7la7ekayaExtractAvatar(doc, member.name),
                    interactions: a7la7ekayaExtractInteractions(doc)
                };
            })
            .catch(function () {
                return { profileLoaded: false, avatar: '', interactions: {} };
            });
    }

    function a7la7ekayaExtractStatBox(doc, boxClass, periodSuffix) {
        var row = doc.querySelector('table.a7la-stat-box.' + boxClass + ' tr.list-row');
        if (!row) return null;

        var link = row.querySelector('a');
        if (!link) return null;

        var href = a7la7ekayaNormalizeProfilePath(link.getAttribute('href'));
        if (!href) return null;

        var colorEl = link.querySelector('[style*="color"]');
        var color = colorEl ? colorEl.style.color : '';
        var name = a7la7ekayaCleanLinkName(link) || (link.getAttribute('title') || '').trim();

        var countEl = row.querySelector('.a7la-stat-content-NBPOSTS, td:nth-child(3) span');
        var rawCount = countEl ? countEl.textContent.trim() : '';
        if (!rawCount) {
            var cutEl = row.querySelector('.text-cut');
            if (cutEl) {
                var mCut = a7la7ekayaToEnglishDigits(cutEl.textContent).match(/(\d[\d,]*)\s*$/);
                if (mCut) rawCount = mCut[1] + ' مساهمة';
            }
        }

        var countDisplay = rawCount;
        if (rawCount && periodSuffix && rawCount.indexOf(periodSuffix) === -1) {
            countDisplay = rawCount + ' ' + periodSuffix;
        }

        return {
            name: name,
            href: href,
            color: color,
            countText: countDisplay,
            avatar: '',
            interactions: {}
        };
    }

    function a7la7ekayaPurePostsFromCell(cell) {
        if (!cell) return '';
        var txt = a7la7ekayaNormalizeArabic(cell.textContent).replace(/,/g, '').trim();
        if (!txt) return '';
        if (txt.indexOf('/') !== -1 || txt.indexOf(':') !== -1) return '';
        var m = txt.match(/^(\d+)(?:\s*(?:مساهمه|مساهمات|مشاركه|مشاركات|posts?|messages?))?$/i);
        if (m) return m[1];
        if (txt.length <= 20) {
            var m2 = txt.match(/\b(\d+)\b/);
            if (m2) return m2[1];
        }
        return '';
    }

    function a7la7ekayaFetchMemberlistTop(url, periodSuffix, fallbackLabel) {
        return fetch(url, { credentials: 'same-origin' })
            .then(function (r) { return r.text(); })
            .then(function (html) {
                var doc = new DOMParser().parseFromString(html, 'text/html');

                if (doc.querySelector('form[action*="login"] input[name="password"]') &&
                    !doc.querySelector('#memberlist, table.table1, th')) {
                    return { _status: 'login_required' };
                }

                var tables = doc.querySelectorAll('#memberlist, table.table1, table.forumline, table');
                for (var t = 0; t < tables.length; t++) {
                    var tbl = tables[t];
                    if (tbl.closest && tbl.closest('header, footer, nav, #header, #footer, .navbar')) continue;

                    var rows = tbl.querySelectorAll('tr');
                    var postsColIdx = -1;
                    var isMemberTable = (tbl.id === 'memberlist' || tbl.classList.contains('table1'));
                    var headerRowIndex = -1;

                    for (var hr = 0; hr < Math.min(rows.length, 4); hr++) {
                        var hCells = rows[hr].querySelectorAll('th, td');
                        var colCursor = 0;
                        var foundPostsInRow = -1;
                        var looksLikeHeader = false;

                        for (var h = 0; h < hCells.length; h++) {
                            var span = parseInt(hCells[h].getAttribute('colspan') || '1', 10) || 1;
                            var hTxt = a7la7ekayaNormalizeArabic(hCells[h].textContent);

                            if (hTxt.indexOf('المساهمات') !== -1 || hTxt.indexOf('المشاركات') !== -1 ||
                                hTxt === 'posts' || hTxt === 'messages' || hTxt.indexOf('مشاركات اليوم') !== -1) {
                                foundPostsInRow = colCursor;
                                looksLikeHeader = true;
                            }
                            if (hTxt.indexOf('اسم العضو') !== -1 || hTxt.indexOf('تاريخ التسجيل') !== -1 ||
                                hTxt.indexOf('اخر زياره') !== -1 || hTxt === 'username' || hTxt === '#') {
                                looksLikeHeader = true;
                            }
                            colCursor += span;
                        }

                        if (looksLikeHeader) {
                            isMemberTable = true;
                            headerRowIndex = hr;
                            if (foundPostsInRow !== -1) {
                                postsColIdx = foundPostsInRow;
                                break;
                            }
                        }
                    }

                    if (!isMemberTable) continue;

                    for (var i = headerRowIndex + 1; i < rows.length; i++) {
                        if (rows[i].querySelector('th')) continue;
                        var cells = rows[i].querySelectorAll('td');
                        if (cells.length < 3) continue;

                        var links = rows[i].querySelectorAll('a');
                        var chosenLink = null;
                        var chosenHref = '';
                        var chosenName = '';

                        for (var l = 0; l < links.length; l++) {
                            var p = a7la7ekayaNormalizeProfilePath(links[l].getAttribute('href'));
                            if (!p) continue;
                            var txtName = a7la7ekayaCleanLinkName(links[l]);
                            if (txtName) {
                                chosenLink = links[l];
                                chosenHref = p;
                                chosenName = txtName;
                                break;
                            } else if (!chosenLink) {
                                chosenLink = links[l];
                                chosenHref = p;
                                chosenName = (links[l].getAttribute('title') || '').trim();
                            }
                        }

                        if (!chosenLink || !chosenHref || !chosenName) continue;

                        var postsNum = '';
                        if (postsColIdx !== -1 && cells[postsColIdx]) {
                            postsNum = a7la7ekayaPurePostsFromCell(cells[postsColIdx]);
                        }

                        if (!postsNum) {
                            var linkCellIdx = 0;
                            for (var c = 0; c < cells.length; c++) {
                                if (cells[c].contains(chosenLink)) { linkCellIdx = c; break; }
                            }
                            for (var c2 = linkCellIdx + 1; c2 < cells.length; c2++) {
                                if (cells[c2].querySelector('a[href*="privmsg"], a[href*="email"], img')) continue;
                                var candidate = a7la7ekayaPurePostsFromCell(cells[c2]);
                                if (candidate) {
                                    postsNum = candidate;
                                    break;
                                }
                            }
                        }

                        var colorEl = chosenLink.querySelector('[style*="color"]');
                        var color = colorEl ? colorEl.style.color : '';
                        var countLabel = postsNum ? (postsNum + ' ' + periodSuffix) : fallbackLabel;

                        return {
                            name: chosenName,
                            href: chosenHref,
                            color: color,
                            countText: countLabel,
                            avatar: '',
                            interactions: {}
                        };
                    }
                }
                return null;
            })
            .catch(function () { return null; });
    }

    function a7la7ekayaRenderCard(cardId, iconKey, member, emptyMessage) {
        var card = document.getElementById(cardId);
        if (!card) return;
        var body = card.querySelector('.a7la7ekaya-body');
        if (!body) return;

        if (member && member._status === 'login_required') {
            body.innerHTML = '<div class="a7la7ekaya-empty">سجّل الدخول لعرض متصدر اليوم</div>';
            return;
        }

        if (!member || !member.name) {
            body.innerHTML = '<div class="a7la7ekaya-empty">' + a7la7ekayaEscapeHtml(emptyMessage) + '</div>';
            return;
        }

        var profileUrl = a7la7ekayaNormalizeProfilePath(member.href) || '#';
        var firstLetter = a7la7ekayaEscapeHtml(member.name.charAt(0).toUpperCase());
        var avatarHtml = member.avatar
            ? '<img class="a7la7ekaya-avatar-img" src="' + a7la7ekayaEscapeHtml(member.avatar) + '" alt="' + a7la7ekayaEscapeHtml(member.name) + '" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';">' +
              '<div class="a7la7ekaya-avatar-fallback" style="display:none;">' + firstLetter + '</div>'
            : '<div class="a7la7ekaya-avatar-fallback">' + firstLetter + '</div>';

        var colorStyle = member.color ? ' style="color:' + a7la7ekayaEscapeHtml(member.color) + ';"' : '';
        var inter = member.interactions || {};
        var onlineBadge = inter.online ? '<span class="a7la7ekaya-online-dot" title="متصل الآن"></span>' : '';
        var rankHtml = inter.rank ? '<div class="a7la7ekaya-rank-title">' + a7la7ekayaEscapeHtml(inter.rank) + '</div>' : '';
        var badgeSvg = A7LA7EKAYA_ICONS[iconKey] || A7LA7EKAYA_ICONS.star;

        var interItems = [];
        if (inter.totalPosts) {
            interItems.push('<span class="a7la7ekaya-inter-item">' + A7LA7EKAYA_ICONS.chat + '<span>الكل:</span> <b>' + a7la7ekayaEscapeHtml(inter.totalPosts) + '</b></span>');
        }
        if (inter.reputation) {
            interItems.push('<span class="a7la7ekaya-inter-item">' + A7LA7EKAYA_ICONS.heart + '<span>السمعة:</span> <b>' + a7la7ekayaEscapeHtml(inter.reputation) + '</b></span>');
        }
        if (inter.points) {
            interItems.push('<span class="a7la7ekaya-inter-item">' + A7LA7EKAYA_ICONS.point + '<span>النقاط:</span> <b>' + a7la7ekayaEscapeHtml(inter.points) + '</b></span>');
        }
        if (inter.topics) {
            interItems.push('<span class="a7la7ekaya-inter-item">' + A7LA7EKAYA_ICONS.topic + '<span>المواضيع:</span> <b>' + a7la7ekayaEscapeHtml(inter.topics) + '</b></span>');
        }
        var interHtml = interItems.length
            ? '<div class="a7la7ekaya-interactions">' + interItems.join('') + '</div>'
            : '';

        body.innerHTML =
            '<div class="a7la7ekaya-avatar-wrap">' +
                '<div class="a7la7ekaya-avatar-ring">' + avatarHtml + '</div>' +
                '<div class="a7la7ekaya-crown">' + badgeSvg + '</div>' +
                onlineBadge +
            '</div>' +
            '<div class="a7la7ekaya-username">' +
                '<a href="' + a7la7ekayaEscapeHtml(profileUrl) + '"' + colorStyle + '>' + a7la7ekayaEscapeHtml(member.name) + '</a>' +
            '</div>' +
            rankHtml +
            (member.countText ? '<div class="a7la7ekaya-stats">' + A7LA7EKAYA_ICONS.flame + '<span>' + a7la7ekayaEscapeHtml(member.countText) + '</span></div>' : '') +
            interHtml +
            '<a class="a7la7ekaya-profile-btn" href="' + a7la7ekayaEscapeHtml(profileUrl) + '">عرض الملف الشخصي</a>';
    }

    function loadA7la7ekayaHonorBoard(forceRefresh) {
        applyA7la7ekayaAdaptiveTheme();

        if (!forceRefresh) {
            var cached = a7la7ekayaGetCache();
            if (cached) {
                a7la7ekayaRenderCard('a7la7ekaya-card-day', 'sun', cached.day, 'لا يوجد مشاركون اليوم حتى الآن');
                a7la7ekayaRenderCard('a7la7ekaya-card-week', 'medal', cached.week, 'لا يوجد نشاط مسجل هذا الأسبوع');
                a7la7ekayaRenderCard('a7la7ekaya-card-month', 'star', cached.month, 'لا يوجد نشاط مسجل هذا الشهر');
                a7la7ekayaRenderCard('a7la7ekaya-card-overall', 'crown', cached.overall, 'لا تتوفر بيانات متصدر المنتدى');
                return;
            }
        }

        var dayMember = a7la7ekayaExtractStatBox(document, 'area-today', 'اليوم');
        var weekMember = a7la7ekayaExtractStatBox(document, 'area-week', 'هذا الأسبوع');
        var monthMember = a7la7ekayaExtractStatBox(document, 'area-year', 'هذه السنة') ||
                          a7la7ekayaExtractStatBox(document, 'area-month', 'هذا الشهر');
        var overallMember = a7la7ekayaExtractStatBox(document, 'area-posters', 'بالمنتدى');

        var needHomeFetch = !document.querySelector('table.a7la-stat-box.area-week') ||
                            !document.querySelector('table.a7la-stat-box.area-month') ||
                            !document.querySelector('table.a7la-stat-box.area-posters');

        var homePromise = needHomeFetch
            ? fetch('/', { credentials: 'same-origin' })
                .then(function (r) { return r.text(); })
                .then(function (html) {
                    var doc = new DOMParser().parseFromString(html, 'text/html');
                    if (!dayMember) dayMember = a7la7ekayaExtractStatBox(doc, 'area-today', 'اليوم');
                    if (!weekMember) weekMember = a7la7ekayaExtractStatBox(doc, 'area-week', 'هذا الأسبوع');
                    if (!monthMember) {
                        monthMember = a7la7ekayaExtractStatBox(doc, 'area-year', 'هذه السنة') ||
                                      a7la7ekayaExtractStatBox(doc, 'area-month', 'هذا الشهر');
                    }
                    if (!overallMember) overallMember = a7la7ekayaExtractStatBox(doc, 'area-posters', 'بالمنتدى');
                })
                .catch(function () {})
            : Promise.resolve();

        var dayPromise = dayMember
            ? Promise.resolve(dayMember)
            : a7la7ekayaFetchMemberlistTop('/memberlist?mode=today_posters', 'مساهمة اليوم', 'نجم اليوم');

        Promise.all([dayPromise, homePromise]).then(function (results) {
            var finalDay = dayMember || results[0];
            var overallPromise = overallMember
                ? Promise.resolve(overallMember)
                : a7la7ekayaFetchMemberlistTop('/memberlist?mode=overall_posters', 'مساهمة بالمنتدى', 'متصدر المنتدى');

            overallPromise.then(function (finalOverall) {
                var profileCache = {};
                function hydrateMember(m) {
                    if (!m || !m.href || m._status) return Promise.resolve(m);
                    if (!profileCache[m.href]) {
                        profileCache[m.href] = a7la7ekayaFetchProfile(m);
                    }
                    return profileCache[m.href].then(function (prof) {
                        if (prof.profileLoaded) {
                            m.avatar = prof.avatar || '';
                            m.interactions = prof.interactions || {};
                        }
                        return m;
                    });
                }

                Promise.all([
                    hydrateMember(finalDay),
                    hydrateMember(weekMember),
                    hydrateMember(monthMember),
                    hydrateMember(finalOverall)
                ]).then(function () {
                    var finalData = {
                        day: finalDay,
                        week: weekMember,
                        month: monthMember,
                        overall: finalOverall
                    };
                    a7la7ekayaSetCache(finalData);
                    a7la7ekayaRenderCard('a7la7ekaya-card-day', 'sun', finalDay, 'لا يوجد مشاركون اليوم حتى الآن');
                    a7la7ekayaRenderCard('a7la7ekaya-card-week', 'medal', weekMember, 'لا يوجد نشاط مسجل هذا الأسبوع');
                    a7la7ekayaRenderCard('a7la7ekaya-card-month', 'star', monthMember, 'لا يوجد نشاط مسجل هذا الشهر');
                    a7la7ekayaRenderCard('a7la7ekaya-card-overall', 'crown', finalOverall, 'لا تتوفر بيانات متصدر المنتدى');
                });
            });
        });
    }

    window.a7la7ekayaHonorBoard = {
        refresh: function () { loadA7la7ekayaHonorBoard(true); },
        updateTheme: applyA7la7ekayaAdaptiveTheme
    };

    var refreshBtn = document.getElementById('a7la7ekaya-refresh-btn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function () {
            loadA7la7ekayaHonorBoard(true);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () { loadA7la7ekayaHonorBoard(false); });
    } else {
        loadA7la7ekayaHonorBoard(false);
    }

    window.addEventListener('load', applyA7la7ekayaAdaptiveTheme);
})();

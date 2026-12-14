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





#a7la7ekaya-honor-board {
    --a7la7ekaya-primary: #7a0808;
    --a7la7ekaya-primary-dark: #4f0404;
    --a7la7ekaya-primary-light: #a31818;
    --a7la7ekaya-on-primary: #ffffff;
    --a7la7ekaya-accent: #d4af37;
    --a7la7ekaya-bg: #fffaf5;
    --a7la7ekaya-bg-soft: #faeee4;
    --a7la7ekaya-card-bg: #ffffff;
    --a7la7ekaya-text: #2b1f1a;
    --a7la7ekaya-muted: #6b5b53;
    --a7la7ekaya-border: #d9b8a6;
    --a7la7ekaya-chip-bg: rgba(122, 8, 8, 0.08);
    --a7la7ekaya-shadow: rgba(0, 0, 0, 0.10);
    --a7la7ekaya-font: Tahoma, "Segoe UI", Arial, sans-serif;

    direction: rtl;
    font-family: var(--a7la7ekaya-font);
    margin: 15px auto;
    background: var(--a7la7ekaya-bg);
    color: var(--a7la7ekaya-text);
    border: 1px solid var(--a7la7ekaya-border);
    border-radius: 12px;
    box-shadow: 0 6px 20px var(--a7la7ekaya-shadow);
    overflow: hidden;
    box-sizing: border-box;
    transition: background-color 0.3s ease, border-color 0.3s ease;
}

#a7la7ekaya-honor-board * {
    box-sizing: border-box;
}

.a7la7ekaya-header {
    position: relative;
    background: linear-gradient(135deg, var(--a7la7ekaya-primary-dark) 0%, var(--a7la7ekaya-primary) 50%, var(--a7la7ekaya-primary-light) 100%);
    color: var(--a7la7ekaya-on-primary);
    padding: 14px 18px;
    text-align: center;
    border-bottom: 3px solid var(--a7la7ekaya-accent);
}

.a7la7ekaya-header-title {
    margin: 0;
    font-size: 17px;
    font-weight: 700;
    letter-spacing: 0.3px;
    color: var(--a7la7ekaya-on-primary);
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
}

.a7la7ekaya-header-sub {
    margin: 4px 0 0;
    font-size: 11px;
    color: var(--a7la7ekaya-on-primary);
    opacity: 0.88;
}

.a7la7ekaya-refresh-btn {
    position: absolute;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
    background: rgba(255, 255, 255, 0.16);
    color: var(--a7la7ekaya-on-primary);
    border: 1px solid var(--a7la7ekaya-accent);
    border-radius: 50%;
    width: 30px;
    height: 30px;
    cursor: pointer;
    font-size: 14px;
    line-height: 28px;
    text-align: center;
    transition: all 0.25s ease;
}

.a7la7ekaya-refresh-btn:hover {
    background: var(--a7la7ekaya-accent);
    color: #111827;
    transform: translateY(-50%) rotate(180deg);
}

.a7la7ekaya-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 14px;
    padding: 20px 16px 16px;
    background: radial-gradient(circle at top, var(--a7la7ekaya-bg) 0%, var(--a7la7ekaya-bg-soft) 100%);
}

.a7la7ekaya-card {
    position: relative;
    background: var(--a7la7ekaya-card-bg);
    color: var(--a7la7ekaya-text);
    border-radius: 12px;
    padding: 16px 12px 14px;
    text-align: center;
    border: 1px solid var(--a7la7ekaya-border);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.a7la7ekaya-card:hover {
    transform: translateY(-5px);
    border-color: var(--a7la7ekaya-primary);
    box-shadow: 0 10px 22px var(--a7la7ekaya-shadow);
}

.a7la7ekaya-card.a7la7ekaya-overall {
    border-color: var(--a7la7ekaya-accent);
}

.a7la7ekaya-body {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    flex: 1;
}

.a7la7ekaya-period-badge {
    display: inline-block;
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 700;
    color: var(--a7la7ekaya-on-primary);
    background: linear-gradient(135deg, var(--a7la7ekaya-primary-dark), var(--a7la7ekaya-primary));
    margin-bottom: 12px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
}

.a7la7ekaya-overall .a7la7ekaya-period-badge {
    background: linear-gradient(135deg, #b7791f, var(--a7la7ekaya-accent));
    color: #2b1800;
}

.a7la7ekaya-avatar-wrap {
    position: relative;
    width: 86px;
    height: 86px;
    margin: 4px auto 10px;
}

.a7la7ekaya-avatar-ring {
    width: 86px;
    height: 86px;
    border-radius: 50%;
    padding: 3px;
    background: linear-gradient(135deg, var(--a7la7ekaya-primary), var(--a7la7ekaya-accent));
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
}

.a7la7ekaya-overall .a7la7ekaya-avatar-ring {
    background: linear-gradient(135deg, var(--a7la7ekaya-accent), #fef08a, #b7791f);
    box-shadow: 0 0 12px rgba(212, 175, 55, 0.40);
}

.a7la7ekaya-avatar-img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
    background: var(--a7la7ekaya-bg);
    border: 2px solid var(--a7la7ekaya-card-bg);
    display: block;
}

.a7la7ekaya-avatar-fallback {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--a7la7ekaya-primary-dark), var(--a7la7ekaya-primary));
    color: var(--a7la7ekaya-on-primary);
    font-size: 26px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid var(--a7la7ekaya-card-bg);
}

.a7la7ekaya-crown {
    position: absolute;
    top: -9px;
    right: -4px;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: var(--a7la7ekaya-card-bg);
    border: 2px solid var(--a7la7ekaya-accent);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.18);
}

.a7la7ekaya-online-dot {
    position: absolute;
    bottom: 4px;
    left: 4px;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #22c55e;
    border: 2px solid var(--a7la7ekaya-card-bg);
    box-shadow: 0 0 0 2px rgba(34, 197, 94, 0.35);
    animation: a7la7ekayaPulse 1.8s infinite;
}

@keyframes a7la7ekayaPulse {
    0% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.6); }
    70% { box-shadow: 0 0 0 7px rgba(34, 197, 94, 0); }
    100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
}

.a7la7ekaya-username {
    font-size: 13.5px;
    font-weight: 700;
    margin: 4px 0 3px;
    min-height: 20px;
    word-break: break-word;
}

.a7la7ekaya-username a {
    text-decoration: none;
    color: var(--a7la7ekaya-primary);
    transition: opacity 0.2s;
}

.a7la7ekaya-username a:hover {
    text-decoration: underline;
    opacity: 0.85;
}

.a7la7ekaya-rank-title {
    font-size: 10.5px;
    color: var(--a7la7ekaya-muted);
    font-weight: 700;
    margin-bottom: 8px;
}

.a7la7ekaya-stats {
    display: inline-block;
    background: var(--a7la7ekaya-chip-bg);
    border: 1px solid var(--a7la7ekaya-border);
    color: var(--a7la7ekaya-primary);
    font-size: 11.5px;
    font-weight: 700;
    padding: 5px 12px;
    border-radius: 20px;
    margin-bottom: 10px;
}

.a7la7ekaya-interactions {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 5px;
    margin-bottom: 12px;
    padding: 7px 5px;
    background: var(--a7la7ekaya-bg-soft);
    border: 1px dashed var(--a7la7ekaya-border);
    border-radius: 8px;
}

.a7la7ekaya-inter-item {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    background: var(--a7la7ekaya-card-bg);
    border: 1px solid var(--a7la7ekaya-border);
    border-radius: 6px;
    padding: 3px 7px;
    font-size: 10px;
    color: var(--a7la7ekaya-text);
}

.a7la7ekaya-inter-item b {
    color: var(--a7la7ekaya-primary);
    font-size: 10.5px;
}

.a7la7ekaya-profile-btn {
    margin-top: auto;
    display: inline-block;
    font-size: 11px;
    font-weight: 700;
    color: var(--a7la7ekaya-primary);
    background: transparent;
    border: 1px solid var(--a7la7ekaya-border);
    padding: 4px 14px;
    border-radius: 6px;
    text-decoration: none;
    transition: all 0.2s ease;
}

.a7la7ekaya-profile-btn:hover {
    background: var(--a7la7ekaya-primary);
    color: var(--a7la7ekaya-on-primary);
    border-color: var(--a7la7ekaya-primary);
}

.a7la7ekaya-empty {
    font-size: 11.5px;
    color: var(--a7la7ekaya-muted);
    padding: 20px 6px;
    line-height: 1.7;
}

@media (max-width: 980px) {
    .a7la7ekaya-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 560px) {
    .a7la7ekaya-grid {
        grid-template-columns: 1fr;
        gap: 12px;
        padding: 14px;
    }
    .a7la7ekaya-header-title {
        font-size: 15px;
    }
}

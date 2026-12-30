# Frontend-i backend-ə bağlamaq

HTML-də `data-page` səhifəni, `id` konkret bölməni, `data-module` isə həmin bölməni məlumatla təmin edəcək modulun təklif olunan adını göstərir. Redaktorda `data-module="Product"` axtarışı ilə məhsul məlumatının harada istifadə olunduğunu görə bilərsən. Modul adları ayrıca verilənlər bazası cədvəli yaratmağı tələb etmir.

## Ortaq şablon

Altı HTML faylı hazırda müstəqil açılır. Backend-ə keçəndə ortaq hissələri bir dəfə əsas şablona çıxar.

| HTML hissəsi | Şablonda rolu |
| --- | --- |
| `header#site-header` | Loqo, sosial şəbəkələr, hesab, kiçik səbət, menyu və axtarış. Aktiv keçid üçün `aria-current="page"` təyin et. Səbət və seçilmişlər səhifələrində isə `Pages` düyməsinə `class="current"` ver. |
| `main#main-content` | Burada yalnız cari səhifənin məzmunu yerləşir. Daxili səhifələrdə `#page-banner` eyni quruluşdadır, `#page-title` dəyişir. |
| `footer#site-footer` | Haqqımızda, keçidlər, kateqoriyalar və əlaqə məlumatı. |
| Footer-dən sonrakı hissə | Yuxarı qayıtma keçidi, `#account-dialog`, `template#mini-item` və bildiriş üçün `.toast`. |

## Bölmələr və modullar

| Modul | Səhifə və bölmə | Məlumat |
| --- | --- | --- |
| `SiteSettings` | Ortaq `#top-bar`, `#about`, `#footer-contact` və [əlaqə](contact.html) səhifəsində `#contact-info`, `#contact-map` | Loqolar, sosial keçidlər, mətn, ünvan, telefon, faks, e-poçt və xəritə |
| `Navigation` | Ortaq `#menu`, `#information` | Keçidin adı, ünvanı, üst menyusu və sırası |
| `Category` | Ortaq `#categories`, məhsul kartında `.category` | Kateqoriya adı və keçidi. Hazırda keçidlər məhsul adında axtarış edir. |
| `Slider` | [Ana səhifə](index.html) → `#hero` | Sıralanmış şəkillər və bütün şəkillər üçün ortaq başlıq, mətn və keçid |
| `Offer` | Ana səhifə → `#offers` | `#gift-offer` və `#discount-offer` üçün şəkil, başlıq, endirim və keçid |
| `Product` | Ana səhifə → `#featured`, [mağaza](shop.html) → `#catalog`, ortaq `#search` | Seçilmiş məhsullar, tam siyahı və `q` parametrinə görə axtarış eyni məhsul mənbəyindən gəlir. |
| `Product` | [Məhsul](product-details.html) → `#product-details` | `#gallery` şəkilləri, `#product-info` ad, qiymət, təsvir və rəngləri, `#product-extra` əlavə məlumatı və xüsusiyyətləri göstərir. |
| `ProductReview` | Məhsul → `#feedback` | Konkret məhsula aid rəylər. Hazırda yalnız rəy yazmaq üçün əlaqə keçidi var. |
| `Testimonial` | Ana səhifə → `#reviews` | Mağaza haqqında müştəri rəyləri, müəllifin adı və şəkli |
| `Subscriber` | Ana səhifə → `#newsletter` | `#newsletter-form` formasından `email` |
| `BlogPost` | Ana səhifə → `#blog` | Şəkil, tarix, başlıq, xülasə və yazının davamı |
| `Cart` | Ortaq `#mini-cart` və [səbət](cart.html) → `#cart-items`, `#cart-actions`, `#cart-summary` | Məhsulun ID-si, rəng, say, sətir məbləği və ümumi məbləğ |
| `Coupon` | Səbət → `#coupon` | Formadan `code`, serverdən yoxlama nəticəsi və endirim |
| `Order` | Səbət → `#checkout` | Hazırda yalnız sifarişin xülasəsi göstərilir. Sifariş yaradılmır və ödəniş aparılmır. |
| `Wishlist` | [Seçilmişlər](wishlist.html) → `#wishlist`, `#wishlist-items` | İstifadəçinin seçdiyi məhsulların ID-ləri |
| `ContactMessage` | Əlaqə → `#contact-form` | `#message-form` formasından `name`, `email`, `message` |

## Təkrarlanan hissələr

- **Məhsul kartı** üçün [index.html](index.html) və [shop.html](shop.html) fayllarından bir `article.product-card` götürüb ortaq şablona çıxar. Ana səhifədə başlıq `h3`, mağazada `h2` olur. `data-product` və məhsul keçidindəki `id` eyni məhsulu göstərməlidir.
- **Slayderlərdə** hər şəkil üçün bir `.hero-slide`, hər rəy üçün bir `.review-slide` yarat. İlk şəkilə `is-active`, ilk rəydən sonrakı `figure` elementlərinə `aria-hidden="true"` ver. [slider.js](assets/js/components/slider.js) düymələri özü yaradır.
- **Bloqda** hər yazı üçün bir `.blog-grid > article` yarat. Menyudakı keçid ilk yazını açdığı üçün `id="blog-details"` yalnız ilk yazının `details` elementində qalmalıdır.
- **Səbət və seçilmişlərdə** hər səhifənin öz `template#product-row` nümunəsi var. Kiçik səbətdə `template#mini-item` istifadə olunur. Dövrə yalnız şablonun içindəki sətri daxil et.

## Backend-ə keçəndə dəyişəcək JavaScript

1. [products.js](assets/js/products.js) sınaq məlumatlarını saxlayır. [product-details.js](assets/js/pages/product-details.js) səhifə açılan kimi məhsul məlumatını yenidən yazır. Server HTML-i dolduranda bu hissəni uyğunlaşdır. Qalereya hazırda yalnız `id=1` üçün aktivdir.
2. [shop.js](assets/js/pages/shop.js) yalnız səhifədə olan kartları süzür. Axtarış serverə keçəndə `q` parametrini serverdə emal et və brauzerdə təkrar süzməni çıxar.
3. [lists.js](assets/js/lists.js) səbəti və seçilmişləri `localStorage`-da saxlayır. [saved-products.js](assets/js/pages/saved-products.js) və [modal.js](assets/js/components/modal.js) cədvəl və kiçik səbət sətirlərini yenidən yaradır. Serverdə hazırlanan sətirlərin silinməməsi üçün bu funksiyaları da uyğunlaşdır. Kupon və yekun məbləği serverdə hesabla.
4. [home.js](assets/js/pages/home.js) və [contact.js](assets/js/pages/contact.js) formaları `mailto:` ilə açır. Abunə və əlaqə formalarını serverə bağlayanda bu davranışı müvafiq `POST` sorğusu ilə əvəz et.

/* =====================================================
   全ページ共通の設定
   ・販売ページやお問い合わせフォームのURLは、このファイルだけ書き換えれば全ページに反映されます。
   ===================================================== */
(function () {
  "use strict";

  // ▼▼▼ 販売ページのURL（BOOTHなど）── 公開したらここに貼り付けてください ▼▼▼
  //   例：var BOOTH_URL_P1 = "https://xxxx.booth.pm/items/1234567";
  //   ・このURLを使うのは /templates（テンプレート紹介ページ）の購入ボタンだけです。
  //   ・ツール画面や記事の小さな案内は /templates に移動するので、URLが空でもリンク切れになりません。
  //   ・空 ("") のあいだは「BOOTHで近日販売予定」と表示され、入れると「販売中」に変わります。
  var BOOTH_URL_P1 = "https://keirilab.booth.pm/items/9192915";
  // ▲▲▲ ここまで ▲▲▲

  var SITE = {
    // お問い合わせフォーム（例：Googleフォーム）のURL
    contactUrl: "https://forms.gle/btRc3NdNJh2i4NE9A"
  };

  // available: false の商品は、案内を表示しません（準備ができたら true に）
  // page: ツール画面や記事の小さな案内から移動する先（テンプレート紹介ページ内の位置）
  var PRODUCTS = {
    p1: {
      available: true,
      name: "請求書・見積書テンプレート",
      format: "Googleスプレッドシート版",
      short: "入力するだけで、消費税・源泉徴収・差引の請求金額を自動で計算します。",
      page: "/templates#p1",
      url: BOOTH_URL_P1,
      // 販売価格（例："1,000円（税込）"）。BOOTHの価格を確認してから入れてください。
      // 空 ("") のあいだは価格を表示せず、「BOOTHの販売ページでご確認ください」と案内します。
      price: ""
    },
    p2: { available: false, name: "請求・入金・年間収支 管理シート", page: "/templates", url: "" },
    p3: { available: false, name: "フリーランス事務 スターターセット", page: "/templates", url: "" }
  };

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  // ---------- 小さな案内カード ----------
  // <aside class="promo-box compact" data-product="p1" data-lead="（ページに合わせた一文）"></aside>
  //   → カード全体が /templates へのリンクになります（販売ページへ直接は飛びません）
  document.querySelectorAll(".promo-box[data-product]").forEach(function (box) {
    var p = PRODUCTS[box.getAttribute("data-product")];
    box.innerHTML = "";
    if (!p || !p.available) return; // 空のままなら CSS で非表示
    box.classList.add("compact");
    var a = el("a", "rel-card promo-link");
    a.href = p.page;
    var head = el("span", "promo-head");
    head.appendChild(el("small", "promo-tag", "有料テンプレート"));
    if (p.format) head.appendChild(el("small", "promo-tag promo-format", p.format));
    a.appendChild(head);
    a.appendChild(el("b", "", p.name));
    a.appendChild(el("span", "rel-desc", box.getAttribute("data-lead") || p.short));
    var foot = el("span", "rel-foot");
    foot.appendChild(el("span", "status" + (p.url ? " on" : ""), p.url ? "BOOTHで販売中" : "近日販売予定"));
    foot.appendChild(el("span", "go", "詳しく見る →"));
    a.appendChild(foot);
    box.appendChild(a);
  });

  // ---------- 購入ボタン（/templates だけで使用） ----------
  // <div class="buy" data-buy="p1"></div>
  //   ・枠の中に「見出し → 緑のボタン → 注記」の順で、ひとかたまりで表示します（メインの購入ボタン）
  // <div class="buy" data-buy="p1" data-variant="slim"></div>
  //   ・枠線だけの控えめな1行ボタン（ページ上部の入口用）
  document.querySelectorAll("[data-buy]").forEach(function (slot) {
    var p = PRODUCTS[slot.getAttribute("data-buy")];
    slot.innerHTML = "";
    if (!p) return;
    if (slot.getAttribute("data-variant") === "slim") {
      if (p.url) {
        var s = el("a", "buy-slim");
        s.href = p.url;
        s.target = "_blank";
        s.rel = "noopener";
        s.appendChild(el("span", "buy-slim-label", "BOOTHで販売中"));
        var go = el("span", "buy-slim-go", "販売ページを見る");
        var ic = el("span", "", " ↗");
        ic.setAttribute("aria-hidden", "true");
        go.appendChild(ic);
        s.appendChild(go);
        slot.appendChild(s);
      } else {
        slot.appendChild(el("p", "buy-note", "BOOTHで近日販売予定です"));
      }
      return;
    }
    var box = el("div", "buy-box");
    if (p.url) {
      box.appendChild(el("p", "buy-lead", "ご購入はBOOTH（外部サイト）から"));
      var a = el("a", "buy-btn");
      a.href = p.url;
      a.target = "_blank";
      a.rel = "noopener";
      var main = el("span", "buy-main", "BOOTHの販売ページを見る");
      main.appendChild(el("span", "buy-icon", "↗"));
      main.lastChild.setAttribute("aria-hidden", "true");
      a.appendChild(main);
      a.appendChild(el("span", "buy-sub", "購入はこちら（新しいタブで開きます）"));
      box.appendChild(a);
      box.appendChild(el("p", "buy-note", "価格・お支払い方法・返品などの扱いは、BOOTHの販売ページでご確認ください。"));
    } else {
      box.appendChild(el("p", "buy-soon", "BOOTHで近日販売予定です"));
      box.appendChild(el("p", "buy-note", "販売を開始したら、ここに購入ボタンを表示します。"));
    }
    slot.appendChild(box);
  });

  // ---------- 価格表示（/templates） ----------
  // <dd data-price="p1">（価格が未設定のときの文言）</dd> → PRODUCTS の price が入っていれば置き換えます
  document.querySelectorAll("[data-price]").forEach(function (slot) {
    var p = PRODUCTS[slot.getAttribute("data-price")];
    if (p && p.price) slot.textContent = p.price;
  });

  // ---------- 共有ボタン（外部スクリプトは読み込みません） ----------
  // <div class="share" data-share></div> → X・Threads・LINE への共有リンクと「リンクをコピー」を表示
  //   ・共有されるのはページのタイトルとURLだけです（入力内容や計算結果は含めません）
  document.querySelectorAll("[data-share]").forEach(function (slot) {
    var canon = document.querySelector('link[rel="canonical"]');
    var url = canon ? canon.href : location.href.split("#")[0].split("?")[0];
    var ogt = document.querySelector('meta[property="og:title"]');
    var title = (ogt && ogt.content) || document.title;
    var text = title + "｜カイケイラボ";
    slot.innerHTML = "";
    slot.appendChild(el("p", "share-title", "このページを共有する"));
    var row = el("div", "share-row");
    if (navigator.share) {
      var sb = el("button", "", "共有…");
      sb.type = "button";
      sb.addEventListener("click", function () { navigator.share({ title: text, url: url }).catch(function () {}); });
      row.appendChild(sb);
    }
    [["X（旧Twitter）", "https://x.com/intent/post?text=" + encodeURIComponent(text) + "&url=" + encodeURIComponent(url)],
     ["Threads", "https://www.threads.net/intent/post?text=" + encodeURIComponent(text + " " + url)],
     ["LINE", "https://social-plugins.line.me/lineit/share?url=" + encodeURIComponent(url)]].forEach(function (x) {
      var a = el("a", "", x[0]);
      a.href = x[1]; a.target = "_blank"; a.rel = "noopener";
      a.setAttribute("aria-label", x[0] + "で共有（新しいタブで開きます）");
      row.appendChild(a);
    });
    var msg = el("p", "share-msg");
    msg.setAttribute("aria-live", "polite");
    var cb = el("button", "", "リンクをコピー");
    cb.type = "button";
    cb.addEventListener("click", function () {
      var done = function () { msg.textContent = "リンクをコピーしました"; };
      var fail = function () { msg.textContent = "コピーできませんでした。アドレスバーのURLをご利用ください"; };
      if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(url).then(done, fail); return; }
      var ta = document.createElement("textarea");
      ta.value = url; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var ok = false; try { ok = document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta); ok ? done() : fail();
    });
    row.appendChild(cb);
    slot.appendChild(row);
    slot.appendChild(msg);
  });

  // ---------- お問い合わせ導線（/about#contact だけで使用） ----------
  // <div data-contact></div> → Googleフォームを新しいタブで開くボタン
  //   ・サイト内の「お問い合わせ」リンクは、すべて /about#contact（注意事項の説明つき）に集めています
  document.querySelectorAll("[data-contact]").forEach(function (slot) {
    slot.innerHTML = "";
    if (SITE.contactUrl) {
      var a = el("a", "contact-btn");
      a.href = SITE.contactUrl;
      a.target = "_blank";
      a.rel = "noopener";
      var main = el("span", "contact-main", "お問い合わせフォームを開く");
      var icon = el("span", "contact-icon", "↗");
      icon.setAttribute("aria-hidden", "true");
      main.appendChild(icon);
      a.appendChild(main);
      a.appendChild(el("span", "contact-sub", "Googleフォーム（新しいタブで開きます）"));
      slot.appendChild(a);
    } else {
      slot.appendChild(el("p", "", "お問い合わせフォームは準備中です。公開までしばらくお待ちください。"));
    }
  });
})();

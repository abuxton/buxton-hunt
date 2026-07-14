(function ($) {
  var state = {
    site: null
  };

  function readEmbeddedJson() {
    return JSON.parse($("#site-data-fallback").text());
  }

  function applyTheme(theme) {
    if (!theme) {
      return;
    }

    var root = document.documentElement;
    if (theme.accent) {
      root.style.setProperty("--accent", theme.accent);
    }
    if (theme.accentSoft) {
      root.style.setProperty("--accent-soft", theme.accentSoft);
    }
    if (theme.background) {
      root.style.setProperty("--background", theme.background);
    }
    if (theme.surface) {
      root.style.setProperty("--surface", theme.surface);
    }
    if (theme.text) {
      root.style.setProperty("--text", theme.text);
    }
  }

  function renderNav(pages) {
    var $nav = $("#page-nav");
    $nav.empty();

    $.each(pages, function (_, page) {
      $("<li>")
        .append(
          $("<a>")
            .attr("href", "#" + page.id)
            .attr("data-page-id", page.id)
            .text(page.title)
        )
        .appendTo($nav);
    });
  }

  function renderPage(page) {
    var $content = $("#page-content");
    var $panel = $("<article>").addClass("page-panel");

    $("<h2>").text(page.title).appendTo($panel);
    $("<p>").text(page.summary).appendTo($panel);

    $.each(page.content || [], function (_, paragraph) {
      $("<p>").text(paragraph).appendTo($panel);
    });

    if (page.highlights && page.highlights.length) {
      var $list = $("<ul>").addClass("page-highlights");
      $.each(page.highlights, function (_, highlight) {
        $("<li>").text(highlight).appendTo($list);
      });
      $panel.append($list);
    }

    $content.empty().append($panel);
    $("#page-nav a").removeClass("is-active");
    $("#page-nav a[data-page-id='" + page.id + "']").addClass("is-active");
  }

  function renderSite(site) {
    state.site = site;
    applyTheme(site.theme);
    $(".eyebrow").text((site.intro && site.intro.eyebrow) || "GitHub Pages site");
    $("#site-title").text(site.siteTitle || "Buxton Hunt");
    $("#tagline").text(site.tagline || "");
    $("#intro-copy").text((site.intro && site.intro.copy) || "");
    $("#footer-copy").text((site.footer && site.footer.copy) || "");
    renderNav(site.pages || []);
    syncPageFromHash();
  }

  function findPage(pageId) {
    var pages = (state.site && state.site.pages) || [];
    var match = null;

    $.each(pages, function (_, page) {
      if (page.id === pageId) {
        match = page;
        return false;
      }
      return true;
    });

    return match || pages[0] || null;
  }

  function syncPageFromHash() {
    var pageId = window.location.hash.replace(/^#/, "");
    var page = findPage(pageId);

    if (page) {
      renderPage(page);
    }
  }

  function loadSite() {
    if (window.location.protocol === "file:") {
      renderSite(readEmbeddedJson());
      return;
    }

    $.getJSON("data/site.json")
      .done(function (site) {
        renderSite(site);
      })
      .fail(function () {
        renderSite(readEmbeddedJson());
      });
  }

  $(window).on("hashchange", syncPageFromHash);
  $(loadSite);
})(jQuery);

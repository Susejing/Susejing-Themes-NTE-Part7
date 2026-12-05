// Apply screen for Susejing NTE Clean Part 7
const THEMES = [
  { id: "nte-c049", nameEs: "NTE • 049", nameEn: "NTE • 049" },
  { id: "nte-c050", nameEs: "NTE • 050", nameEn: "NTE • 050" },
  { id: "nte-c051", nameEs: "NTE • 051", nameEn: "NTE • 051" },
  { id: "nte-c052", nameEs: "NTE • 052", nameEn: "NTE • 052" },
  { id: "nte-c053", nameEs: "NTE • 053", nameEn: "NTE • 053" }
];
const PACK_TITLE = "Susejing NTE Clean Part 7";
const GALLERY_REPO = "Susejing/Susejing-Gallery";

function isEs(lang) {
  return String(lang || kino.lang || "es").toLowerCase().indexOf("en") !== 0;
}

function themeCards(activeTheme, es) {
  return THEMES.map(function (t) {
    var on = activeTheme === t.id;
    return {
      type: "Card",
      key: "t_" + t.id,
      children: [{
        type: "Column",
        padding: 14,
        gap: 8,
        children: [
          {
            type: "Row",
            mainAxisAlignment: "spaceBetween",
            crossAxisAlignment: "center",
            children: [
              { type: "Text", text: es ? t.nameEs : t.nameEn, style: "h3" },
              { type: "Text", text: on ? (es ? "Activo" : "Active") : "", style: "caption", color: "primary" }
            ]
          },
          {
            type: "ElevatedButton",
            labelText: on ? (es ? "Volver al tema de Kino" : "Back to Kino theme") : (es ? "Aplicar tema" : "Apply theme"),
            labelTextEn: on ? "Back to Kino theme" : "Apply theme",
            onPressed: { go: { useTheme: { theme: on ? null : t.id } } }
          }
        ]
      }]
    };
  });
}

export async function screen(ctx) {
  var es = isEs(ctx && ctx.lang);
  var active = (ctx && ctx.activeTheme) || null;
  var children = [
    {
      type: "Text",
      text: es
        ? "Toca Aplicar para usar el tema en toda la app. Tambien en Ajustes > Apariencia."
        : "Tap Apply to use the theme across the app. Also in Settings > Appearance.",
      style: "body",
      color: "muted"
    }
  ].concat(themeCards(active, es));
  children.push({
    type: "OutlinedButton",
    icon: "image",
    labelText: es ? "Volver a Susejing Gallery" : "Back to Susejing Gallery",
    labelTextEn: "Back to Susejing Gallery",
    onPressed: { go: { plugin: { repo: GALLERY_REPO } } }
  });
  return {
    type: "Scaffold",
    appBar: {
      type: "AppBar",
      mergeWithKinoBar: true,
      dense: true,
      title: PACK_TITLE,
      leading: {
        type: "IconButton",
        icon: "close",
        labelText: es ? "Cerrar" : "Close",
        onPressed: { close: true }
      }
    },
    body: {
      type: "SingleChildScrollView",
      children: [{ type: "Column", padding: 16, gap: 12, children: children }]
    }
  };
}

export async function screenEvent(ctx) {
  if (ctx && ctx.name === "open") return { state: {} };
  return null;
}

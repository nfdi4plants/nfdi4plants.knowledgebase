// Icons of the widget toolbar, the left sidebar and the Version Control menu in ARCitISA.
// Source: nfdi4plants/ARCitISA, src/Components/src/Page/ArcFileEditor/Widgets.fs (widgetInfo).
// The SVGs are Fluent UI System Icons (MIT), as bundled in ARCitISA's swate-components.css.

type IconProps = { className?: string; title?: string };

function makeIcon(viewBox: string, d: string, label: string, transform?: string) {
  return ({ className, title }: IconProps) => (
    <span
      className={className}
      style={{ display: "inline-flex", alignItems: "center", verticalAlign: "middle", whiteSpace: "nowrap" }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={viewBox}
        width="1.25em"
        height="1.25em"
        fill="currentColor"
        role="img"
        aria-label={title ?? label}
        style={{ display: "block", transform }}
      >
        <title>{title ?? label}</title>
        <path d={d} />
      </svg>
    </span>
  );
}

const Icons = {
  // fluent--table-column-insert-24-filled
  BuildingBlock: makeIcon("0 0 24 24", "M4.5 3.75v16.5a.75.75 0 0 1-1.5 0V3.75a.75.75 0 0 1 1.5 0M16 5.25C16 4.007 15.105 3 14 3h-4C8.895 3 8 4.007 8 5.25V8h8zM8 14.5v-5h8v5zM8 16v2.75c0 1.243.895 2.25 2 2.25h4c1.105 0 2-1.007 2-2.25V16zm13 4.25V3.75a.75.75 0 0 0-1.5 0v16.5a.75.75 0 0 0 1.5 0", "Add Building Block"),
  // fluent--table-add-24-filled
  Template: makeIcon("0 0 24 24", "M9.5 21h2.522a6.52 6.52 0 0 1-.848-5H9.5zM21 9.5v2.522a6.52 6.52 0 0 0-5-.848V9.5zm-6.5 0v2.232a6.53 6.53 0 0 0-2.768 2.768H9.5v-5zM21 8V6.25A3.25 3.25 0 0 0 17.75 3H16v5zm-6.5-5h-5v5h5zM8 3H6.25A3.25 3.25 0 0 0 3 6.25V8h5zM3 9.5v5h5v-5zM3 16v1.75A3.25 3.25 0 0 0 6.25 21H8v-5zm20 1.5a5.5 5.5 0 1 0-11 0a5.5 5.5 0 0 0 11 0m-5 .5l.001 2.503a.5.5 0 1 1-1 0V18h-2.505a.5.5 0 1 1 0-1H17v-2.5a.5.5 0 0 1 1 0V17h2.503a.5.5 0 1 1 0 1z", "Add Template"),
  // fluent--document-text-link-20-filled
  FilePicker: makeIcon("0 0 20 20", "M10 6.5V2H5.5A1.5 1.5 0 0 0 4 3.5V13h2.5a.5.5 0 0 1 0-1h7a.5.5 0 0 1 0 1h-6c.954 0 1.818.381 2.45 1h3.55a.5.5 0 0 1 0 1h-2.837c.216.455.337.963.337 1.5s-.12 1.045-.337 1.5H14.5a1.5 1.5 0 0 0 1.5-1.5V8h-4.5A1.5 1.5 0 0 1 10 6.5M6.5 10h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1M11 6.5V2.25L15.75 7H11.5a.5.5 0 0 1-.5-.5M3.5 14a2.5 2.5 0 0 0 0 5H4a.5.5 0 0 0 0-1h-.5a1.5 1.5 0 0 1 0-3H4a.5.5 0 0 0 0-1zM7 14a.5.5 0 0 0 0 1h.5a1.5 1.5 0 0 1 0 3H7a.5.5 0 0 0 0 1h.5a2.5 2.5 0 0 0 0-5zm-4 2.5a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 0 1h-4a.5.5 0 0 1-.5-.5", "File Picker"),
  // fluent--document-data-link-24-filled
  DataAnnotator: makeIcon("0 0 24 24", "M12 8V2H6a2 2 0 0 0-2 2v10.559a5 5 0 0 1 .75-.059H8v-2.75a.75.75 0 0 1 1.5 0v2.916c.65.177 1.243.488 1.75.901v-.817a.75.75 0 0 1 1.5 0v2.975c.162.479.25.992.25 1.525a4.73 4.73 0 0 1-.877 2.75H18a2 2 0 0 0 2-2V10h-6a2 2 0 0 1-2-2m3.25 4a.75.75 0 0 1 .75.75v5.5a.75.75 0 0 1-1.5 0v-5.5a.75.75 0 0 1 .75-.75M13.5 8V2.5l6 6H14a.5.5 0 0 1-.5-.5M12 19.25a3.75 3.75 0 0 0-3.75-3.75l-.102.007A.75.75 0 0 0 8.25 17l.154.005A2.25 2.25 0 0 1 8.25 21.5l-.003.005l-.102.007a.75.75 0 0 0 .108 1.493V23l.2-.005A3.75 3.75 0 0 0 12 19.25m-6.5-3a.75.75 0 0 0-.75-.75l-.2.005A3.75 3.75 0 0 0 4.75 23l.102-.007A.75.75 0 0 0 4.75 21.5l-.154-.005A2.25 2.25 0 0 1 4.75 17l.102-.007a.75.75 0 0 0 .648-.743m3.5 3a.75.75 0 0 0-.75-.75h-3.5l-.102.007A.75.75 0 0 0 4.75 20h3.5l.102-.007A.75.75 0 0 0 9 19.25", "Data Annotator"),
  // fluent--arrow-import-20-filled
  JsonImport: makeIcon("0 0 20 20", "M17.25 3.75a.75.75 0 0 1 .75.75v11a.75.75 0 0 1-1.5 0v-11a.75.75 0 0 1 .75-.75M2 10a.75.75 0 0 1 .75-.75h10.19l-2.72-2.72a.75.75 0 1 1 1.06-1.06l3.997 3.996a.8.8 0 0 1 .156.223a.75.75 0 0 1-.156.845L11.28 14.53a.75.75 0 1 1-1.06-1.06l2.72-2.72H2.75A.75.75 0 0 1 2 10", "Import JSON", "rotate(180deg)"),
  // fluent--arrow-export-20-filled
  JsonExport: makeIcon("0 0 20 20", "M2.75 3.75a.75.75 0 0 1 .75.75v11a.75.75 0 0 1-1.5 0v-11a.75.75 0 0 1 .75-.75M5 10a.75.75 0 0 1 .75-.75h10.19l-2.72-2.72a.75.75 0 0 1 1.06-1.06l3.997 3.996a.8.8 0 0 1 .156.223a.75.75 0 0 1-.156.845L14.28 14.53a.75.75 0 1 1-1.06-1.06l2.72-2.72H5.75A.75.75 0 0 1 5 10", "Export JSON"),
  // Template filter: "Filter Communities" button.
  // Source: ARCitISA src/Components/src/Composite/TemplateBrowser/TemplateFilter.fs -> Icons.Institution (src/Components/src/Primitive/Icons.fs)
  Institution: makeIcon("0 0 512 512", "M271.9 20.2c-9.8-5.6-21.9-5.6-31.8 0l-224 128c-12.6 7.2-18.8 22-15.1 36S17.5 208 32 208h32v208l-51.2 38.4C4.7 460.4 0 469.9 0 480c0 17.7 14.3 32 32 32h448c17.7 0 32-14.3 32-32c0-10.1-4.7-19.6-12.8-25.6L448 416V208h32c14.5 0 27.2-9.8 30.9-23.8s-2.5-28.8-15.1-36l-224-128zM400 208v208h-64V208zm-112 0v208h-64V208zm-112 0v208h-64V208zm80-112a32 32 0 1 1 0 64a32 32 0 1 1 0-64", "Communities"),
  // Left sidebar and Version Control (Git) menu.
  // Source: ARCitISA src/Electron/src/Renderer/App.fs (left sidebar) and src/Components/src/Page/GitSidebar/GitSidebar.fs
  // fluent--branch-fork-24-regular
  VersionControl: makeIcon("0 0 24 24", "M11 5.5a3.5 3.5 0 0 1-3 3.465V11.5h6.25a2.25 2.25 0 0 0 2.25-2.25v-.395A3.502 3.502 0 0 1 17.5 2a3.5 3.5 0 0 1 .5 6.965v.285A3.75 3.75 0 0 1 14.25 13H8v2.035a3.5 3.5 0 1 1-1.5.11v-6.29A3.502 3.502 0 0 1 7.5 2A3.5 3.5 0 0 1 11 5.5m-3.5 2a2 2 0 1 0 0-4a2 2 0 0 0 0 4m10 0a2 2 0 1 0 0-4a2 2 0 0 0 0 4m-8 11a2 2 0 1 0-4 0a2 2 0 0 0 4 0", "Version Control"),
  // fluent--branch-fork-24-regular (same icon as Version Control)
  CreateBranch: makeIcon("0 0 24 24", "M11 5.5a3.5 3.5 0 0 1-3 3.465V11.5h6.25a2.25 2.25 0 0 0 2.25-2.25v-.395A3.502 3.502 0 0 1 17.5 2a3.5 3.5 0 0 1 .5 6.965v.285A3.75 3.75 0 0 1 14.25 13H8v2.035a3.5 3.5 0 1 1-1.5.11v-6.29A3.502 3.502 0 0 1 7.5 2A3.5 3.5 0 0 1 11 5.5m-3.5 2a2 2 0 1 0 0-4a2 2 0 0 0 0 4m10 0a2 2 0 1 0 0-4a2 2 0 0 0 0 4m-8 11a2 2 0 1 0-4 0a2 2 0 0 0 4 0", "Create Branch"),
  // fluent--clipboard-checkmark-24-regular; source: ARCitISA src/Electron/src/Renderer/App.fs
  ValidationPackages: makeIcon("0 0 24 24", "M13.75 2a2.25 2.25 0 0 1 2.236 2.002V4h1.764A2.25 2.25 0 0 1 20 6.25v5.248a6.5 6.5 0 0 0-1.5-.422V6.25a.75.75 0 0 0-.75-.75h-2.129c-.404.603-1.091 1-1.871 1h-3.5c-.78 0-1.467-.397-1.871-1H6.25a.75.75 0 0 0-.75.75v13.5c0 .414.336.75.75.75h5.482A6.5 6.5 0 0 0 12.81 22H6.25A2.25 2.25 0 0 1 4 19.75V6.25A2.25 2.25 0 0 1 6.25 4h1.764a2.25 2.25 0 0 1 2.236-2zm2.245 2.096L16 4.25q0-.078-.005-.154M13.75 3.5h-3.5a.75.75 0 0 0 0 1.5h3.5a.75.75 0 0 0 0-1.5m9.25 14a5.5 5.5 0 1 1-11 0a5.5 5.5 0 0 1 11 0m-2.146-2.354a.5.5 0 0 0-.708 0L16.5 18.793l-1.646-1.647a.5.5 0 0 0-.708.708l2 2a.5.5 0 0 0 .708 0l4-4a.5.5 0 0 0 0-.708", "Validation packages"),
  // fluent--arrow-download-24-regular
  DownloadChanges: makeIcon("0 0 24 24", "M18.25 20.5a.75.75 0 1 1 0 1.5l-13 .005a.75.75 0 1 1 0-1.5zM11.648 2.014l.102-.007a.75.75 0 0 1 .743.648l.007.102l-.001 13.685l3.722-3.72a.75.75 0 0 1 .976-.073l.085.073a.75.75 0 0 1 .072.976l-.073.084l-4.997 4.997a.75.75 0 0 1-.976.073l-.085-.073l-5.003-4.996a.75.75 0 0 1 .976-1.134l.084.072l3.719 3.714L11 2.756a.75.75 0 0 1 .648-.743l.102-.007z", "Download Changes"),
  // fluent--arrow-upload-24-regular
  UploadChanges: makeIcon("0 0 24 24", "M18.25 3.51a.75.75 0 1 0 0-1.5l-13-.004a.75.75 0 1 0 0 1.5zm-6.602 18.488l.102.007a.75.75 0 0 0 .743-.649l.007-.101l-.001-13.685l3.722 3.72a.75.75 0 0 0 .976.073l.085-.073a.75.75 0 0 0 .072-.977l-.073-.084l-4.997-4.996a.75.75 0 0 0-.976-.073l-.085.072L6.22 10.23a.75.75 0 0 0 .976 1.134l.084-.073l3.719-3.713L11 21.255c0 .38.282.693.648.743", "Upload Changes"),
  // fluent--arrow-sync-24-regular
  FetchChanges: makeIcon("0 0 24 24", "M16.25 5.18a.75.75 0 0 0 .142 1.051a7.251 7.251 0 0 1-3.599 12.976l.677-.677a.75.75 0 0 0-.977-1.133l-.084.073l-2 2a.75.75 0 0 0-.073.976l.073.084l2 2a.75.75 0 0 0 1.133-.976l-.072-.084l-.75-.75a8.75 8.75 0 0 0 4.581-15.68a.75.75 0 0 0-1.051.141m-5.72-3.71a.75.75 0 0 0 0 1.06l.75.75a8.75 8.75 0 0 0-4.85 15.47a.75.75 0 1 0 .956-1.157a7.251 7.251 0 0 1 3.82-12.8l-.676.677a.75.75 0 1 0 1.061 1.06l2-2a.75.75 0 0 0 0-1.06l-2-2a.75.75 0 0 0-1.06 0", "Fetch Changes"),
  // fluent--arrow-swap-24-regular
  SwitchBranch: makeIcon("0 0 24 24", "m14.782 2.22l4.495 4.494a.75.75 0 0 1 .073.976l-.072.085l-4.495 4.504a.75.75 0 0 1-1.134-.975l.072-.084l3.217-3.223H5.242A.75.75 0 0 1 4.5 7.35l-.007-.101a.75.75 0 0 1 .648-.743l.102-.007l11.698-.001l-3.218-3.217a.75.75 0 0 1-.073-.976l.073-.084a.75.75 0 0 1 .976-.073zl4.495 4.494zM19.5 16.65l.007.1a.75.75 0 0 1-.648.744l-.102.007L7.061 17.5l3.221 3.22a.75.75 0 0 1 .073.976l-.072.084a.75.75 0 0 1-.977.073l-.084-.072l-4.5-4.497a.75.75 0 0 1-.073-.976l.073-.084l4.5-4.504a.75.75 0 0 1 1.133.976l-.072.084L7.065 16h11.692a.75.75 0 0 1 .743.65l.007.1z", "Switch To Branch"),
  // fluent--checkmark-circle-24-regular
  SaveAllChanges: makeIcon("0 0 24 24", "M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12S6.477 2 12 2m0 1.5a8.5 8.5 0 1 0 0 17a8.5 8.5 0 0 0 0-17m-1.25 9.94l4.47-4.47a.75.75 0 0 1 1.133.976l-.073.084l-5 5a.75.75 0 0 1-.976.073l-.084-.073l-2.5-2.5a.75.75 0 0 1 .976-1.133l.084.073zl4.47-4.47z", "Save All Changes"),
  // fluent--document-checkmark-24-regular
  SaveSelectedChanges: makeIcon("0 0 24 24", "M18.5 20a.5.5 0 0 1-.5.5h-5.732A6.5 6.5 0 0 1 11.19 22H18a2 2 0 0 0 2-2V9.828a2 2 0 0 0-.586-1.414l-5.829-5.828A2.05 2.05 0 0 0 12.172 2H6a2 2 0 0 0-2 2v7.498a6.5 6.5 0 0 1 1.5-.422V4a.5.5 0 0 1 .5-.5h6V8a2 2 0 0 0 2 2h4.5zm-5-15.379L17.378 8.5H14a.5.5 0 0 1-.5-.5zM12 17.5a5.5 5.5 0 1 1-11 0a5.5 5.5 0 0 1 11 0m-2.146-2.354a.5.5 0 0 0-.708 0L5.5 18.793l-1.646-1.647a.5.5 0 0 0-.708.708l2 2a.5.5 0 0 0 .708 0l4-4a.5.5 0 0 0 0-.708", "Save Selected Changes"),
  // fluent--chevron-down-24-regular
  MoreGitActions: makeIcon("0 0 24 24", "M4.22 8.47a.75.75 0 0 1 1.06 0L12 15.19l6.72-6.72a.75.75 0 1 1 1.06 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L4.22 9.53a.75.75 0 0 1 0-1.06", "More Git Actions"),
  // fluent--cloud-beaker-24-regular
  DownloadArc: makeIcon("0 0 24 24", "M12 5.5a4.5 4.5 0 0 0-4.495 4.285a.75.75 0 0 1-.75.715H6.5a3 3 0 1 0 0 6h8.407L14.05 18H6.5a4.5 4.5 0 0 1-.42-8.98A6.001 6.001 0 0 1 18 10h-1.463a.8.8 0 0 1-.042-.215A4.5 4.5 0 0 0 12 5.5m4.5 7h-.75a.75.75 0 0 1 0-1.5h5.5a.75.75 0 0 1 0 1.5h-.75v2.697a2 2 0 0 0 .263.992l.463.811h-5.453l.464-.814c.172-.302.263-.643.263-.991zm-2.3 7.257L15.201 18h6.595l1.002 1.757A1.5 1.5 0 0 1 21.497 22h-5.995a1.5 1.5 0 0 1-1.303-2.243", "Download ARC from DataHUB"),
};

export default Icons;

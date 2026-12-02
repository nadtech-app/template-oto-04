export function PolicyDrawer() {
  return (
    <>
      <div className="ega-policy-overlay" id="ega-policy-overlay"></div>
      <div className="ega-policy-drawer" id="ega-policy-drawer">
        <div className="ega-drawer-handle"></div>
        <div className="ega-drawer-header">
          <h3 className="ega-drawer-title" id="ega-drawer-title">
            Chi tiết chính sách
          </h3>
          <button className="ega-drawer-close" id="ega-drawer-close">
            ×
          </button>
        </div>
        <div className="ega-drawer-body" id="ega-drawer-body"></div>
      </div>
    </>
  );
}

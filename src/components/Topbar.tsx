export default function Topbar() {
  return (
    <div className="top">
      <input placeholder="Search" aria-label="Search" />
      <button className="btn">+ Create New</button>
      <div className="user">
        <div className="avatar">R</div>
        <div>
          Reyhan Adinata
          <small>Lead Product</small>
        </div>
      </div>
    </div>
  );
}

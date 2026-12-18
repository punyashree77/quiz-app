import AdminSidebar from "./AdminSidebar";

function AdminLayout({ children, title, subtitle }) {
  return (
    <div className="admin-layout">
      <AdminSidebar />

      <div className="admin-content">
        {title && <h1>{title}</h1>}
        {subtitle && <p className="admin-page-subtitle">{subtitle}</p>}

        {children}
      </div>
    </div>
  );
}

export default AdminLayout;

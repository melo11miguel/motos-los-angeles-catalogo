import "./admin.css";
import { DEMO } from "@/lib/datos";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  if (DEMO) {
    return (
      <div className="adm">
        <p style={{ padding: 24 }}>El panel de administración no está disponible en la versión de prueba.</p>
      </div>
    );
  }
  return <div className="adm">{children}</div>;
}

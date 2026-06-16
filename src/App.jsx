import { useState } from "react";

// ─── MOCK DATABASE ────────────────────────────────────────────────────────────
const initialDB = {
  users: [
    { id: 1, name: "System Administrator User", email: "admin@platform.com", password: "Admin@123", address: "123 Admin Street, City, State 10001", role: "admin" },
    { id: 2, name: "Ajay Agarkar Regular User", email: "ajay@gmail.com", password: "Ajay@123", address: "456 Oak Avenue, Springfield, IL 62701", role: "user" },
    { id: 3, name: " Ram Shet Store Owner", email: "ram@gmail.com", password: "Ram@123", address: "789 Market Street, Chicago, IL 60601", role: "store_owner", storeId: 1 },
    { id: 4, name: " Tim David Store Owner", email: "carol@techzone.com", password: "Carol@Tech1", address: "321 Tech Boulevard, Austin, TX 78701", role: "store_owner", storeId: 2 },
  ],
  stores: [
    { id: 1, name: "Fresh Mart Organic Grocery", email: "info@freshmart.com", address: "789 Market Street, Chicago, IL 60601", ownerId: 3 },
    { id: 2, name: "TechZone Electronics Superstore", email: "info@techzone.com", address: "321 Tech Boulevard, Austin, TX 78701", ownerId: 4 },
    { id: 3, name: "BookNest Literary Corner Shop", email: "hello@booknest.com", address: "55 Reading Lane, Boston, MA 02101", ownerId: null },
  ],
  ratings: [
    { id: 1, userId: 2, storeId: 1, rating: 4 },
    { id: 2, userId: 2, storeId: 2, rating: 5 },
  ],
  nextId: { users: 5, stores: 4, ratings: 3 },
};

// ─── VALIDATION ───────────────────────────────────────────────────────────────
const validate = {
  name: (v) => {
    if (!v) return "Name is required";
    if (v.length < 20) return "Name must be at least 20 characters";
    if (v.length > 60) return "Name must be at most 60 characters";
    return null;
  },
  email: (v) => {
    if (!v) return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Enter a valid email address";
    return null;
  },
  address: (v) => {
    if (!v) return "Address is required";
    if (v.length > 400) return "Address must be at most 400 characters";
    return null;
  },
  password: (v) => {
    if (!v) return "Password is required";
    if (v.length < 8 || v.length > 16) return "Password must be 8–16 characters";
    if (!/[A-Z]/.test(v)) return "Password must include at least one uppercase letter";
    if (!/[^A-Za-z0-9]/.test(v)) return "Password must include at least one special character";
    return null;
  },
};

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const avgRating = (storeId, ratings) => {
  const rs = ratings.filter((r) => r.storeId === storeId);
  if (!rs.length) return null;
  return (rs.reduce((a, b) => a + b.rating, 0) / rs.length).toFixed(1);
};

const StarRating = ({ value, onChange, size = 20 }) => (
  <div style={{ display: "flex", gap: 4 }}>
    {[1, 2, 3, 4, 5].map((s) => (
      <span
        key={s}
        onClick={() => onChange && onChange(s)}
        style={{
          fontSize: size,
          cursor: onChange ? "pointer" : "default",
          color: s <= value ? "#f59e0b" : "#d1d5db",
          transition: "color 0.15s",
          userSelect: "none",
        }}
      >★</span>
    ))}
  </div>
);

// ─── STYLES ───────────────────────────────────────────────────────────────────
const css = {
  app: {
    fontFamily: "'Inter', system-ui, sans-serif",
    minHeight: "100vh",
    background: "#f8fafc",
    color: "#0f172a",
  },
  nav: {
    background: "#1e293b",
    padding: "0 32px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: 60,
    boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
  },
  navBrand: {
    color: "#38bdf8",
    fontWeight: 700,
    fontSize: 18,
    letterSpacing: "-0.3px",
  },
  navUser: { color: "#94a3b8", fontSize: 13, display: "flex", alignItems: "center", gap: 12 },
  logoutBtn: {
    background: "transparent",
    border: "1px solid #475569",
    color: "#94a3b8",
    borderRadius: 6,
    padding: "4px 12px",
    fontSize: 13,
    cursor: "pointer",
  },
  main: { maxWidth: 1100, margin: "0 auto", padding: "32px 24px" },
  card: {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: 12,
    padding: 28,
    marginBottom: 24,
    boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
  },
  h1: { fontSize: 24, fontWeight: 700, marginBottom: 6, color: "#0f172a" },
  h2: { fontSize: 18, fontWeight: 600, marginBottom: 16, color: "#0f172a" },
  label: { display: "block", fontSize: 13, fontWeight: 500, color: "#475569", marginBottom: 4 },
  input: {
    width: "100%",
    border: "1px solid #cbd5e1",
    borderRadius: 8,
    padding: "9px 12px",
    fontSize: 14,
    outline: "none",
    boxSizing: "border-box",
    background: "#f8fafc",
    transition: "border 0.15s",
  },
  inputError: { borderColor: "#ef4444" },
  error: { color: "#ef4444", fontSize: 12, marginTop: 3 },
  btn: {
    background: "#3b82f6",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "10px 20px",
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    transition: "background 0.15s",
  },
  btnSm: {
    background: "#3b82f6",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    padding: "5px 12px",
    fontSize: 12,
    fontWeight: 600,
    cursor: "pointer",
  },
  btnDanger: { background: "#ef4444" },
  btnGhost: {
    background: "transparent",
    color: "#3b82f6",
    border: "1px solid #3b82f6",
    borderRadius: 6,
    padding: "5px 12px",
    fontSize: 12,
    fontWeight: 600,
    cursor: "pointer",
  },
  badge: {
    display: "inline-block",
    borderRadius: 20,
    padding: "2px 10px",
    fontSize: 11,
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 14 },
  th: { textAlign: "left", padding: "10px 12px", borderBottom: "2px solid #e2e8f0", color: "#64748b", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", cursor: "pointer", userSelect: "none", whiteSpace: "nowrap" },
  td: { padding: "12px 12px", borderBottom: "1px solid #f1f5f9", verticalAlign: "middle" },
  stat: { textAlign: "center" },
  statNum: { fontSize: 36, fontWeight: 800, color: "#3b82f6" },
  statLabel: { fontSize: 13, color: "#64748b", marginTop: 2 },
  tabs: { display: "flex", gap: 4, marginBottom: 24, borderBottom: "2px solid #e2e8f0", paddingBottom: 0 },
  tab: { padding: "8px 18px", background: "none", border: "none", fontSize: 14, fontWeight: 500, color: "#64748b", cursor: "pointer", borderBottom: "2px solid transparent", marginBottom: -2 },
  tabActive: { color: "#3b82f6", borderBottomColor: "#3b82f6", fontWeight: 700 },
  searchRow: { display: "flex", gap: 12, marginBottom: 16, alignItems: "center" },
  searchInput: { flex: 1, border: "1px solid #cbd5e1", borderRadius: 8, padding: "8px 12px", fontSize: 14, outline: "none", background: "#f8fafc" },
  formRow: { marginBottom: 16 },
  grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 },
  alert: { borderRadius: 8, padding: "10px 14px", marginBottom: 16, fontSize: 14 },
  alertSuccess: { background: "#f0fdf4", color: "#166534", border: "1px solid #bbf7d0" },
  alertError: { background: "#fef2f2", color: "#991b1b", border: "1px solid #fecaca" },
};

const roleBadge = (role) => {
  const map = {
    admin: { bg: "#dbeafe", color: "#1d4ed8", label: "Admin" },
    user: { bg: "#f0fdf4", color: "#166534", label: "User" },
    store_owner: { bg: "#fef3c7", color: "#92400e", label: "Store Owner" },
  };
  const s = map[role] || { bg: "#f1f5f9", color: "#475569", label: role };
  return <span style={{ ...css.badge, background: s.bg, color: s.color }}>{s.label}</span>;
};

// ─── SORTABLE TABLE HOOK ───────────────────────────────────────────────────────
function useSortedData(data, defaultKey) {
  const [sort, setSort] = useState({ key: defaultKey, dir: "asc" });
  const toggle = (key) => setSort((s) => ({ key, dir: s.key === key && s.dir === "asc" ? "desc" : "asc" }));
  const sorted = [...data].sort((a, b) => {
    const va = (a[sort.key] ?? "").toString().toLowerCase();
    const vb = (b[sort.key] ?? "").toString().toLowerCase();
    return sort.dir === "asc" ? va.localeCompare(vb) : vb.localeCompare(va);
  });
  const arrow = (key) => sort.key === key ? (sort.dir === "asc" ? " ▲" : " ▼") : " ⇅";
  return { sorted, toggle, arrow };
}

// ─── INPUT COMPONENT ──────────────────────────────────────────────────────────
function Field({ label, type = "text", value, onChange, error, ...rest }) {
  return (
    <div style={css.formRow}>
      <label style={css.label}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ ...css.input, ...(error ? css.inputError : {}) }}
        {...rest}
      />
      {error && <div style={css.error}>{error}</div>}
    </div>
  );
}

// ─── LOGIN / REGISTER ─────────────────────────────────────────────────────────
function AuthPage({ db, onLogin }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", address: "", password: "" });
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState(null);

  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const handleLogin = () => {
    const user = db.users.find((u) => u.email === form.email && u.password === form.password);
    if (!user) { setMsg({ type: "error", text: "Invalid email or password." }); return; }
    onLogin(user);
  };

  const handleRegister = () => {
    const errs = {
      name: validate.name(form.name),
      email: validate.email(form.email),
      address: validate.address(form.address),
      password: validate.password(form.password),
    };
    setErrors(errs);
    if (Object.values(errs).some(Boolean)) return;
    if (db.users.find((u) => u.email === form.email)) {
      setMsg({ type: "error", text: "Email already registered." }); return;
    }
    const newUser = { id: db.nextId.users++, ...form, role: "user" };
    db.users.push(newUser);
    setMsg({ type: "success", text: "Account created! Please log in." });
    setMode("login");
    setForm((f) => ({ ...f, name: "", address: "", password: "" }));
  };

  return (
    <div style={{ ...css.app, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ ...css.card, width: 420, margin: 0 }}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>⭐</div>
          <div style={{ ...css.h1, fontSize: 22 }}>StoreRater Platform</div>
          <div style={{ color: "#64748b", fontSize: 14 }}>Rate and discover stores near you</div>
        </div>
        <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
          {["login", "register"].map((m) => (
            <button key={m} onClick={() => { setMode(m); setMsg(null); setErrors({}); }}
              style={{ ...css.btn, flex: 1, background: mode === m ? "#3b82f6" : "#f1f5f9", color: mode === m ? "#fff" : "#475569", fontWeight: 600 }}>
              {m === "login" ? "Log In" : "Sign Up"}
            </button>
          ))}
        </div>
        {msg && <div style={{ ...css.alert, ...(msg.type === "success" ? css.alertSuccess : css.alertError) }}>{msg.text}</div>}
        {mode === "register" && <Field label="Full Name (20–60 chars)" value={form.name} onChange={set("name")} error={errors.name} />}
        <Field label="Email Address" type="email" value={form.email} onChange={set("email")} error={errors.email} />
        {mode === "register" && <Field label="Address (max 400 chars)" value={form.address} onChange={set("address")} error={errors.address} />}
        <Field label="Password" type="password" value={form.password} onChange={set("password")} error={errors.password} />
        {mode === "login" && <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 12 }}>Demo: admin@platform.com / Admin@123</div>}
        <button style={{ ...css.btn, width: "100%", marginTop: 4 }} onClick={mode === "login" ? handleLogin : handleRegister}>
          {mode === "login" ? "Log In" : "Create Account"}
        </button>
      </div>
    </div>
  );
}

// ─── ADMIN DASHBOARD ──────────────────────────────────────────────────────────
function AdminDashboard({ db, currentUser }) {
  const [tab, setTab] = useState("dashboard");
  const [filter, setFilter] = useState({ name: "", email: "", address: "", role: "" });
  const [showAddUser, setShowAddUser] = useState(false);
  const [showAddStore, setShowAddStore] = useState(false);
  const [viewUser, setViewUser] = useState(null);
  const [msg, setMsg] = useState(null);
  const [newUser, setNewUser] = useState({ name: "", email: "", password: "", address: "", role: "user" });
  const [newStore, setNewStore] = useState({ name: "", email: "", address: "" });
  const [formErrors, setFormErrors] = useState({});

  const setNU = (k) => (v) => setNewUser((f) => ({ ...f, [k]: v }));
  const setNS = (k) => (v) => setNewStore((f) => ({ ...f, [k]: v }));

  const filteredUsers = db.users.filter((u) =>
    u.name.toLowerCase().includes(filter.name.toLowerCase()) &&
    u.email.toLowerCase().includes(filter.email.toLowerCase()) &&
    u.address.toLowerCase().includes(filter.address.toLowerCase()) &&
    (filter.role === "" || u.role === filter.role)
  );

  const filteredStores = db.stores.filter((s) =>
    s.name.toLowerCase().includes(filter.name.toLowerCase()) &&
    s.email.toLowerCase().includes(filter.email.toLowerCase()) &&
    s.address.toLowerCase().includes(filter.address.toLowerCase())
  );

  const { sorted: sortedUsers, toggle: toggleUsers, arrow: arrowU } = useSortedData(filteredUsers, "name");
  const { sorted: sortedStores, toggle: toggleStores, arrow: arrowS } = useSortedData(filteredStores, "name");

  const addUser = () => {
    const errs = {
      name: validate.name(newUser.name),
      email: validate.email(newUser.email),
      password: validate.password(newUser.password),
      address: validate.address(newUser.address),
    };
    setFormErrors(errs);
    if (Object.values(errs).some(Boolean)) return;
    if (db.users.find((u) => u.email === newUser.email)) {
      setMsg({ type: "error", text: "Email already exists." }); return;
    }
    db.users.push({ id: db.nextId.users++, ...newUser });
    setMsg({ type: "success", text: "User added successfully." });
    setShowAddUser(false);
    setNewUser({ name: "", email: "", password: "", address: "", role: "user" });
  };

  const addStore = () => {
    const errs = {
      name: validate.name(newStore.name),
      email: validate.email(newStore.email),
      address: validate.address(newStore.address),
    };
    setFormErrors(errs);
    if (Object.values(errs).some(Boolean)) return;
    db.stores.push({ id: db.nextId.stores++, ...newStore, ownerId: null });
    setMsg({ type: "success", text: "Store added successfully." });
    setShowAddStore(false);
    setNewStore({ name: "", email: "", address: "" });
  };

  const tabs = ["dashboard", "users", "stores"];

  return (
    <div>
      <div style={css.tabs}>
        {tabs.map((t) => (
          <button key={t} onClick={() => { setTab(t); setFilter({ name: "", email: "", address: "", role: "" }); setMsg(null); }}
            style={{ ...css.tab, ...(tab === t ? css.tabActive : {}) }}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {msg && <div style={{ ...css.alert, ...(msg.type === "success" ? css.alertSuccess : css.alertError) }}>{msg.text}</div>}

      {tab === "dashboard" && (
        <div>
          <h2 style={css.h2}>Platform Overview</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
            {[
              { num: db.users.length, label: "Total Users" },
              { num: db.stores.length, label: "Total Stores" },
              { num: db.ratings.length, label: "Total Ratings" },
            ].map((s) => (
              <div key={s.label} style={{ ...css.card, ...css.stat, marginBottom: 0 }}>
                <div style={css.statNum}>{s.num}</div>
                <div style={css.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "users" && (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h2 style={{ ...css.h2, marginBottom: 0 }}>User Management</h2>
            <button style={css.btn} onClick={() => { setShowAddUser(true); setFormErrors({}); }}>+ Add User</button>
          </div>
          {showAddUser && (
            <div style={{ ...css.card, background: "#f8fafc" }}>
              <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>New User</h3>
              <div style={css.grid2}>
                <Field label="Full Name" value={newUser.name} onChange={setNU("name")} error={formErrors.name} />
                <Field label="Email" type="email" value={newUser.email} onChange={setNU("email")} error={formErrors.email} />
                <Field label="Password" type="password" value={newUser.password} onChange={setNU("password")} error={formErrors.password} />
                <Field label="Address" value={newUser.address} onChange={setNU("address")} error={formErrors.address} />
              </div>
              <div style={css.formRow}>
                <label style={css.label}>Role</label>
                <select value={newUser.role} onChange={(e) => setNU("role")(e.target.value)} style={{ ...css.input, width: "auto" }}>
                  <option value="user">Normal User</option>
                  <option value="admin">Admin</option>
                  <option value="store_owner">Store Owner</option>
                </select>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button style={css.btn} onClick={addUser}>Save User</button>
                <button style={{ ...css.btn, background: "#94a3b8" }} onClick={() => setShowAddUser(false)}>Cancel</button>
              </div>
            </div>
          )}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr) auto", gap: 8, marginBottom: 12 }}>
            {["name", "email", "address"].map((k) => (
              <input key={k} placeholder={`Filter by ${k}`} value={filter[k]} onChange={(e) => setFilter((f) => ({ ...f, [k]: e.target.value }))} style={css.searchInput} />
            ))}
            <select value={filter.role} onChange={(e) => setFilter((f) => ({ ...f, role: e.target.value }))} style={{ ...css.searchInput, flex: "none" }}>
              <option value="">All Roles</option>
              <option value="admin">Admin</option>
              <option value="user">User</option>
              <option value="store_owner">Store Owner</option>
            </select>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={css.table}>
              <thead>
                <tr>
                  {[["name", "Name"], ["email", "Email"], ["address", "Address"], ["role", "Role"]].map(([k, l]) => (
                    <th key={k} style={css.th} onClick={() => toggleUsers(k)}>{l}{arrowU(k)}</th>
                  ))}
                  <th style={css.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sortedUsers.map((u) => (
                  <tr key={u.id}>
                    <td style={css.td}>{u.name}</td>
                    <td style={css.td}>{u.email}</td>
                    <td style={css.td} title={u.address}>{u.address.length > 40 ? u.address.slice(0, 40) + "…" : u.address}</td>
                    <td style={css.td}>{roleBadge(u.role)}</td>
                    <td style={css.td}><button style={css.btnSm} onClick={() => setViewUser(u)}>View</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "stores" && (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h2 style={{ ...css.h2, marginBottom: 0 }}>Store Management</h2>
            <button style={css.btn} onClick={() => { setShowAddStore(true); setFormErrors({}); }}>+ Add Store</button>
          </div>
          {showAddStore && (
            <div style={{ ...css.card, background: "#f8fafc" }}>
              <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>New Store</h3>
              <div style={css.grid2}>
                <Field label="Store Name (20–60 chars)" value={newStore.name} onChange={setNS("name")} error={formErrors.name} />
                <Field label="Email" type="email" value={newStore.email} onChange={setNS("email")} error={formErrors.email} />
              </div>
              <Field label="Address" value={newStore.address} onChange={setNS("address")} error={formErrors.address} />
              <div style={{ display: "flex", gap: 8 }}>
                <button style={css.btn} onClick={addStore}>Save Store</button>
                <button style={{ ...css.btn, background: "#94a3b8" }} onClick={() => setShowAddStore(false)}>Cancel</button>
              </div>
            </div>
          )}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginBottom: 12 }}>
            {["name", "email", "address"].map((k) => (
              <input key={k} placeholder={`Filter by ${k}`} value={filter[k]} onChange={(e) => setFilter((f) => ({ ...f, [k]: e.target.value }))} style={css.searchInput} />
            ))}
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={css.table}>
              <thead>
                <tr>
                  {[["name", "Name"], ["email", "Email"], ["address", "Address"]].map(([k, l]) => (
                    <th key={k} style={css.th} onClick={() => toggleStores(k)}>{l}{arrowS(k)}</th>
                  ))}
                  <th style={css.th}>Avg Rating</th>
                </tr>
              </thead>
              <tbody>
                {sortedStores.map((s) => {
                  const avg = avgRating(s.id, db.ratings);
                  return (
                    <tr key={s.id}>
                      <td style={css.td}>{s.name}</td>
                      <td style={css.td}>{s.email}</td>
                      <td style={css.td}>{s.address}</td>
                      <td style={css.td}>
                        {avg ? <><StarRating value={Math.round(avg)} size={14} /> <span style={{ fontSize: 13, color: "#64748b" }}>{avg}</span></> : <span style={{ color: "#94a3b8" }}>No ratings</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {viewUser && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
          <div style={{ ...css.card, width: 420, margin: 0 }}>
            <h2 style={{ ...css.h2, marginBottom: 20 }}>User Details</h2>
            {[["Name", viewUser.name], ["Email", viewUser.email], ["Address", viewUser.address], ["Role", ""]].map(([l, v]) => (
              <div key={l} style={{ marginBottom: 12 }}>
                <div style={css.label}>{l}</div>
                <div style={{ fontSize: 14, color: "#0f172a" }}>{l === "Role" ? roleBadge(viewUser.role) : v}</div>
              </div>
            ))}
            {viewUser.role === "store_owner" && (() => {
              const store = db.stores.find((s) => s.id === viewUser.storeId);
              const avg = store ? avgRating(store.id, db.ratings) : null;
              return (
                <div style={{ marginBottom: 12 }}>
                  <div style={css.label}>Store Average Rating</div>
                  {avg ? <StarRating value={Math.round(avg)} size={18} /> : <span style={{ color: "#94a3b8", fontSize: 14 }}>No ratings yet</span>}
                  {avg && <span style={{ fontSize: 14, color: "#64748b", marginLeft: 8 }}>{avg} / 5</span>}
                </div>
              );
            })()}
            <button style={{ ...css.btn, marginTop: 8 }} onClick={() => setViewUser(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── NORMAL USER DASHBOARD ────────────────────────────────────────────────────
function UserDashboard({ db, currentUser, onPasswordUpdate }) {
  const [tab, setTab] = useState("stores");
  const [search, setSearch] = useState({ name: "", address: "" });
  const [pendingRating, setPendingRating] = useState({});
  const [msg, setMsg] = useState(null);
  const [pwForm, setPwForm] = useState({ current: "", newPw: "", confirm: "" });
  const [pwErrors, setPwErrors] = useState({});

  const filteredStores = db.stores.filter((s) =>
    s.name.toLowerCase().includes(search.name.toLowerCase()) &&
    s.address.toLowerCase().includes(search.address.toLowerCase())
  );

  const { sorted: sortedStores, toggle, arrow } = useSortedData(filteredStores, "name");

  const getUserRating = (storeId) => db.ratings.find((r) => r.userId === currentUser.id && r.storeId === storeId);

  const submitRating = (storeId) => {
    const val = pendingRating[storeId];
    if (!val) { setMsg({ type: "error", text: "Please select a rating (1–5 stars)." }); return; }
    const existing = getUserRating(storeId);
    if (existing) {
      existing.rating = val;
      setMsg({ type: "success", text: "Rating updated!" });
    } else {
      db.ratings.push({ id: db.nextId.ratings++, userId: currentUser.id, storeId, rating: val });
      setMsg({ type: "success", text: "Rating submitted!" });
    }
    setPendingRating((p) => ({ ...p, [storeId]: undefined }));
  };

  const updatePassword = () => {
    const errs = {};
    if (pwForm.current !== currentUser.password) errs.current = "Incorrect current password";
    const pe = validate.password(pwForm.newPw);
    if (pe) errs.newPw = pe;
    if (pwForm.newPw !== pwForm.confirm) errs.confirm = "Passwords do not match";
    setPwErrors(errs);
    if (Object.keys(errs).length) return;
    currentUser.password = pwForm.newPw;
    onPasswordUpdate();
    setPwForm({ current: "", newPw: "", confirm: "" });
    setMsg({ type: "success", text: "Password updated successfully." });
  };

  return (
    <div>
      <div style={css.tabs}>
        {["stores", "password"].map((t) => (
          <button key={t} onClick={() => { setTab(t); setMsg(null); }}
            style={{ ...css.tab, ...(tab === t ? css.tabActive : {}) }}>
            {t === "stores" ? "Browse Stores" : "Change Password"}
          </button>
        ))}
      </div>

      {msg && <div style={{ ...css.alert, ...(msg.type === "success" ? css.alertSuccess : css.alertError) }}>{msg.text}</div>}

      {tab === "stores" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
            <input placeholder="Search by store name…" value={search.name} onChange={(e) => setSearch((s) => ({ ...s, name: e.target.value }))} style={css.searchInput} />
            <input placeholder="Search by address…" value={search.address} onChange={(e) => setSearch((s) => ({ ...s, address: e.target.value }))} style={css.searchInput} />
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={css.table}>
              <thead>
                <tr>
                  {[["name", "Store Name"], ["address", "Address"]].map(([k, l]) => (
                    <th key={k} style={css.th} onClick={() => toggle(k)}>{l}{arrow(k)}</th>
                  ))}
                  <th style={css.th}>Overall Rating</th>
                  <th style={css.th}>Your Rating</th>
                  <th style={css.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sortedStores.map((s) => {
                  const avg = avgRating(s.id, db.ratings);
                  const myRating = getUserRating(s.id);
                  const pending = pendingRating[s.id];
                  return (
                    <tr key={s.id}>
                      <td style={css.td}><strong>{s.name}</strong></td>
                      <td style={css.td}>{s.address}</td>
                      <td style={css.td}>
                        {avg ? <><StarRating value={Math.round(avg)} size={15} /><span style={{ fontSize: 12, color: "#64748b", marginLeft: 6 }}>{avg}</span></> : <span style={{ color: "#94a3b8", fontSize: 13 }}>No ratings yet</span>}
                      </td>
                      <td style={css.td}>
                        {myRating && !pending ? <><StarRating value={myRating.rating} size={15} /><span style={{ fontSize: 12, color: "#64748b", marginLeft: 6 }}>{myRating.rating}/5</span></> : <StarRating value={pending || 0} onChange={(v) => setPendingRating((p) => ({ ...p, [s.id]: v }))} size={18} />}
                      </td>
                      <td style={css.td}>
                        {myRating && !pending ? (
                          <button style={css.btnGhost} onClick={() => setPendingRating((p) => ({ ...p, [s.id]: myRating.rating }))}>Modify</button>
                        ) : (
                          <button style={css.btnSm} onClick={() => submitRating(s.id)}>{myRating ? "Update" : "Submit"}</button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "password" && (
        <div style={{ maxWidth: 400 }}>
          <h2 style={css.h2}>Change Password</h2>
          <Field label="Current Password" type="password" value={pwForm.current} onChange={(v) => setPwForm((f) => ({ ...f, current: v }))} error={pwErrors.current} />
          <Field label="New Password (8–16 chars, 1 uppercase, 1 special)" type="password" value={pwForm.newPw} onChange={(v) => setPwForm((f) => ({ ...f, newPw: v }))} error={pwErrors.newPw} />
          <Field label="Confirm New Password" type="password" value={pwForm.confirm} onChange={(v) => setPwForm((f) => ({ ...f, confirm: v }))} error={pwErrors.confirm} />
          <button style={css.btn} onClick={updatePassword}>Update Password</button>
        </div>
      )}
    </div>
  );
}

// ─── STORE OWNER DASHBOARD ────────────────────────────────────────────────────
function StoreOwnerDashboard({ db, currentUser, onPasswordUpdate }) {
  const [tab, setTab] = useState("dashboard");
  const [msg, setMsg] = useState(null);
  const [pwForm, setPwForm] = useState({ current: "", newPw: "", confirm: "" });
  const [pwErrors, setPwErrors] = useState({});

  const store = db.stores.find((s) => s.id === currentUser.storeId);
  const storeRatings = store ? db.ratings.filter((r) => r.storeId === store.id) : [];
  const avg = store ? avgRating(store.id, db.ratings) : null;

  const ratingUsers = storeRatings.map((r) => {
    const user = db.users.find((u) => u.id === r.userId);
    return { ...r, userName: user?.name || "Unknown", userEmail: user?.email || "" };
  });

  const { sorted, toggle, arrow } = useSortedData(ratingUsers, "userName");

  const updatePassword = () => {
    const errs = {};
    if (pwForm.current !== currentUser.password) errs.current = "Incorrect current password";
    const pe = validate.password(pwForm.newPw);
    if (pe) errs.newPw = pe;
    if (pwForm.newPw !== pwForm.confirm) errs.confirm = "Passwords do not match";
    setPwErrors(errs);
    if (Object.keys(errs).length) return;
    currentUser.password = pwForm.newPw;
    onPasswordUpdate();
    setPwForm({ current: "", newPw: "", confirm: "" });
    setMsg({ type: "success", text: "Password updated." });
  };

  return (
    <div>
      <div style={css.tabs}>
        {["dashboard", "password"].map((t) => (
          <button key={t} onClick={() => { setTab(t); setMsg(null); }}
            style={{ ...css.tab, ...(tab === t ? css.tabActive : {}) }}>
            {t === "dashboard" ? "My Store" : "Change Password"}
          </button>
        ))}
      </div>

      {msg && <div style={{ ...css.alert, ...(msg.type === "success" ? css.alertSuccess : css.alertError) }}>{msg.text}</div>}

      {tab === "dashboard" && (
        <div>
          {store ? (
            <>
              <div style={{ ...css.card, background: "linear-gradient(135deg,#1e293b,#334155)", color: "#fff", marginBottom: 24 }}>
                <div style={{ fontSize: 13, color: "#94a3b8", marginBottom: 4 }}>Your Store</div>
                <div style={{ fontSize: 22, fontWeight: 700 }}>{store.name}</div>
                <div style={{ fontSize: 14, color: "#cbd5e1", marginTop: 4 }}>{store.address}</div>
                <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 12 }}>
                  <StarRating value={avg ? Math.round(avg) : 0} size={22} />
                  <span style={{ fontSize: 28, fontWeight: 800 }}>{avg || "—"}</span>
                  <span style={{ color: "#94a3b8", fontSize: 14 }}>/ 5 · {storeRatings.length} rating{storeRatings.length !== 1 ? "s" : ""}</span>
                </div>
              </div>
              <h2 style={css.h2}>Ratings Received</h2>
              {ratingUsers.length === 0 ? (
                <div style={{ color: "#94a3b8", fontSize: 14 }}>No ratings yet.</div>
              ) : (
                <table style={css.table}>
                  <thead>
                    <tr>
                      <th style={css.th} onClick={() => toggle("userName")}>Name{arrow("userName")}</th>
                      <th style={css.th} onClick={() => toggle("userEmail")}>Email{arrow("userEmail")}</th>
                      <th style={css.th} onClick={() => toggle("rating")}>Rating{arrow("rating")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sorted.map((r) => (
                      <tr key={r.id}>
                        <td style={css.td}>{r.userName}</td>
                        <td style={css.td}>{r.userEmail}</td>
                        <td style={css.td}><StarRating value={r.rating} size={15} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </>
          ) : (
            <div style={{ color: "#94a3b8", fontSize: 14 }}>No store assigned to your account yet.</div>
          )}
        </div>
      )}

      {tab === "password" && (
        <div style={{ maxWidth: 400 }}>
          <h2 style={css.h2}>Change Password</h2>
          <Field label="Current Password" type="password" value={pwForm.current} onChange={(v) => setPwForm((f) => ({ ...f, current: v }))} error={pwErrors.current} />
          <Field label="New Password" type="password" value={pwForm.newPw} onChange={(v) => setPwForm((f) => ({ ...f, newPw: v }))} error={pwErrors.newPw} />
          <Field label="Confirm New Password" type="password" value={pwForm.confirm} onChange={(v) => setPwForm((f) => ({ ...f, confirm: v }))} error={pwErrors.confirm} />
          <button style={css.btn} onClick={updatePassword}>Update Password</button>
        </div>
      )}
    </div>
  );
}

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [db] = useState(() => JSON.parse(JSON.stringify(initialDB)));
  const [currentUser, setCurrentUser] = useState(null);
  const [, forceUpdate] = useState(0);
  const refresh = () => forceUpdate((n) => n + 1);

  const logout = () => setCurrentUser(null);

  if (!currentUser) return <AuthPage db={db} onLogin={setCurrentUser} />;

  const roleLabel = { admin: "System Administrator", user: "Normal User", store_owner: "Store Owner" };

  return (
    <div style={css.app}>
      <nav style={css.nav}>
        <div style={css.navBrand}>⭐ StoreRater</div>
        <div style={css.navUser}>
          <span>{currentUser.name.split(" ").slice(0, 2).join(" ")}</span>
          {roleBadge(currentUser.role)}
          <button style={css.logoutBtn} onClick={logout}>Log Out</button>
        </div>
      </nav>
      <div style={css.main}>
        <div style={css.card}>
          <div style={{ ...css.h1, marginBottom: 2 }}>
            {currentUser.role === "admin" && "Admin Dashboard"}
            {currentUser.role === "user" && "Store Browser"}
            {currentUser.role === "store_owner" && "Store Owner Dashboard"}
          </div>
          <div style={{ color: "#64748b", fontSize: 14, marginBottom: 24 }}>Logged in as {roleLabel[currentUser.role]}</div>
          {currentUser.role === "admin" && <AdminDashboard db={db} currentUser={currentUser} />}
          {currentUser.role === "user" && <UserDashboard db={db} currentUser={currentUser} onPasswordUpdate={refresh} />}
          {currentUser.role === "store_owner" && <StoreOwnerDashboard db={db} currentUser={currentUser} onPasswordUpdate={refresh} />}
        </div>
      </div>
    </div>
  );
}
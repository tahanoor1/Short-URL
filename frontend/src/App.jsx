import { useEffect, useState } from "react";

const request = async (path, options = {}) => {
  const response = await fetch(path, {
    credentials: "include",
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Something went wrong. Please try again.");
  return data;
};

export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState(window.location.pathname === "/login" ? "login" : window.location.pathname === "/signup" ? "signup" : "home");
  const [urls, setUrls] = useState([]);
  const [longUrl, setLongUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

  const go = (next) => {
    setPage(next);
    setMessage(""); setError("");
    const path = next === "home" ? "/" : `/${next}`;
    window.history.pushState({}, "", path);
  };

  useEffect(() => {
    const onPop = () => setPage(window.location.pathname === "/login" ? "login" : window.location.pathname === "/signup" ? "signup" : "home");
    window.addEventListener("popstate", onPop);
    request("/user/auth/me").then((data) => setUser(data.user)).catch(() => setUser(null));
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (!user) { setUrls([]); return; }
    request("/url/api/urls").then((data) => setUrls(data.urls || [])).catch((e) => setError(e.message));
  }, [user]);

  const submitLink = async (event) => {
    event.preventDefault(); setBusy(true); setError(""); setMessage("");
    try {
      const data = await request("/url/api/urls", { method: "POST", body: JSON.stringify({ url: longUrl }) });
      setUrls((old) => [data.url, ...old]); setLongUrl(""); setMessage("Your short link is ready.");
    } catch (e) { setError(e.message); }
    finally { setBusy(false); }
  };

  const submitAuth = async (event) => {
    event.preventDefault(); setBusy(true); setError("");
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      if (page === "signup") {
        await request("/user/auth/signup", { method: "POST", body: JSON.stringify(payload) });
        setMessage("Account created. Log in with your email and password."); go("login");
      } else {
        const data = await request("/user/auth/login", { method: "POST", body: JSON.stringify(payload) });
        setUser(data.user); go("home");
      }
    } catch (e) { setError(e.message); }
    finally { setBusy(false); }
  };

  const logout = async () => {
    try { await request("/user/auth/logout", { method: "POST" }); } catch { /* clear local view even if the request fails */ }
    setUser(null); setUrls([]); go("home");
  };

  const copyLink = async (id) => {
    const full = `${window.location.protocol}//${window.location.hostname}:8001/${id}`;
    try { await navigator.clipboard.writeText(full); setCopied(id); setTimeout(() => setCopied(""), 1600); }
    catch { setError("Could not copy link. You can open it using the link shown in the list."); }
  };

  return <>
    <nav className="nav"><button className="brand" onClick={() => go("home")}>linkly<span>.</span></button><div className="nav-actions">{user ? <><span className="signed"><i /> Signed in</span><button className="nav-button" onClick={logout}>Log out</button></> : <><button className="nav-link" onClick={() => go("login")}>Log in</button><button className="nav-primary" onClick={() => go("signup")}>Get started</button></>}</div></nav>
    {page === "home" ? <main className="main"><header className="hero"><span className="eyebrow"><span className="spark">✦</span> SIMPLE LINKS. SMARTER SHARING.</span><h1>Make every link<br /><em>easy to share.</em></h1><p>Turn long URLs into clean, memorable links<br className="desktop" /> and keep track of every click.</p></header>
      <section className="shortener"><div className="input-icon">↗</div><form onSubmit={submitLink}><input type="url" value={longUrl} onChange={(e) => setLongUrl(e.target.value)} placeholder="Paste your long URL here…" aria-label="Long URL" required disabled={!user} /><button disabled={busy || !user}>{busy ? "Working…" : "Shorten link"}<span>↗</span></button></form><div className="hint">{user ? "Paste a complete link starting with http:// or https://" : <> <button onClick={() => go("login")}>Log in</button> to start shortening links</>}</div></section>
      {error && <div className="notice error-notice">{error}</div>}{message && <div className="notice success-notice">{message}</div>}
      <div className="section-heading"><div><span className="section-label">YOUR WORKSPACE</span><h2>Your links <span className="pill">{urls.length}</span></h2></div><span className="sort-label">Newest first <span>⌄</span></span></div>
      {urls.length ? <section className="url-list">{urls.map((item) => <article className="url-row" key={item._id}><div className="link-symbol">↗</div><div className="link-info"><button className="short-url" onClick={() => copyLink(item.shortId)}>linkly.local/{item.shortId}<span className="copy-icon">{copied === item.shortId ? "✓ Copied" : "▢ Copy"}</span></button><a className="destination" href={item.redirectURL} target="_blank" rel="noreferrer">{item.redirectURL}</a></div><div className="click-info"><strong>{item.visitHistory?.length || 0}</strong><span>clicks</span></div></article>)}</section> : <section className="empty"><div className="empty-icon">↗</div><h3>{user ? "Your first link starts here" : "Your links, all in one place"}</h3><p>{user ? "Paste a URL above and we'll make it short and shareable." : "Create an account to shorten links and keep track of clicks."}</p>{!user && <button className="empty-cta" onClick={() => go("signup")}>Create your account <span>→</span></button>}</section>}
      <footer>LINKLY <span>·</span> A LITTLE LINK GOES A LONG WAY</footer></main> : <main className="auth-wrap"><section className="auth-card"><div className="auth-mark">{page === "login" ? "↗" : "✦"}</div><span className="auth-eyebrow">{page === "login" ? "WELCOME BACK" : "GET STARTED FOR FREE"}</span><h1>{page === "login" ? "Log in to Linkly" : "Create your account"}</h1><p className="auth-sub">{page === "login" ? "Your links and click stats are waiting for you." : "Shorten links and keep all your click stats in one place."}</p>{error && <div className="notice error-notice">{error}</div>}{message && <div className="notice success-notice">{message}</div>}<form onSubmit={submitAuth}>{page === "signup" && <><label>Full name<input name="name" required placeholder="Your name" autoComplete="name" /></label><div className="field-grid"><label>Job title<input name="jobTitle" placeholder="Designer" /></label><label>Gender<input name="gender" placeholder="Optional" /></label></div></>}<label>Email address<input type="email" name="email" required placeholder="you@example.com" autoComplete="email" /></label><label>Password<input type="password" name="password" minLength="8" required placeholder={page === "login" ? "Enter your password" : "At least 8 characters"} autoComplete={page === "login" ? "current-password" : "new-password"} /></label><button className="auth-submit" disabled={busy}>{busy ? "Please wait…" : page === "login" ? "Log in　→" : "Create account　→"}</button></form><p className="auth-switch">{page === "login" ? <>New to Linkly? <button onClick={() => go("signup")}>Create an account</button></> : <>Already have an account? <button onClick={() => go("login")}>Log in</button></>}</p><button className="back-home" onClick={() => go("home")}>← Back to home</button></section></main>}
  </>;
}

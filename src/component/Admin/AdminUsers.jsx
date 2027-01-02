"use client";

import { useEffect, useState } from "react";
import {
  Check,
  ChevronDown,
  CircleUserRound,
  KeyRound,
  Plus,
  Shield,
  ShieldCheck,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { Skeleton } from "@/component/shared/LoadingSkeleton";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [currentAdmin, setCurrentAdmin] = useState(null);
  const [form, setForm] = useState({ email: "", password: "", role: "staff" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [creating, setCreating] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function load() {
    setError("");
    try {
      const [meResponse, usersResponse] = await Promise.all([
        fetch("/api/admin/session", { cache: "no-store" }),
        fetch("/api/admin/users", { cache: "no-store" }),
      ]);
      const [me, data] = await Promise.all([
        meResponse.json().catch(() => ({})),
        usersResponse.json().catch(() => ({})),
      ]);
      if (!meResponse.ok)
        throw new Error(me?.error?.message || "Could not verify your account.");
      if (!usersResponse.ok)
        throw new Error(
          data?.error?.message ||
            "You do not have permission to manage team accounts.",
        );
      setCurrentAdmin(me.admin);
      setUsers(data.users || []);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void Promise.resolve().then(load);
  }, []);

  async function createUser(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok)
        throw new Error(
          data?.error?.message || "Could not create this account.",
        );
      setUsers((current) => [data.user, ...current]);
      setForm({ email: "", password: "", role: "staff" });
      setCreating(false);
      setNotice("Team account created.");
      window.setTimeout(() => setNotice(""), 3000);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function updateUser(id, changes) {
    const selectedUser = users.find((user) => user._id === id);
    if (!selectedUser || updatingId) return;
    setError("");
    setNotice("");
    setUpdatingId(id);
    try {
      const response = await fetch(`/api/admin/users/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(changes),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok)
        throw new Error(
          data?.error?.message || "Could not update this account.",
        );
      setUsers((current) =>
        current.map((user) => (user._id === id ? data.user : user)),
      );
      setNotice(
        changes.role
          ? `Role changed to ${changes.role[0].toUpperCase()}${changes.role.slice(1)}.`
          : `Team member ${changes.active ? "enabled" : "disabled"}.`,
      );
      window.setTimeout(() => setNotice(""), 2500);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setUpdatingId(null);
    }
  }

  const activeCount = users.filter((user) => user.active).length;
  const adminCount = users.filter((user) => user.role === "admin").length;
  const managerCount = users.filter((user) => user.role === "manager").length;

  return (
    <div className="animate-enter">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.17em] text-[#a95f65]">
            Access management
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-[38px]">
            Team members
          </h1>
          <p className="mt-2 text-sm text-[#898078]">
            Manage workspace roles and account access.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCreating(true)}
          className="inline-flex items-center gap-2 rounded-full bg-[#a95f65] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#914e55]"
        >
          <Plus size={15} /> Add teammate
        </button>
      </div>
      {error && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-[#f1c8c5] bg-[#fff4f2] px-4 py-3 text-sm text-[#963d3d]"
        >
          {error}
        </div>
      )}
      {notice && (
        <div
          role="status"
          className="mt-5 rounded-xl border border-[#d7e5d1] bg-[#f2f7ef] px-4 py-3 text-sm text-[#496744]"
        >
          {notice}
        </div>
      )}
      <section className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Metric
          icon={Users}
          label="Team accounts"
          value={loading ? <Skeleton className="mt-1 h-6 w-8" /> : users.length}
        />
        <Metric
          icon={ShieldCheck}
          label="Administrators"
          value={loading ? <Skeleton className="mt-1 h-6 w-8" /> : adminCount}
        />
        <Metric
          icon={Shield}
          label="Managers"
          value={loading ? <Skeleton className="mt-1 h-6 w-8" /> : managerCount}
        />
        <Metric
          icon={CircleUserRound}
          label="Active members"
          value={loading ? <Skeleton className="mt-1 h-6 w-8" /> : activeCount}
        />
      </section>
      <section className="mt-5 overflow-hidden rounded-2xl border border-[#eae7e1] bg-white">
        <div className="flex items-center justify-between border-b border-[#efede8] px-5 py-4 sm:px-6">
          <div>
            <h2 className="font-serif text-xl font-semibold">
              Workspace access
            </h2>
            <p className="mt-1 text-xs text-[#918880]">
              Admins can manage team roles. Managers can update plan status.
            </p>
          </div>
          <span className="hidden rounded-full bg-[#f8f3ef] px-3 py-1.5 text-[10px] font-semibold text-[#826e63] sm:inline-flex">
            {users.length} accounts
          </span>
        </div>
        {loading ? (
          <div className="divide-y divide-[#f0eeea]">
            {[0, 1, 2, 3].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 px-4 py-4 sm:px-6"
              >
                <Skeleton className="h-10 w-10 shrink-0 rounded-full" />
                <div className="flex-1">
                  <Skeleton className="h-3 w-40 max-w-[50%]" />
                  <Skeleton className="mt-2 h-3 w-56 max-w-[75%]" />
                </div>
                <Skeleton className="h-9 w-24 rounded-lg" />
              </div>
            ))}
          </div>
        ) : users.length === 0 ? (
          <div className="px-5 py-14 text-center">
            <Users size={25} className="mx-auto text-[#bd8a85]" />
            <p className="mt-3 text-sm font-semibold">No team accounts found</p>
            <p className="mt-1 text-xs text-[#918880]">
              Create an account to invite a teammate.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#f0eeea]">
            {users.map((user) => {
              const self = user._id === currentAdmin?.id;
              const updating = updatingId === user._id;
              return (
                <article
                  key={user._id}
                  className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${user.role === "admin" ? "bg-[#f8ece9] text-[#a95f65]" : "bg-[#f0f1ed] text-[#717a68]"}`}
                    >
                      {user.role === "admin" ? (
                        <Shield size={17} />
                      ) : (
                        <CircleUserRound size={17} />
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#393330]">
                        {user.email}
                        {self && (
                          <span className="ml-2 rounded-full bg-[#f4f1ed] px-2 py-0.5 text-[9px] font-medium text-[#827970]">
                            You
                          </span>
                        )}
                      </p>
                      <p className="mt-1 text-[11px] text-[#928a82]">
                        {updating
                          ? "Saving team access…"
                          : user.active
                            ? "Account can access the workspace"
                            : "Sign in access is disabled"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3 pl-[52px] sm:justify-end sm:pl-0">
                    <label className="relative">
                      <span className="sr-only">Role for {user.email}</span>
                      <select
                        disabled={self || Boolean(updatingId)}
                        value={user.role}
                        onChange={(event) =>
                          updateUser(user._id, { role: event.target.value })
                        }
                        className="h-9 min-w-[108px] appearance-none rounded-lg border border-[#eae7e1] bg-white pl-3 pr-8 text-[11px] font-semibold capitalize outline-none focus:border-[#bd8a85] disabled:bg-[#f8f7f5] disabled:text-[#9b938c]"
                      >
                        <option value="admin">Admin</option>
                        <option value="manager">Manager</option>
                        <option value="staff">Staff</option>
                      </select>
                      <ChevronDown
                        size={13}
                        className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#938980]"
                      />
                    </label>
                    <button
                      type="button"
                      disabled={self || Boolean(updatingId)}
                      onClick={() =>
                        updateUser(user._id, { active: !user.active })
                      }
                      className={`inline-flex h-9 min-w-[100px] items-center justify-center gap-1.5 rounded-lg px-3 text-[11px] font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${user.active ? "border border-[#eee5df] bg-white text-[#766b66] hover:border-[#d9c7bf]" : "bg-[#edf4ea] text-[#53704c] hover:bg-[#e1eddc]"}`}
                    >
                      {updating ? (
                        "Saving…"
                      ) : user.active ? (
                        <>
                          <X size={13} /> Disable
                        </>
                      ) : (
                        <>
                          <Check size={13} /> Enable
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
      {creating && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-[#211c1b]/45 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setCreating(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-user-title"
            className="w-full max-w-lg rounded-2xl border border-[#eee8e3] bg-white p-5 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#f8ece9] text-[#a95f65]">
                  <UserPlus size={18} />
                </span>
                <div>
                  <h2
                    id="create-user-title"
                    className="font-serif text-xl font-semibold"
                  >
                    Add a teammate
                  </h2>
                  <p className="mt-1 text-xs text-[#918880]">
                    Create secure access for your workspace.
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close dialog"
                onClick={() => setCreating(false)}
                className="grid h-9 w-9 place-items-center rounded-full border border-[#eee8e3] text-[#766b66]"
              >
                <X size={16} />
              </button>
            </div>
            <form onSubmit={createUser} className="mt-6 space-y-4">
              <label className="block text-xs font-semibold text-[#514541]">
                Email address
                <input
                  required
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) =>
                    setForm({ ...form, email: event.target.value })
                  }
                  className="mt-2 h-11 w-full rounded-xl border border-[#e8dcd5] bg-[#fffdfa] px-3.5 text-sm font-normal outline-none focus:border-[#a95f65]"
                />
              </label>
              <label className="block text-xs font-semibold text-[#514541]">
                Temporary password
                <div className="relative mt-2">
                  <KeyRound
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9b9189]"
                  />
                  <input
                    required
                    // minLength={12}
                    type="password"
                    autoComplete="new-password"
                    value={form.password}
                    onChange={(event) =>
                      setForm({ ...form, password: event.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-[#e8dcd5] bg-[#fffdfa] pl-10 pr-3.5 text-sm font-normal outline-none focus:border-[#a95f65]"
                  />
                </div>
                <span className="mt-1.5 block text-[10px] font-normal text-[#9a8d86]">
                  Use at least 12 characters and share it securely.
                </span>
              </label>
              <label className="block text-xs font-semibold text-[#514541]">
                Workspace role
                <select
                  value={form.role}
                  onChange={(event) =>
                    setForm({ ...form, role: event.target.value })
                  }
                  className="mt-2 h-11 w-full rounded-xl border border-[#e8dcd5] bg-white px-3.5 text-sm font-normal outline-none focus:border-[#a95f65]"
                >
                  <option value="staff">Staff · manage plan requests</option>
                  <option value="manager">Manager - manage plan status</option>
                  <option value="admin">
                    Admin · manage team and requests
                  </option>
                </select>
              </label>
              <div className="mt-6 flex justify-end gap-2 border-t border-[#f0eeea] pt-4">
                <button
                  type="button"
                  onClick={() => setCreating(false)}
                  className="rounded-full px-4 py-2.5 text-xs font-semibold text-[#766b66] hover:bg-[#f5f3ef]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-full bg-[#a95f65] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#914e55] disabled:opacity-60"
                >
                  {saving ? "Creating…" : "Create account"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}

function Metric({ icon: Icon, label, value }) {
  return (
    <article className="flex items-center gap-3 rounded-2xl border border-[#eae7e1] bg-white p-4">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#f8ece9] text-[#a95f65]">
        <Icon size={17} />
      </span>
      <div>
        <p className="text-[11px] text-[#918880]">{label}</p>
        <div className="mt-1 text-xl font-semibold">{value}</div>
      </div>
    </article>
  );
}

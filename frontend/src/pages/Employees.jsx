import { useState, useEffect } from "react";
import api from "../api";

export default function Employees() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", role: "" });

  useEffect(() => load(), []);
  async function load() { setList((await api.get("/employees")).data); }
  async function submit(e) {
    e.preventDefault();
    await api.post("/employees", form);
    setForm({ name:"", email:"", role:"" });
    load();
  }

  return (
    <>
      <h2>Employees</h2>
      <form onSubmit={submit}>
        <input placeholder="name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
        <input placeholder="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
        <input placeholder="role" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}/>
        <button>Add</button>
      </form>
      <ul>{list.map(e=> <li key={e.id}>{e.name}</li>)}</ul>
    </>
  );
}
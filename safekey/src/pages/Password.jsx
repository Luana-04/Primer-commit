import React, { useEffect, useState } from 'react'
import PasswordList from '../components/PasswordList'
import PasswordForm from '../components/PasswordForm'
import FloatingAddButton from '../components/FloatingAddButton'
import * as api from '../services/passwords.api'


export default function Passwords() {
const [passwords, setPasswords] = useState([])
const [editing, setEditing] = useState(null)


useEffect(() => {
// Cargar contraseñas desde API (placeholder)
api.list().then(setPasswords)
}, [])


const handleCreate = async (payload) => {
const created = await api.create(payload)
setPasswords((p) => [created, ...p])
}


const handleUpdate = async (id, payload) => {
const updated = await api.update(id, payload)
setPasswords((p) => p.map(x => x.id === id ? updated : x))
setEditing(null)
}


const handleDelete = async (id) => {
await api.remove(id)
setPasswords((p) => p.filter(x => x.id !== id))
}


return (
<div className="relative">
<div className="flex items-center gap-4 mb-6">
<input className="flex-1 border rounded-md px-4 py-2" placeholder="Buscar Contraseñas" />
<select className="border rounded-md px-3 py-2">
<option>Ordenar Por</option>
</select>
</div>


<div className="min-h-[400px]">
<PasswordList
passwords={passwords}
onEdit={(item) => setEditing(item)}
onDelete={handleDelete}
/>
</div>





<FloatingAddButton onClick={() => setEditing({})} />
</div>
)
}
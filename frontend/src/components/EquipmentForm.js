import { useState, useEffect } from "react";


export default function EquipmentForm({ onSave, selected }) {
const [form, setForm] = useState({
name: "",
type: "",
status: "",
lastCleanedDate: ""
});


useEffect(() => {
if (selected) setForm(selected);
}, [selected]);


const handleChange = e => {
setForm({ ...form, [e.target.name]: e.target.value });
};


const submit = e => {
e.preventDefault();
onSave(form);
setForm({ name: "", type: "", status: "", lastCleanedDate: "" });
};


return (
<form onSubmit={submit}>
<input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />


<select name="type" value={form.type} onChange={handleChange} required>
<option value="">Type</option>
<option>Machine</option>
<option>Vessel</option>
<option>Tank</option>
<option>Mixer</option>
</select>


<select name="status" value={form.status} onChange={handleChange} required>
<option value="">Status</option>
<option>Active</option>
<option>Inactive</option>
<option>Under Maintenance</option>
</select>


<input type="date" name="lastCleanedDate" value={form.lastCleanedDate} onChange={handleChange} required />


<button type="submit">Save</button>
</form>
);
}
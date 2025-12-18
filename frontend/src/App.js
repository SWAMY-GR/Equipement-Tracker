import { useEffect, useState } from "react";
import { getEquipment, addEquipment, updateEquipment, deleteEquipment } from "./services/api";
import EquipmentForm from "./components/EquipmentForm";
import EquipmentTable from "./components/EquipmentTable";


function App() {
const [equipment, setEquipment] = useState([]);
const [selected, setSelected] = useState(null);


const load = () => getEquipment().then(res => setEquipment(res.data));


useEffect(() => { load(); }, []);


const save = data => {
if (data.id) updateEquipment(data.id, data).then(load);
else addEquipment(data).then(load);
setSelected(null);
};


return (
<div>
<h2>Equipment Tracker</h2>
<EquipmentForm onSave={save} selected={selected} />
<EquipmentTable data={equipment} onEdit={setSelected} onDelete={id => deleteEquipment(id).then(load)} />
</div>
);
}


export default App;
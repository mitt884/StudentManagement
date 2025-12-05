import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [students, setStudents] = useState([]);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [stuClass, setStuClass] = useState("");

  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");

  const [sortAsc, setSortAsc] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:5000/api/students")
      .then(res => setStudents(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleAdd = (e) => {
    e.preventDefault();

    const newStudent = { name, age: Number(age), class: stuClass };

    axios.post("http://localhost:5000/api/students", newStudent)
      .then(res => {
        setStudents(prev => [...prev, res.data]);
        setName("");
        setAge("");
        setStuClass("");
      })
      .catch(err => console.error(err));
  };

  const handleEdit = (stu) => {
    setEditingId(stu._id);
    setName(stu.name);
    setAge(stu.age);
    setStuClass(stu.class);
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    axios.put(`http://localhost:5000/api/students/${editingId}`, {
      name,
      age: Number(age),
      class: stuClass
    })
      .then(res => {
        setStudents(prev =>
          prev.map(s => (s._id === editingId ? res.data : s))
        );
        setEditingId(null);
        setName("");
        setAge("");
        setStuClass("");
      })
      .catch(err => console.error(err));
  };

  const handleDelete = (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa học sinh này?")) return;

    axios.delete(`http://localhost:5000/api/students/${id}`)
      .then(() => {
        setStudents(prev => prev.filter(s => s._id !== id));
      })
      .catch(err => console.error(err));
  };

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  const sorted = [...filtered].sort((a, b) =>
    sortAsc
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name)
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>Quản lý học sinh (MERN)</h2>

      <input
        placeholder="Tìm kiếm theo tên..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: 20, padding: 5 }}
      />

      <br /><br />

      <button onClick={() => setSortAsc(!sortAsc)}>
        Sắp xếp: {sortAsc ? "A → Z" : "Z → A"}
      </button>

      <hr />

      <h3>{editingId ? "Cập nhật học sinh" : "Thêm học sinh"}</h3>

      <form onSubmit={editingId ? handleUpdate : handleAdd}>
        <input
          placeholder="Họ tên"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Tuổi"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />
        <input
          placeholder="Lớp"
          value={stuClass}
          onChange={(e) => setStuClass(e.target.value)}
          required
        />

        <button type="submit" style={{ marginLeft: 10 }}>
          {editingId ? "Cập nhật" : "Thêm"}
        </button>

        {editingId && (
          <button
            type="button"
            style={{ marginLeft: 10 }}
            onClick={() => {
              setEditingId(null);
              setName("");
              setAge("");
              setStuClass("");
            }}
          >
            Hủy
          </button>
        )}
      </form>

      <hr />

      <h3>Danh sách học sinh</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Họ tên</th>
            <th>Tuổi</th>
            <th>Lớp</th>
            <th>Hành động</th>
          </tr>
        </thead>

        <tbody>
          {sorted.length === 0 && (
            <tr>
              <td colSpan="4">Không có dữ liệu</td>
            </tr>
          )}

          {sorted.map(s => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.age}</td>
              <td>{s.class}</td>
              <td>
                <button onClick={() => handleEdit(s)}>Sửa</button>
                <button onClick={() => handleDelete(s._id)} style={{ marginLeft: 10 }}>
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default App;

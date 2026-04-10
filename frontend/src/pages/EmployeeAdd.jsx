import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function EmployeeAdd() {
  const nav = useNavigate();

  const [form, setForm] = useState({
    FullName: "",
    DateOfBirth: "",
    Gender: "",
    PhoneNumber: "",
    Email: "",
    HireDate: "",
    DepartmentID: "",
    PositionID: "",
    Status: "Active",
  });

  const [departments, setDepartments] = useState([]);
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.id]: e.target.value,
    });
  };

  const loadDropdowns = () => {
    fetch("http://localhost:5000/api/departments")
      .then((r) => r.json())
      .then((data) => setDepartments(data))
      .catch((err) => console.error("Lỗi tải departments:", err));

    fetch("http://localhost:5000/api/positions")
      .then((r) => r.json())
      .then((data) => setPositions(data))
      .catch((err) => console.error("Lỗi tải positions:", err));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    fetch("http://localhost:5000/api/employees", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    })
      .then((r) => {
        if (!r.ok) {
          throw new Error("Request failed");
        }
        return r.json();
      })
      .then((res) => {
        alert(res.msg);
        if (res.status === "success") {
          nav("/");
        }
      })
      .catch((err) => {
        console.error("Lỗi gửi form:", err);
        setError("Không thể thêm nhân viên.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    loadDropdowns();
  }, []);

  return (
    <div>
      <h3>Add New Employee</h3>

      {error && <p className="text-danger">{error}</p>}

      <form onSubmit={handleSubmit} className="card p-4 mt-3">
        <label>Full Name</label>
        <input
          id="FullName"
          className="form-control mb-2"
          value={form.FullName}
          onChange={handleChange}
          required
        />

        <label>Date of Birth</label>
        <input
          type="date"
          id="DateOfBirth"
          className="form-control mb-2"
          value={form.DateOfBirth}
          onChange={handleChange}
          required
        />

        <label>Gender</label>
        <select
          id="Gender"
          className="form-control mb-2"
          value={form.Gender}
          onChange={handleChange}
          required
        >
          <option value="">-- Select Gender --</option>
          <option value="Nam">Nam</option>
          <option value="Nữ">Nữ</option>
          <option value="Khác">Khác</option>
        </select>

        <label>Phone Number</label>
        <input
          id="PhoneNumber"
          className="form-control mb-2"
          value={form.PhoneNumber}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          id="Email"
          className="form-control mb-2"
          value={form.Email}
          onChange={handleChange}
          required
        />

        <label>Hire Date</label>
        <input
          type="date"
          id="HireDate"
          className="form-control mb-2"
          value={form.HireDate}
          onChange={handleChange}
          required
        />

        <label>Department</label>
        <select
          id="DepartmentID"
          className="form-control mb-2"
          value={form.DepartmentID}
          onChange={handleChange}
          required
        >
          <option value="">-- Select Department --</option>
          {departments.map((d) => (
            <option key={d.DepartmentID} value={d.DepartmentID}>
              {d.DepartmentName}
            </option>
          ))}
        </select>

        <label>Position</label>
        <select
          id="PositionID"
          className="form-control mb-2"
          value={form.PositionID}
          onChange={handleChange}
          required
        >
          <option value="">-- Select Position --</option>
          {positions.map((p) => (
            <option key={p.PositionID} value={p.PositionID}>
              {p.PositionName}
            </option>
          ))}
        </select>

        <label>Status</label>
        <select
          id="Status"
          className="form-control mb-2"
          value={form.Status}
          onChange={handleChange}
          required
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <button className="btn btn-primary mt-2" type="submit" disabled={loading}>
          {loading ? "Saving..." : "Add Employee"}
        </button>
      </form>
    </div>
  );
}


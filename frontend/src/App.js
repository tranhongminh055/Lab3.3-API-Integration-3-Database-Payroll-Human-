// Import các component cần thiết từ thư viện react-router-dom
// BrowserRouter: quản lý routing của ứng dụng React
// Routes: chứa danh sách các route
// Route: định nghĩa từng đường dẫn và component tương ứng
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Import Layout để tạo bố cục chung (Header + Sidebar + Main Content)
import Layout from "./components/Layout";

// Import các trang (pages) của ứng dụng
// Employees: trang hiển thị danh sách nhân viên
import Employees from "./pages/Employees";

// EmployeeAdd: trang thêm nhân viên mới
import EmployeeAdd from "./pages/EmployeeAdd";

// EmployeeEdit: trang chỉnh sửa thông tin nhân viên
import EmployeeEdit from "./pages/EmployeeEdit";

// Component chính của toàn bộ ứng dụng React
function App() {
  // Debug: log imported components/exports to detect object vs component issues
  // If any of these print as an object, the import/export is incorrect (default vs named)
  // Remove these logs after debugging the invalid element type error
  // eslint-disable-next-line no-console
  console.log("Debug imports:", {
    Layout,
    Employees,
    EmployeeAdd,
    EmployeeEdit,
    BrowserRouter,
    Routes,
    Route,
  });

  // Defensive unwrap: some bundlers/import mistakes yield module objects like { default: Component }
  const LayoutComp = Layout && Layout.default ? Layout.default : Layout;
  const EmployeesComp = Employees && Employees.default ? Employees.default : Employees;
  const EmployeeAddComp = EmployeeAdd && EmployeeAdd.default ? EmployeeAdd.default : EmployeeAdd;
  const EmployeeEditComp = EmployeeEdit && EmployeeEdit.default ? EmployeeEdit.default : EmployeeEdit;
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LayoutComp />}>
          <Route index element={<EmployeesComp />} />
          <Route path="employees/add" element={<EmployeeAddComp />} />
          <Route path="employees/:id" element={<EmployeeEditComp />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

// Export App để sử dụng trong file index.js
export default App;

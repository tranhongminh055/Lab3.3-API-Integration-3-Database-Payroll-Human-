// Import component Link tu thu vien react-router-dom
// Link dung de dieu huong giua cac trang trong React ma khong can reload trang
import { Link } from 'react-router-dom';

// Export component Sidebar de su dung o cac file khac (vi du: App.jsx)
export default function Sidebar() {

        // Jsx tra ve giao dien cua thanh menu trai 
        return (
            // div ngoai cung tao vung sidebar
            // bg-light: nen mau sang (Bootstrap)
            // border-end: duong vien ben phai
            // Style: dat chieu rong sidebar = 220px va chieu cao = toan man hinh (100vh)
            <div className="bg-light border-end" style={{ width: "220px", height: "100vh" }}>
                {/*
                list-group: component cua Boostrap de tao danh sach menu
                list-group-flush: bo vien ngoai cho danh sach
                */}
                <div className="list-group list-group-flush">
                    {/*
                    Link dieu huong den trang "/" (trang danh sach nhan vien)
                    to="/": duong dan route
                    list-group-item: dinh dang item trong danh sach Bootstrap
                    list-group-item-action: cho phep click giong button
                    */}
                    <Link to="/" className="list-group-item list-group-item-action">
                    Employees
                    </Link>

                    {/*
                    Link dieu huong den trang them nhan vien
                    Route: /employees/add
                    */}
                    <Link to="/employees/add" className="list-group-item list-group-item-action">
                    Add Employees
                    </Link>
            </div>
            </div>
        );
}
// Export component Header de co the su dung o cac file khac (vi du: App.jsx)
// day la mot React Functional Component
export default function Header() {

    // return: JSX se duoc render ra giao dien 
    return (

        // the <nav> tao thanh dieu huong (navigation bar)
        // className la thuoc tinh dung trong React thay cho "class" cua HTML
        // navbar nav-dark bg-dark px-4 la cac class cua Bootraps:
        // navbar: dinh dang thanh menu 
        // navbar-dark + bg-dark: nen mau den va chu sang
        // px-4: padding trai, phai

        <nav className="navbar navbar-dark bg-dark px-4">
            {/*
            The span hien thi tieu de cua navbar
            navbar-branch: style cho ten thuong hieu trong Bootrap
            mb-0: margin-bottom = 0,
            h1: kich thuoc chu giong heading h1
            text-white : mau chu trang
            */}
            <span className="navbar-brand mb-0 h1 text-white">
                {/* Noi dung tieu de tren thanh header */}
                Data Integration Dashboard
            </span>
           <div className="navbar-brand text-white">Dashboard</div>
        </nav>
    );
}
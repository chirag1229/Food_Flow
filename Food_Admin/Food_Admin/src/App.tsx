import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NotFound from "./pages/NofoundPage/NotFound";
import UserProfiles from "./components/UserProfile/UserProfiles";
import BasicTables from "./pages/Tables/MenuTable";
import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop";
import Home from "./pages/Dashboard/ChartMainPage";
import CategoryTable from "./pages/Tables/CategoryTable";
import SignInForm from "./components/auth/SignInForm";
import SignUpForm from "./components/auth/SignUpForm";
import MenuForm from "./components/form/form-elements/MenuForm";
import { ItemForm } from "./components/form/form-elements/ItemForm";
import OrderTable from "./pages/Tables/OrderTable1";
import ProtectedRoute from "./components/Utiles/ProtectedRoute";
import GetRestorunt from "./components/AdminMain/GetRestorunt";
import UserCard from "./components/AdminMain/UserCard";
import ChartMainPage from "./pages/Dashboard/ChartMainPage";
import Usereview from "./pages/Tables/Usereview";
import ForgotPasswordPage from "./components/auth/ForgotPasswordPage";
import ItemsTable from "./pages/Tables/ItemsTable";
import CategoryForm from "./components/form/form-elements/CategoryForm";
import CouponCode from "./pages/Tables/CouponCode";
import CouponForm from "./components/form/form-elements/CouponForm";

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* Public Routes */}
        <Route path="/signin" element={<SignInForm />} />
        <Route path="/signup" element={<SignUpForm />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<UserProfiles />} />
            <Route path="/menu-form" element={<MenuForm />} />
            <Route path="/category-form" element={<CategoryForm />} />
            <Route path="/item-form" element={<ItemForm />} />
            <Route path="/coupon-form" element={<CouponForm />} />
            <Route path="/menu-table" element={<BasicTables />} />
            <Route path="/category-table" element={<CategoryTable />} />
            <Route path="/item-table" element={<ItemsTable />} />
            <Route path="/order-table" element={<OrderTable />} />
            <Route path="/userReview" element={<Usereview />} />
            <Route path="/coupon-code" element={<CouponCode />} />

            {/*Main Admin Routes page */}
            <Route path="/line-chart" element={<ChartMainPage />} />
            <Route path="/fetchAllRestaurunt" element={<GetRestorunt />} />
            <Route path="/getAllUSer" element={<UserCard />} />
          </Route>
        </Route>

        {/* Not Found */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

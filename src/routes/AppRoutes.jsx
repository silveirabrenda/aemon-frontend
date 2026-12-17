import {
    BrowserRouter,
    Route,
    Routes,
} from "react-router";
import GuestLayout from "../layouts/Guest";
import Home from "../pages/Home/index";
import Show from "../pages/Show/Show";
import NotFound from "../pages/NotFound/NotFound";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import Aprenda from "../pages/Aprenda";
import Contato from "../pages/Contato";
import ManageCourses from "../pages/Admin/ManageCourses";
import CreateCourse from "../pages/Admin/CreateCourse";

export const AppRoutes = () => (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<GuestLayout />}>
                <Route index element={<Home />} />
                <Route path="login" element={<Login />} />
                <Route path="cadastro" element={<Register />} />
                <Route path="aprenda" element={<Aprenda />} />
                <Route path="contato" element={<Contato />} />
                <Route path="gerenciar" element={<ManageCourses />} />
                <Route path="gerenciar/cursos/novo" element={<CreateCourse />} />
                <Route path="/curso/:id" element={<Show />} />
                <Route path="/produto/:id" element={<Show />} />
                <Route path="*" element={<NotFound />}></Route>
            </Route>
        </Routes>
    </BrowserRouter>
)

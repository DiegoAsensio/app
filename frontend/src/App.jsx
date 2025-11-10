import {BrowserRouter, Routes, Route} from "react-router-dom";
import {AuthProvider} from "./context/AuthContext";
import {ProtectedRoute} from "./components/Auth/ProtectedRoute";
import {Navbar} from "./components/Layout/Navbar";
import {Footer} from "./components/Layout/Footer";
import {Home} from "./pages/Home";
import {Login} from "./pages/Login";
import {Register} from "./pages/Register";
import {Alimentos} from "./pages/Alimentos";
import {AlimentoDetail} from "./pages/AlimentoDetail";
import {Dashboard} from "./pages/Dashboard";

function App() {
	return (
		<BrowserRouter>
			<AuthProvider>
				<div className='flex flex-col min-h-screen'>
					<Navbar />
					<main className='flex-grow'>
						<Routes>
							<Route path='/' element={<Home />} />
							<Route path='/login' element={<Login />} />
							<Route path='/register' element={<Register />} />
							<Route path='/alimentos' element={<Alimentos />} />
							<Route path='/alimentos/:id' element={<AlimentoDetail />} />

							{/* Rutas protegidas */}
							<Route
								path='/dashboard'
								element={
									<ProtectedRoute>
										<Dashboard />
									</ProtectedRoute>
								}
							/>
						</Routes>
					</main>
					<Footer />
				</div>
			</AuthProvider>
		</BrowserRouter>
	);
}

export default App;

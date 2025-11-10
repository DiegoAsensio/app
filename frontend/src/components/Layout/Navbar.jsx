import {Link, useNavigate} from "react-router-dom";
import {useAuth} from "../../context/AuthContext";

export const Navbar = () => {
	const {user, logout, isAuthenticated} = useAuth();
	const navigate = useNavigate();

	const handleLogout = () => {
		logout();
		navigate("/login");
	};

	return (
		<nav className='bg-green-600 text-white shadow-lg'>
			<div className='container mx-auto px-4'>
				<div className='flex justify-between items-center h-16'>
					<Link to='/' className='text-2xl font-bold hover:text-green-100'>
						🥗 NutriAPI
					</Link>

					<div className='flex items-center space-x-6'>
						<Link to='/' className='hover:text-green-100 transition'>
							Inicio
						</Link>
						<Link to='/alimentos' className='hover:text-green-100 transition'>
							Alimentos
						</Link>

						{isAuthenticated ? (
							<>
								<Link
									to='/dashboard'
									className='hover:text-green-100 transition'
								>
									Dashboard
								</Link>
								<div className='flex items-center space-x-4'>
									<span className='text-green-100'>Hola, {user?.name}</span>
									<button
										onClick={handleLogout}
										className='bg-green-700 hover:bg-green-800 px-4 py-2 rounded transition'
									>
										Cerrar Sesión
									</button>
								</div>
							</>
						) : (
							<>
								<Link to='/login' className='hover:text-green-100 transition'>
									Iniciar Sesión
								</Link>
								<Link
									to='/register'
									className='bg-green-700 hover:bg-green-800 px-4 py-2 rounded transition'
								>
									Registrarse
								</Link>
							</>
						)}
					</div>
				</div>
			</div>
		</nav>
	);
};

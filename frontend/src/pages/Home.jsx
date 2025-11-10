import {Link} from "react-router-dom";
import {useAuth} from "../context/AuthContext";

export const Home = () => {
	const {isAuthenticated} = useAuth();

	return (
		<div className='min-h-screen bg-gradient-to-b from-green-50 to-white'>
			<div className='container mx-auto px-4 py-16'>
				{/* Hero Section */}
				<div className='text-center mb-16'>
					<h1 className='text-5xl font-bold text-gray-800 mb-4'>
						🥗 API RESTful de Nutrición
					</h1>
					<p className='text-xl text-gray-600 mb-8 max-w-2xl mx-auto'>
						Gestiona información nutricional de alimentos con nuestra plataforma
						completa. Busca, filtra y administra datos de calorías, proteínas,
						carbohidratos y más.
					</p>
					<div className='flex gap-4 justify-center'>
						<Link
							to='/alimentos'
							className='bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition text-lg font-medium'
						>
							Explorar Alimentos
						</Link>
						{!isAuthenticated && (
							<Link
								to='/register'
								className='bg-white text-green-600 border-2 border-green-600 px-8 py-3 rounded-lg hover:bg-green-50 transition text-lg font-medium'
							>
								Comenzar Gratis
							</Link>
						)}
					</div>
				</div>

				{/* Features */}
				<div className='grid md:grid-cols-3 gap-8 mb-16'>
					<div className='bg-white p-6 rounded-lg shadow-md'>
						<div className='text-4xl mb-4'>🔐</div>
						<h3 className='text-xl font-bold text-gray-800 mb-2'>
							Autenticación Segura
						</h3>
						<p className='text-gray-600'>
							Sistema de usuarios con JWT y contraseñas encriptadas con bcrypt
						</p>
					</div>

					<div className='bg-white p-6 rounded-lg shadow-md'>
						<div className='text-4xl mb-4'>🔍</div>
						<h3 className='text-xl font-bold text-gray-800 mb-2'>
							Búsqueda Avanzada
						</h3>
						<p className='text-gray-600'>
							Filtra alimentos por valores nutricionales y encuentra lo que
							necesitas
						</p>
					</div>

					<div className='bg-white p-6 rounded-lg shadow-md'>
						<div className='text-4xl mb-4'>📊</div>
						<h3 className='text-xl font-bold text-gray-800 mb-2'>
							Gestión Completa
						</h3>
						<p className='text-gray-600'>
							CRUD completo para alimentos, categorías y usuarios
						</p>
					</div>
				</div>

				{/* Stats */}
				<div className='bg-green-600 text-white rounded-lg p-8 text-center'>
					<h2 className='text-3xl font-bold mb-4'>¿Listo para comenzar?</h2>
					<p className='text-green-100 mb-6 text-lg'>
						Únete a nuestra plataforma y gestiona toda tu información
						nutricional en un solo lugar
					</p>
					{!isAuthenticated && (
						<Link
							to='/register'
							className='inline-block bg-white text-green-600 px-8 py-3 rounded-lg hover:bg-green-50 transition text-lg font-medium'
						>
							Registrarse Ahora
						</Link>
					)}
				</div>
			</div>
		</div>
	);
};

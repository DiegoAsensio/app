import {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import {useAuth} from "../context/AuthContext";

export const Login = () => {
	const [formData, setFormData] = useState({
		email: "",
		password: "",
	});
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);
	const {login} = useAuth();
	const navigate = useNavigate();

	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
		setError("");
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setError("");
		setLoading(true);

		try {
			await login(formData);
			navigate("/dashboard");
		} catch (err) {
			setError(err.message || "Error al iniciar sesión");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className='min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center py-12 px-4'>
			<div className='max-w-md w-full'>
				<div className='text-center mb-8'>
					<h2 className='text-4xl font-bold text-gray-800 mb-2'>
						Iniciar Sesión
					</h2>
					<p className='text-gray-600'>Ingresa a tu cuenta de NutriAPI</p>
				</div>

				<div className='bg-white rounded-lg shadow-lg p-8'>
					{error && (
						<div className='bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4'>
							{error}
						</div>
					)}

					<form onSubmit={handleSubmit} className='space-y-6'>
						<div>
							<label className='block text-gray-700 font-medium mb-2'>
								Email
							</label>
							<input
								type='email'
								name='email'
								value={formData.email}
								onChange={handleChange}
								required
								className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent'
								placeholder='tu@email.com'
							/>
						</div>

						<div>
							<label className='block text-gray-700 font-medium mb-2'>
								Contraseña
							</label>
							<input
								type='password'
								name='password'
								value={formData.password}
								onChange={handleChange}
								required
								className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent'
								placeholder='••••••••'
							/>
						</div>

						<button
							type='submit'
							disabled={loading}
							className='w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed'
						>
							{loading ? "Iniciando sesión..." : "Iniciar Sesión"}
						</button>
					</form>

					<div className='mt-6 text-center'>
						<p className='text-gray-600'>
							¿No tienes cuenta?{" "}
							<Link
								to='/register'
								className='text-green-600 hover:text-green-700 font-medium'
							>
								Regístrate aquí
							</Link>
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};

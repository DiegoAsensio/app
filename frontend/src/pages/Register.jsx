import {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import {useAuth} from "../context/AuthContext";

export const Register = () => {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		password: "",
		confirmPassword: "",
	});
	const [errors, setErrors] = useState({});
	const [loading, setLoading] = useState(false);
	const {register} = useAuth();
	const navigate = useNavigate();

	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
		// Limpiar error del campo
		if (errors[e.target.name]) {
			setErrors({...errors, [e.target.name]: ""});
		}
	};

	const validateForm = () => {
		const newErrors = {};

		if (!formData.name.trim()) {
			newErrors.name = "El nombre es obligatorio";
		}

		if (!formData.email.trim()) {
			newErrors.email = "El email es obligatorio";
		} else if (!/\S+@\S+\.\S+/.test(formData.email)) {
			newErrors.email = "Email inválido";
		}

		if (!formData.password) {
			newErrors.password = "La contraseña es obligatoria";
		} else if (formData.password.length < 6) {
			newErrors.password = "La contraseña debe tener al menos 6 caracteres";
		}

		if (formData.password !== formData.confirmPassword) {
			newErrors.confirmPassword = "Las contraseñas no coinciden";
		}

		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (!validateForm()) {
			return;
		}

		setLoading(true);

		try {
			const {confirmPassword, ...registerData} = formData;
			await register(registerData);
			navigate("/dashboard");
		} catch (err) {
			setErrors({submit: err.message || "Error al registrar usuario"});
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className='min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center py-12 px-4'>
			<div className='max-w-md w-full'>
				<div className='text-center mb-8'>
					<h2 className='text-4xl font-bold text-gray-800 mb-2'>
						Crear Cuenta
					</h2>
					<p className='text-gray-600'>Únete a NutriAPI y comienza hoy</p>
				</div>

				<div className='bg-white rounded-lg shadow-lg p-8'>
					{errors.submit && (
						<div className='bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4'>
							{errors.submit}
						</div>
					)}

					<form onSubmit={handleSubmit} className='space-y-4'>
						<div>
							<label className='block text-gray-700 font-medium mb-2'>
								Nombre Completo
							</label>
							<input
								type='text'
								name='name'
								value={formData.name}
								onChange={handleChange}
								className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
									errors.name ? "border-red-500" : "border-gray-300"
								}`}
								placeholder='Juan Pérez'
							/>
							{errors.name && (
								<p className='text-red-500 text-sm mt-1'>{errors.name}</p>
							)}
						</div>

						<div>
							<label className='block text-gray-700 font-medium mb-2'>
								Email
							</label>
							<input
								type='email'
								name='email'
								value={formData.email}
								onChange={handleChange}
								className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
									errors.email ? "border-red-500" : "border-gray-300"
								}`}
								placeholder='tu@email.com'
							/>
							{errors.email && (
								<p className='text-red-500 text-sm mt-1'>{errors.email}</p>
							)}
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
								className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
									errors.password ? "border-red-500" : "border-gray-300"
								}`}
								placeholder='••••••••'
							/>
							{errors.password && (
								<p className='text-red-500 text-sm mt-1'>{errors.password}</p>
							)}
						</div>

						<div>
							<label className='block text-gray-700 font-medium mb-2'>
								Confirmar Contraseña
							</label>
							<input
								type='password'
								name='confirmPassword'
								value={formData.confirmPassword}
								onChange={handleChange}
								className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
									errors.confirmPassword ? "border-red-500" : "border-gray-300"
								}`}
								placeholder='••••••••'
							/>
							{errors.confirmPassword && (
								<p className='text-red-500 text-sm mt-1'>
									{errors.confirmPassword}
								</p>
							)}
						</div>

						<button
							type='submit'
							disabled={loading}
							className='w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed'
						>
							{loading ? "Creando cuenta..." : "Registrarse"}
						</button>
					</form>

					<div className='mt-6 text-center'>
						<p className='text-gray-600'>
							¿Ya tienes cuenta?{" "}
							<Link
								to='/login'
								className='text-green-600 hover:text-green-700 font-medium'
							>
								Inicia sesión aquí
							</Link>
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};
